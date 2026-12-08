"""Check rendered lessons in Edge's local MP4 player."""

import asyncio
import json
import os

from build_all_subjects_videos import PersistentCDPRenderer

CHECK = """
async (expectedUrl) => {
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  for (let attempt = 0; attempt < 100; attempt++) {
    const video = document.querySelector('video');
    if (decodeURI(location.href) === decodeURI(expectedUrl) && video?.readyState >= 2) break;
    await wait(75);
  }
  const video = document.querySelector('video');
  if (!video || video.readyState < 2 || decodeURI(location.href) !== decodeURI(expectedUrl)) {
    return { error: 'Expected video never became ready' };
  }
  if (video.videoWidth !== 1920 || video.videoHeight !== 1080 || !Number.isFinite(video.duration)) {
    return { error: 'Incorrect video dimensions or duration' };
  }
  video.muted = true;
  const checks = [];
  for (const target of [2, Math.floor(video.duration / 2), Math.floor(video.duration - 4)]) {
    video.pause();
    video.currentTime = target;
    for (let attempt = 0; attempt < 100 && (video.seeking || video.readyState < 2); attempt++) await wait(65);
    if (video.error || video.seeking || video.readyState < 2) {
      return { error: 'Seek did not complete', target };
    }
    const before = video.getVideoPlaybackQuality().totalVideoFrames;
    const start = video.currentTime;
    await video.play();
    await wait(500);
    const frames = video.getVideoPlaybackQuality().totalVideoFrames - before;
    const advanced = video.currentTime - start;
    video.pause();
    if (frames < 4 || advanced < 0.28) return { error: 'Playback stalled', target, frames, advanced };
    checks.push({ target, frames });
  }
  return { checks };
}
"""


async def verify_browser_outputs(files, work):
    report = {}
    failures = {}
    async with PersistentCDPRenderer(work / f"edge_playback_verify_{os.getpid()}") as browser:
        for index, (episode_id, path) in enumerate(files, 1):
            url = path.resolve().as_uri()
            result = {}
            for _ in range(2):
                try:
                    await browser.call("Page.navigate", {"url": url})
                    await asyncio.sleep(0.3)
                    response = await asyncio.wait_for(browser.call("Runtime.evaluate", {
                        "expression": f"({CHECK})({json.dumps(url)})",
                        "awaitPromise": True,
                        "returnByValue": True,
                    }), timeout=40)
                    result = response.get("result", {}).get("value", {})
                except (RuntimeError, TimeoutError) as error:
                    result = {"error": str(error)}
                if result.get("checks"):
                    report[episode_id] = result["checks"]
                    break
            else:
                failures[episode_id] = result.get("error", "Player check returned no result")
            if index % 15 == 0:
                print(f"Edge checked {index}/{len(files)}", flush=True)
    if failures:
        raise RuntimeError(json.dumps(failures, ensure_ascii=False))
    filename = "edge-release-qa.json" if len(files) == 126 else "edge-pilot-qa.json"
    (work / filename).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Edge start, middle and end playback passed for {len(report)}/{len(files)}", flush=True)
