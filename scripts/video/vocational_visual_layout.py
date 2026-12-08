"""High-contrast layouts shared by the refreshed vocational videos."""

from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


@lru_cache
def diagram_styles():
    css = (ROOT / "apps/web/src/app/globals.css").read_text(encoding="utf-8")
    start = css.index(".cv-svg {")
    end = css.index(".cv-figure-canvas", start)
    return css[start:end] + """
    .split-row, .split-arch { grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); gap: 30px; }
    .svg-box > svg { display: block; width: 100%; height: auto; max-height: 600px; }
    .svg-box > .cv-svg { background: #faf8f2; border-radius: 18px; min-width: 0; overflow: hidden; }
    .arch-frame img { max-height: 540px; }
    .cv-svg {
      --cv-ink: #182438; --cv-muted: #48546a; --cv-paper: #faf8f2;
      --cv-blue: #154f93; --cv-red: #9c302d; --cv-green: #14715e; --cv-amber: #8a570c;
      --cv-grid: #c1c6cf;
    }
    """


def style_diagrams(html):
    return html.replace("</style>", diagram_styles() + "</style>", 1)
