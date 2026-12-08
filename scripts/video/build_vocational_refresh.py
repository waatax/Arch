"""Rebuild the 126 high-school episodes using current teaching data and neural voices."""

import argparse
import asyncio
import base64
from contextlib import AsyncExitStack
import json
import os
import re
import subprocess
from urllib.parse import quote

from build_vocational_v3 import (
    DATA_V4_PATH, VOCATIONAL_V4_OUT, WORK_ROOT_V4, EXTRA_TCTE_EPISODES,
    PersistentCDPRenderer, SUBJECT_PREFIX_MAP, build_episode_v3, build_v3_vocational_scenes,
    clean_heading, engineering_to_spoken_zh, safe_filename_title,
)
from build_all_math_c import clean_visual_math
from build_lesson_video import render_scene_html
from vocational_visual_layout import style_diagrams
from vocational_playback import FPS, verify_playback
from neural_narration import narration_segments

EXAM_SUBJECTS = {"mechanics", "materials", "surveying", "drafting", "math-c", "english", "chinese"}


class SlideRenderer(PersistentCDPRenderer):
    async def render_pairs(self, html_pairs):
        tree = await self.call("Page.getFrameTree")
        frame = tree["frameTree"]["frame"]["id"]
        for html, image in html_pairs:
            if image.exists() and image.stat().st_size > 15_000 and image.stat().st_mtime >= html.stat().st_mtime:
                continue
            await self.call("Page.setDocumentContent", {"frameId": frame, "html": html.read_text(encoding="utf-8")})
            await self.call("Runtime.evaluate", {
                "expression": "Promise.all([document.fonts.ready, ...Array.from(document.images, i => i.decode().catch(() => {}))])",
                "awaitPromise": True,
            })
            shot = await self.call("Page.captureScreenshot", {"format": "png"})
            image.write_bytes(base64.b64decode(shot["data"]))


class RendererPool:
    def __init__(self, renderers):
        self.available = asyncio.Queue()
        for renderer in renderers:
            self.available.put_nowait(renderer)

    async def render_pairs(self, html_pairs):
        renderer = await self.available.get()
        try:
            await renderer.render_pairs(html_pairs)
        finally:
            self.available.put_nowait(renderer)


def visual_text(text):
    cleaned = clean_visual_math(text.replace("$", "").replace("`", ""))
    return re.sub(r"([A-Za-z])_\{([A-Za-z]+)\}", r"\1_\2", cleaned)


