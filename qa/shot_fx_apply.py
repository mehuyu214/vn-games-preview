# U8演出レイヤー実データ適用の前後スクリーンショット
# 使い方: .venv-qa/bin/python qa/shot_fx_apply.py before|after
# 対象: 美咲 b36 ロケーションカード / 桜 a826 カットイン帯
import os, sys
from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else "after"
OUT = f"qa/shots/fx-apply-{MODE}"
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
    pg.screenshot(path=f"{OUT}/{name}.png")
    st = pg.evaluate("(()=>{const g=id=>{const e=document.getElementById(id);return e?String(e.hidden):'n/a'};"
                     "return 'cutin:'+g('cutin')+' loc:'+g('locCard')})()")
    print(name, st)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 1920, "height": 1080})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: print("PAGEERROR", e))
    open_game(pg, 1)  # 美咲
    shot(pg, "b36", "misaki-b36-loc-1920")
    shot(pg, "b109", "misaki-b109-loc-1920")
    shot(pg, "b2569", "misaki-b2569-cutin-1920")
    pg.goto("http://localhost:8901/index.html", wait_until="networkidle")
    pg.wait_for_timeout(600)
    pg.click(".card >> nth=0")  # 桜
    pg.wait_for_timeout(400)
    if pg.locator("#gate").is_visible():
        pg.click("#gateYes")
    pg.wait_for_timeout(900)
    pg.click('#tsMenu button[data-act="start"]')
    pg.wait_for_timeout(1600)
    shot(pg, "a826", "sakura-a826-cutin-1920")
    ctx.close()
    b.close()
print("done", OUT)
