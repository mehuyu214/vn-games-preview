# U8演出・冒頭統一の前後スクリーンショット
# 使い方: .venv-qa/bin/python qa/shot_fx_opening.py before|after
# 対象: 桜 a01（センターテキスト＋レターボックス）/ 凛 c01 / 優奈 d01 /
#       美咲 b01（既存センター＋レターボックス追加）/ 桜 a02（レターボックス解除）
import os, sys
from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else "after"
OUT = f"qa/shots/fx-opening-{MODE}"
os.makedirs(OUT, exist_ok=True)


def open_game(pg, card):
    pg.goto("http://localhost:8901/index.html", wait_until="networkidle")
    pg.wait_for_timeout(600)
    pg.click(f".card >> nth={card}")
    pg.wait_for_timeout(400)
    if pg.locator("#gate").is_visible():
        pg.click("#gateYes")
    pg.wait_for_timeout(900)
    pg.click('#tsMenu button[data-act="start"]')
    pg.wait_for_timeout(1600)


def shot(pg, node, name):
    pg.evaluate(f"goTo('{node}')")
    pg.wait_for_timeout(1700)
    # タイプライター完了状態で撮る
    pg.evaluate("if (typeof completeType === 'function') completeType()")
    pg.wait_for_timeout(300)
    pg.screenshot(path=f"{OUT}/{name}.png")
    st = pg.evaluate(
        "(()=>{const s=document.getElementById('stage');"
        "const g=id=>{const e=document.getElementById(id);return e?String(e.hidden):'n/a'};"
        "return 'center:'+(s?s.classList.contains('center-text'):'?')"
        "+' lb:'+(s?s.classList.contains('lb-on'):'?')"
        "+' lbTopHidden:'+g('lbTop')+' locHidden:'+g('locCard')})()"
    )
    print(name, st)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 1920, "height": 1080})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: print("PAGEERROR", e))
    open_game(pg, 0)  # 桜
    shot(pg, "a01", "sakura-a01-opening-1920")
    shot(pg, "a02", "sakura-a02-after-opening-1920")
    open_game(pg, 2)  # 凛
    shot(pg, "c01", "rin-c01-opening-1920")
    open_game(pg, 3)  # 優奈
    shot(pg, "d01", "yuna-d01-opening-1920")
    open_game(pg, 1)  # 美咲
    shot(pg, "b01", "misaki-b01-opening-1920")
    shot(pg, "b1506", "misaki-b1506-after-opening-1920")
    ctx.close()
    b.close()
print("done", OUT)