def refresh_scenes(meta, scenes, stats, topic, enrichment):
    subject = meta["subject_slug"]
    cover = scenes[0]
    cover["badge"] = "116 統測大綱｜108 課綱" if subject in EXAM_SUBJECTS else "108 課綱｜技高建築科"
    count = stats.get("tcte_real_qs", 0)
    cover["stats"][1] = ("本集練習", "收錄官方歷屆題" if count else "課內例題與應用")
    cover["stats"][2] = ("本課觀念", f"{len(topic['concepts'])} 個")
    cover["narration"] = f"這一節，我們來看{meta['title']}。先從一個生活例子想起，再練習怎麼解題。"
    for scene in scenes:
        scene["narration"] = (
            scene["narration"]
            .replace("先看左邊這張高解析向量圖解！", "先看左邊這張圖。")
            .replace("這裡的核心公式一定要記牢：", "這個關係可以寫成，")
            .replace("現在進入經典例題實戰第", "來做第")
            .replace("題！題目問：", "題。")
            .replace("接著直接實戰一道真正的官方統測歷屆真題！出自", "下一題出自")
            .replace("，把各情況差異一次釐清。", "。")
        )

    visuals = [visual for visual in enrichment.get("conceptVisuals", []) if visual.get("svg")]
    available = set()
    inserts = {}
    for visual in visuals:
        concept = clean_heading(visual["concept"])
        if concept in available:
            continue
        available.add(concept)
        matching = next((i for i, scene in enumerate(scenes) if scene["chapter_idx"] == 1
                         and clean_heading(scene.get("title", "")).startswith(concept)), None)
        if matching is None:
            continue
        notes = visual.get("takeaways") or [visual.get("caption") or visual["title"]]
        inserts.setdefault(matching, []).append({
            "chapter_idx": 1,
            "layout": "split_svg",
            "tag": "讀圖練習",
            "title": visual["title"],
            "svg": visual["svg"],
            "formula": visual_text(visual.get("caption") or concept),
            "bullets": [visual_text(note) for note in notes[:3]],
            "narration": engineering_to_spoken_zh("。".join(note.rstrip("。") for note in notes[:3]) + "。"),
        })
    refreshed = []
    for index, scene in enumerate(scenes):
        refreshed.append(scene)
        refreshed.extend(inserts.get(index, []))

    written = enrichment.get("writtenPractice")
    if written:
        summary_index = next(i for i, scene in enumerate(refreshed) if scene["chapter_idx"] == 4)
        if subject == "chinese":
            refreshed.insert(summary_index, {
                "chapter_idx": 3, "layout": "concept_cards", "tag": f"{written['year']} 年統測國文寫作",
                "title": written["task"], "formula": "先到題本第十二頁看雷達圖，再列提綱。",
                "cards": [
                    {"color": "cyan", "heading": "取材與結構", "body": written["method"], "example": "同一件物品，寫出前後的改變"},
                    {"color": "amber", "heading": "回扣題意", "body": written["check"], "example": "原因、經過與看法"},
                ],
                "narration": "來看一題國文寫作。先在官方題本第十二頁看雷達圖。"
                + written["method"] + written["check"],
            })
        else:
            refreshed.insert(summary_index, {
                "chapter_idx": 3, "layout": "concept_cards", "tag": f"{written['year']} 年統測英文非選擇題",
                "title": "中譯英：保留原句的語氣和動詞關係", "formula": written["translation"],
                "cards": [
                    {"color": "cyan", "heading": "拆成兩個意思", "body": written["translationTip"], "example": "should be respected · must have"},
                ],
                "narration": "翻開官方題本第十一頁，先把中文分成兩個動作。" + written["translationTip"],
                "spoken_segments": [
                    ("zh-TW", "翻開官方題本第十一頁，先把中文分成兩個動作。"),
                    ("en-US", written["translation"]),
                    ("zh-TW", written["translationTip"]),
                ],
            })

    # Read complete English examples in their original language, including an
    # isolated vocabulary item when it belongs to an otherwise Mandarin scene.
    if subject == "english":
        for concept in topic.get("concepts", []):
            content = re.sub(r"<[^>]*>", " ", concept.get("body", ""))
            match = re.search(r"[A-Z][a-z]+(?:[ '’\-]+[A-Za-z]+){3,}[.!?]", content)
            if not match:
                continue
            phrase = match.group()
            refreshed.insert(3, {
                "chapter_idx": 1, "layout": "concept_cards", "tag": "美式英語跟讀",
                "title": clean_heading(concept["heading"]), "formula": phrase,
                "cards": [],
                "narration": f"先聽整句。{phrase} 現在，跟著念一次。",
                "spoken_segments": [("zh-TW", "先聽整句。"), ("en-US", phrase),
                                    ("zh-TW", "現在跟著念一次。"), ("en-US", phrase)],
            })
            break
    for index, scene in enumerate(refreshed, 1):
        scene["id"] = f"{index:03d}"
        scene["narration"] = re.sub(r"\[TTS:[^\]]*\]|\[DIALOGUE_(?:START:[^\]]*|END)\]", "", scene["narration"])
    scenes[:] = refreshed
    stats["additional_diagrams"] = sum(map(len, inserts.values()))
    stats["scenes_count"] = len(scenes)


def episode_inputs(data):
    enrichment = data["enriched"]
    for subject in data["allSubjects"]:
        slug = subject["slug"]
        topics = subject["topics"]
        extra = next((entry["topic"]["title"] for entry in EXTRA_TCTE_EPISODES if entry["subject_slug"] == slug), None)
        for index, topic in enumerate(topics, 1):
            upcoming = topics[index]["title"] if index < len(topics) else extra
            entry = enrichment[f"{slug}/{topic['slug']}"]
            yield slug, subject["title"], topic, index, entry["episodeId"], upcoming, entry
    for entry in EXTRA_TCTE_EPISODES:
        topic = entry["topic"]
        yield (entry["subject_slug"], entry["subject_title"], topic, entry["episode_num"], entry["lesson_id"],
               None, {"realLife": topic.get("realLife", {})})


def prepare_episode(entry):
    meta, scenes, stats = build_v3_vocational_scenes(*entry)
    refresh_scenes(meta, scenes, stats, entry[2], entry[-1])
    if {scene["chapter_idx"] for scene in scenes} != set(range(5)):
        raise ValueError(f"{meta['id']}: missing a teaching stage")
    if any(not scene.get("narration", "").strip() for scene in scenes):
        raise ValueError(f"{meta['id']}: empty narration")
    explanatory_layouts = {"split_svg", "split_arch", "concept_svg", "concept_table"}
    if not any(scene["chapter_idx"] == 1 and scene["layout"] in explanatory_layouts for scene in scenes):
        raise ValueError(f"{meta['id']}: no illustration or explanatory table in the teaching section")
    if meta["subject_slug"] == "english" and not any(
        locale == "en-US" for scene in scenes
        for locale, _ in (scene.get("spoken_segments") or narration_segments(scene["narration"], True))
    ):
        raise ValueError(f"{meta['id']}: missing US English narration")
    return meta, scenes, stats


