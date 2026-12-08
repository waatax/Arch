"""Taiwan Mandarin narration with US English for spoken English examples."""

import asyncio
import hashlib
import json
import pathlib
import re
import subprocess
import wave

VOICES = {"zh-TW": "zh-TW-HsiaoChenNeural", "en-US": "en-US-AvaNeural"}
ENGLISH = re.compile(r"[A-Za-z]+(?:['’][A-Za-z]+)?(?:[ \t]+[A-Za-z]+(?:['’][A-Za-z]+)?){2,}[.!?]?")
HAN = re.compile(r"[\u3400-\u9fff]")


def narration_segments(text, english_lesson):
    text = re.sub(r"[\s\u200b]+", " ", text).strip()
    text = re.sub(r"[！]{1,}", "。", text)
    text = re.sub(r"([。？])(?:[。，、；：])+|[。]{2,}", r"\1", text)
    if not english_lesson:
        return [("zh-TW", text)]
    segments = []
    cursor = 0
    for match in ENGLISH.finditer(text):
        before = text[cursor:match.start()].strip()
        if before:
            segments.append(("zh-TW", before))
        segments.append(("en-US", match.group()))
        cursor = match.end()
    tail = text[cursor:].strip()
    if tail:
        segments.append(("zh-TW", tail))
    spoken = []
    for locale, phrase in segments:
        if re.search(r"[\w\u3400-\u9fff]", phrase):
            spoken.append((locale, phrase))
        elif spoken:
            previous_locale, previous = spoken[-1]
            spoken[-1] = (previous_locale, previous + phrase)
    return spoken


async def synthesize_phrase(locale, phrase, cache, limiter):
    import edge_tts

    voice = VOICES[locale]
    rate = "-7%" if locale == "zh-TW" else "-5%"
    key = hashlib.sha256(f"{voice}\n{rate}\n{phrase}".encode()).hexdigest()
    audio = cache / f"{key}.mp3"
    timing = audio.with_suffix(".json")
    if audio.exists() and timing.exists():
        return audio, json.loads(timing.read_text(encoding="utf-8"))

    async with limiter:
        for attempt in range(4):
            try:
                boundaries = []
                temporary = audio.with_suffix(".part")
                stream = edge_tts.Communicate(phrase, voice, rate=rate, boundary="SentenceBoundary")
                with temporary.open("wb") as handle:
                    async for event in stream.stream():
                        if event["type"] == "audio":
                            handle.write(event["data"])
                        elif event["type"] == "SentenceBoundary":
                            start = event["offset"] / 10_000_000
                            end = start + event["duration"] / 10_000_000
                            boundaries.append((start, end, event["text"]))
                if temporary.stat().st_size < 300:
                    raise RuntimeError("Empty narration")
                temporary.replace(audio)
                timing.write_text(json.dumps(boundaries, ensure_ascii=False), encoding="utf-8")
                return audio, boundaries
            except Exception as exc:
                if attempt == 3:
                    raise RuntimeError(f"無法取得 {locale} 語音（{type(exc).__name__}）") from None
                await asyncio.sleep(2 ** attempt)


def caption_chunks(text, limit=34):
    if not HAN.search(text):
        import textwrap
        return textwrap.wrap(text, width=56, break_long_words=False)
    from build_lesson_video import split_caption_chunks
    return split_caption_chunks(text, max_chars=limit)


async def synthesize_scene(scene, wav_path, english_lesson, limiter, segments=None):
    segments = segments or narration_segments(scene["narration"], english_lesson)
    cache = wav_path.parent / wav_path.stem
    cache.mkdir(exist_ok=True)
    unique_segments = list(dict.fromkeys(segments))
    audio = dict(zip(unique_segments, await asyncio.gather(*(
        synthesize_phrase(locale, phrase, cache, limiter) for locale, phrase in unique_segments
    ))))
    subtitles = []
    cursor = 0.0
    with wave.open(str(wav_path), "wb") as output:
        output.setparams((1, 2, 22050, 0, "NONE", "not compressed"))
        for index, segment in enumerate(segments):
            _, phrase = segment
            mp3, boundaries = audio[segment]
            pcm = await asyncio.to_thread(
                subprocess.check_output,
                ["ffmpeg", "-v", "error", "-threads", "1", "-i", str(mp3), "-f", "s16le", "-ar", "22050", "-ac", "1", "pipe:1"],
            )
            duration = len(pcm) / 44100
            for start, end, sentence in boundaries or [(0, duration, phrase)]:
                end = min(duration, end)
                if start >= end:
                    continue
                chunks = caption_chunks(sentence)
                weight = sum(len(chunk) for chunk in chunks)
                offset = start
                for chunk in chunks:
                    next_offset = offset + (end - start) * len(chunk) / weight
                    subtitles.append((cursor + offset, cursor + next_offset, chunk))
                    offset = next_offset
            output.writeframes(pcm)
            cursor += duration
            if index + 1 < len(segments):
                output.writeframes(b"\x00\x00" * 1764)
                cursor += 0.08
    return cursor, subtitles
