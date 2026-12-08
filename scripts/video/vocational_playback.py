"""Repair and validate the playback timeline of vocational MP4 exports."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
from queue import Empty, SimpleQueue
import re
import shutil
import subprocess
from threading import Lock

FPS = 15
GOP = 2 * FPS
TIMESCALE = 15000
VIDEO_FILTER = "scale=out_range=tv,format=yuv420p,tpad=stop_mode=clone:stop_duration=1"
NVENC = ["-c:v", "h264_nvenc", "-preset", "p1", "-rc", "vbr", "-cq", "24",
         "-b:v", "500k", "-maxrate", "1350k", "-bufsize", "2700k"]
CPU = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "22", "-threads:v", "2",
       "-maxrate", "1350k", "-bufsize", "2700k"]
VIDEO_OPTIONS = [
    "-profile:v", "main", "-level:v", "4.0", "-g", str(GOP), "-bf", "0",
    "-fps_mode", "cfr", "-r", str(FPS), "-video_track_timescale", str(TIMESCALE),
    "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709",
    "-color_trc", "bt709",
]


def streams(path):
    data = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-of", "json", str(path),
    ])
    return {stream["codec_type"]: stream for stream in json.loads(data)["streams"]}


def verify_playback(path, video=None, full=False):
    video = video or streams(path)["video"]
    if (video["codec_name"], video["width"], video["height"], video["pix_fmt"], video.get("color_range")) != (
        "h264", 1920, 1080, "yuv420p", "tv",
    ):
        raise ValueError("Expected limited-range 1080p H.264 with 8-bit 4:2:0 video")
    if video["avg_frame_rate"] != f"{FPS}/1" or video["time_base"] != f"1/{TIMESCALE}":
        raise ValueError(f"Expected a continuous {FPS} fps timeline")
    if not full:
        return

    packet_data = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
        "packet=pts,duration,flags", "-of", "csv=p=0", str(path),
    ], text=True)
    step = TIMESCALE // FPS
    last_key = -GOP
    count = 0
    for index, line in enumerate(packet_data.splitlines()):
        pts, duration, flags = line.split(",")
        if int(pts) != index * step or int(duration) != step:
            raise ValueError(f"Frame gap or irregular duration at frame {index}")
        if "K" in flags:
            if index - last_key > GOP:
                raise ValueError(f"Missing seek point before frame {index}")
            last_key = index
        count += 1
    if count != int(video["nb_frames"]) or count - last_key > GOP:
        raise ValueError("Incomplete video packet timeline")

    decoded = subprocess.run([
        "ffmpeg", "-nostdin", "-nostats", "-hide_banner", "-v", "info", "-xerror",
        "-threads", "1", "-skip_frame", "nokey", "-i", str(path), "-map", "0:v:0",
        "-filter_threads", "1", "-vf", "scale=160:90,blackframe=amount=99:threshold=24",
        "-an", "-fps_mode", "passthrough", "-f", "null", "-",
    ], capture_output=True, check=True)
    if re.search(rb"\bpblack:\d+", decoded.stderr):
        raise ValueError("Decoded a black keyframe")


def repair_episode(folder, work, item, use_gpu):
    mp4 = folder / item["mp4"]
    original = work / "playback-originals" / mp4.name
    marker = work / item["id"] / "done.json"
    before = streams(mp4)
    if before["video"]["avg_frame_rate"] == f"{FPS}/1":
        verify_playback(mp4, before["video"], full=True)
        updated = before
    else:
        original.parent.mkdir(parents=True, exist_ok=True)
        if not original.exists():
            try:
                os.link(mp4, original)
            except OSError:
                backup = original.with_suffix(".part")
                shutil.copy2(mp4, backup)
                backup.replace(original)
        candidate = marker.with_name("playback-repair.mp4")
        length = before["audio"]["duration"]
        start = [
            "ffmpeg", "-nostdin", "-y", "-v", "error", "-xerror",
            "-filter_threads", "1", "-threads", "1", "-i", str(original),
            "-map", "0:v:0", "-map", "0:a:0", "-map", "0:s:0",
        ]
        tail = [
            *VIDEO_OPTIONS, "-c:a", "copy", "-c:s", "copy",
            "-movflags", "+faststart", "-t", length, str(candidate),
        ]
        nvenc = start + ["-vf", f"{VIDEO_FILTER},hwupload_cuda,fps={FPS}"] + NVENC + tail
        if not use_gpu or subprocess.run(nvenc, capture_output=True).returncode:
            subprocess.run(start + ["-vf", f"{VIDEO_FILTER},fps={FPS}"] + CPU + tail, check=True)
        updated = streams(candidate)
        verify_playback(candidate, updated["video"], full=True)
        if abs(float(updated["video"]["duration"]) - float(length)) > 1 / FPS + 0.005:
            raise ValueError("Repaired video does not cover the narration")
        if (updated["audio"]["codec_name"], updated["audio"]["nb_frames"],
            updated["subtitle"]["codec_name"], updated["subtitle"]["nb_frames"]) != (
            before["audio"]["codec_name"], before["audio"]["nb_frames"],
            before["subtitle"]["codec_name"], before["subtitle"]["nb_frames"],
        ):
            raise ValueError("Audio or subtitle packets changed during repair")
        candidate.replace(mp4)

    info = json.loads(marker.read_text(encoding="utf-8"))
    info.update(playback_fps=FPS, duration_sec=round(float(updated["audio"]["duration"]), 1),
                size_mb=round(mp4.stat().st_size / (1024 * 1024), 2))
    pending = marker.with_suffix(".pending")
    pending.write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")
    pending.replace(marker)
    return item["id"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*")
    parser.add_argument("--jobs", type=int, default=3, choices=range(1, 9))
    parser.add_argument("--cpu-jobs", type=int, default=0, choices=range(0, 9))
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[2]
    folder = root / "output" / "videos-高工" / "v4"
    work = root / "tmp" / "video_build_v4"
    manifest = json.loads((folder / "vocational-126-videos-manifest.json").read_text(encoding="utf-8"))
    available = {item["id"] for item in manifest}
    if len(manifest) != 126 or len(available) != 126 or set(args.ids) - available:
        parser.error("Expected a complete series manifest and valid episode IDs")
    planned = [item for item in manifest if not args.ids or item["id"] in args.ids]
    failed = []
    pending = SimpleQueue()
    for item in planned:
        pending.put(item)
    progress = 0
    lock = Lock()

    def worker(use_gpu):
        nonlocal progress
        while True:
            try:
                item = pending.get_nowait()
            except Empty:
                return
            try:
                episode_id = repair_episode(folder, work, item, use_gpu)
            except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as exc:
                with lock:
                    failed.append(item["id"])
                    print(f"[ERROR] {item['id']}: {exc}", flush=True)
            else:
                with lock:
                    progress += 1
                    print(f"[{progress}/{len(planned)}] {episode_id} verified", flush=True)

    with ThreadPoolExecutor(max_workers=args.jobs + args.cpu_jobs) as pool:
        jobs = [pool.submit(worker, True) for _ in range(args.jobs)]
        jobs.extend(pool.submit(worker, False) for _ in range(args.cpu_jobs))
        for job in jobs:
            job.result()
    if failed:
        parser.exit(1, "Repair incomplete: " + ", ".join(failed) + "\n")


if __name__ == "__main__":
    main()