def verify_outputs(episodes, full=False):
    errors = []
    files = []
    for ep in episodes:
        episode_id = ep[4]
        marker = WORK_ROOT_V4 / episode_id / "done.json"
        try:
            metadata = json.loads(marker.read_text(encoding="utf-8"))
            mp4 = VOCATIONAL_V4_OUT / metadata["mp4"]
            srt = VOCATIONAL_V4_OUT / metadata["srt"]
            ass = VOCATIONAL_V4_OUT / metadata["ass"]
            title = safe_filename_title(clean_heading(ep[2]["title"]))
            if metadata["version"] != "v4.0" or metadata["id"] != episode_id or mp4.name != f"{episode_id}-{title}.mp4":
                raise ValueError("Episode metadata does not match the course catalog")
            if not (srt.stat().st_size > 0 and ass.stat().st_size > 0):
                raise ValueError("Subtitles are empty")
            probe = subprocess.check_output([
                "ffprobe", "-v", "error", "-show_streams", "-of", "json", str(mp4),
            ])
            streams = {stream["codec_type"]: stream for stream in json.loads(probe)["streams"]}
            video, audio, captions = (streams[kind] for kind in ("video", "audio", "subtitle"))
            if (video["width"], video["height"], video["codec_name"]) != (1920, 1080, "h264"):
                raise ValueError("Expected 1920×1080 H.264")
            verify_playback(mp4, video, full=full)
            if captions["codec_name"] != "mov_text" or audio["codec_name"] != "aac" or audio["sample_rate"] != "48000":
                raise ValueError("Expected MP4 captions and 48 kHz AAC")
            if abs(float(video["duration"]) - float(audio["duration"])) > 1 / FPS + 0.005:
                raise ValueError("Audio and video differ by more than one frame")
            verify_caption_times(srt, ass, metadata["subtitle_cues"], float(audio["duration"]))
            files.append((episode_id, mp4))
        except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as exc:
            errors.append(f"{episode_id}: {exc}")
    print(f"Verified {len(episodes) - len(errors)}/{len(episodes)} episodes")
    if errors:
        raise RuntimeError("\n".join(errors))
    return files


def verify_caption_times(srt, ass, expected_count, duration):
    timestamp = r"(\d{2}:\d{2}:\d{2},\d{3})"
    ranges = re.findall(rf"^{timestamp} --> {timestamp}$", srt.read_text(encoding="utf-8"), re.M)
    rendered_count = ass.read_text(encoding="utf-8-sig").count("\nDialogue: ")
    if len(ranges) != expected_count or rendered_count != expected_count:
        raise ValueError("SRT and ASS cue counts disagree with the episode manifest")

    def milliseconds(value):
        hours, minutes, remainder = value.split(":")
        seconds, fraction = remainder.split(",")
        return (int(hours) * 3600 + int(minutes) * 60 + int(seconds)) * 1000 + int(fraction)

    previous = -1
    for first, last in ranges:
        start, end = milliseconds(first), milliseconds(last)
        if not previous <= start < end <= round((duration + 0.05) * 1000):
            raise ValueError("Caption timing is out of order or outside the audio")
        previous = start


def write_catalog(episodes):
    grouped = {}
    manifest = []
    for _, subject_title, topic, _, episode_id, _, _ in episodes:
        marker = WORK_ROOT_V4 / episode_id / "done.json"
        item = {**json.loads(marker.read_text(encoding="utf-8")), "slug": topic["slug"]}
        grouped.setdefault(subject_title, []).append(item)
        manifest.append(item)

    lines = [
        "# 高工建築科｜126 集影片目錄",
        "",
        "108 課綱與 116 統測考試大綱對照。臺灣華語旁白，英文示範使用美式英語。",
        f"影片為 1920 × 1080、固定 {FPS} fps，含畫面字幕與內嵌字幕。各集提供 SRT 和 ASS。",
    ]
    for subject_title, items in grouped.items():
        lines.extend(["", f"## {subject_title}", "", "| 集數 | 主題 | 片長 | 字幕 |", "| --- | --- | ---: | --- |"])
        for item in sorted(items, key=lambda entry: entry["id"]):
            minutes, seconds = divmod(round(item["duration_sec"]), 60)
            title = item["title"].replace("|", "｜")
            lines.append(f"| {item['id']} | [{title}]({quote(item['mp4'])}) | {minutes}:{seconds:02d} | "
                         f"[SRT]({quote(item['srt'])}) · [ASS]({quote(item['ass'])}) |")
    (VOCATIONAL_V4_OUT / "高工影片總目錄.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    (VOCATIONAL_V4_OUT / "vocational-126-videos-manifest.json").write_text(
        json.dumps(sorted(manifest, key=lambda entry: entry["id"]), ensure_ascii=False, indent=2), encoding="utf-8",
    )


