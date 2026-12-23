# U8演出・ED直前レターボックスの前後スクリーンショット
# 使い方: .venv-qa/bin/python qa/shot_fx_ending.py before|after
# 対象: 各作品のENDノードと直前ノード（桜a527/a276・美咲b293/b825・
#       凛c291/c1260・優奈d270/d1111・セレナe455/e765）
import os, sys
from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else "after"
OUT = f"qa/shots/fx-ending-{MODE}"
os.makedirs(OUT, exist_ok=True)

# (card index, [(node, name), ...])
# (card, letterbox解除ノード, [(node, name), ...])
# 冒頭の letterbox:true は解除ノードを経由しないと残るため、実プレイ同様に
# 解除ノードへ一度遷移してから対象ノードへ移る
TARGETS = [
    (0, "a02", [("a276", "sakura-a276-pre-end-1920"), ("a527", "sakura-a527-end-1920")]),
    (1, "b1506", [("b825", "misaki-b825-pre-end-1920"), ("b293", "misaki-b293-end-1920")]),
    (2, "c02", [("c1260", "rin-c1260-pre-end-1920"), ("c291", "rin-c291-end-1920")]),
    (3, "d02", [("d1111", "yuna-d1111-pre-end-1920"), ("d270", "yuna-d270-end-1920")]),
    (4, "e02", [("e765", "serena-e765-pre-end-1920"), ("e455", "serena-e455-end-1920")]),
]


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
    pg.evaluate("if (typeof completeType === 'function') completeType()")
    pg.wait_for_timeout(300)
    pg.screenshot(path=f"{OUT}/{name}.png")
    st = pg.evaluate(
        "(()=>{const s=document.getElementById('stage');"
        "const t=document.getElementById('text');"
        "return 'lb:'+(s?s.classList.contains('lb-on'):'?')"
        "+' lbTopHidden:'+document.getElementById('lbTop').hidden"
        "+' text:'+(t?t.textContent.slice(0,30):'?')})()"
    )
    print(name, st)


with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 1920, "height": 1080})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: print("PAGEERROR", e))
    for card, clear_node, shots in TARGETS:
        open_game(pg, card)
        pg.evaluate(f"goTo('{clear_node}')")
        pg.wait_for_timeout(800)
        for node, name in shots:
            shot(pg, node, name)
    ctx.close()
    b.close()
print("done", OUT)