async def main(args):
    data = json.loads(DATA_V4_PATH.read_text(encoding="utf-8"))
    episodes = list(episode_inputs(data))
    ids = {ep[4] for ep in episodes}
    if len(episodes) != 126 or len(ids) != len(episodes):
        raise RuntimeError("Expected 126 distinct high-school episodes")
    if args.targets:
        unknown = set(args.targets) - ids - set(SUBJECT_PREFIX_MAP)
        if unknown:
            raise ValueError(f"Unknown episode/subject: {', '.join(sorted(unknown))}")
        episodes = [ep for ep in episodes if ep[0] in args.targets or ep[4] in args.targets]
    if set(args.refresh) - ids:
        raise ValueError("Unknown episode passed to --refresh")

    if args.verify:
        files = verify_outputs(episodes, full=args.browser)
        if args.browser:
            from vocational_browser_qa import verify_browser_outputs
            await verify_browser_outputs(files, WORK_ROOT_V4)
        if args.index:
            if args.targets:
                raise ValueError("The 126-episode index requires an unfiltered verification")
            write_catalog(episodes)
        return
    if args.browser or args.index:
        raise ValueError("--browser and --index require --verify")

    if args.storyboards or args.preflight:
        count, diagrams = 0, 0
        for ep in episodes:
            meta, scenes, stats = prepare_episode(ep)
            if args.storyboards:
                out = WORK_ROOT_V4 / "storyboards" / meta["id"]
                out.mkdir(parents=True, exist_ok=True)
                for scene in scenes:
                    (out / f"{scene['id']}.html").write_text(style_diagrams(render_scene_html(meta, scene)), encoding="utf-8")
            count += len(scenes)
            diagrams += stats["additional_diagrams"]
        print(f"{len(episodes)} episodes, {count} storyboards, {diagrams} added concept diagrams", flush=True)
        return

    limiter = asyncio.Semaphore(args.voice_jobs)
    queue = asyncio.Queue()
    for ep in episodes:
        queue.put_nowait(ep)
    completed = {}
    failures = {}

    async def worker(renderer):
        while not queue.empty():
            ep = queue.get_nowait()
            try:
                meta, scenes, stats = prepare_episode(ep)
                print(f"[START] {ep[4]} ({len(scenes)} scenes)", flush=True)
                completed[ep[4]] = await build_episode_v3(
                    meta, scenes, stats, renderer, neural_limiter=limiter,
                    force=args.force or ep[4] in args.refresh,
                )
            except Exception as exc:
                failures[ep[4]] = exc
                print(f"[ERROR] {ep[4]}: {exc!r}", flush=True)

    async with AsyncExitStack() as stack:
        renderers = [
            await stack.enter_async_context(SlideRenderer(WORK_ROOT_V4 / f"edge_{os.getpid()}_{index}"))
            for index in range(min(2, len(episodes)))
        ]
        renderer = RendererPool(renderers)
        await asyncio.gather(*(worker(renderer) for _ in range(min(args.jobs, len(episodes)))))
    print(f"Completed {len(completed)}/{len(episodes)}", flush=True)
    if failures:
        raise RuntimeError("Episodes failed: " + ", ".join(failures))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("targets", nargs="*", help="Subject slugs or episode IDs. Defaults to all 126 episodes.")
    parser.add_argument("--jobs", type=int, choices=range(1, 9), default=3)
    parser.add_argument("--voice-jobs", type=int, choices=range(1, 17), default=8)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--refresh", action="append", default=[], metavar="EPISODE", help="Rebuild this episode while resuming the series.")
    parser.add_argument("--storyboards", action="store_true", help="Write local HTML slides without requesting any audio.")
    parser.add_argument("--preflight", action="store_true", help="Check lesson stages, narration and diagrams without producing media.")
    parser.add_argument("--verify", action="store_true", help="Verify media streams and course identities without requesting audio.")
    parser.add_argument("--browser", action="store_true", help="With --verify, test the start, middle and end in Edge.")
    parser.add_argument("--index", action="store_true", help="With --verify, write the verified catalog and manifest.")
    asyncio.run(main(parser.parse_args()))
