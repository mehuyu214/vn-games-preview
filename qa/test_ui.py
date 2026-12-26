# VN Arcade 新UI 自動テスト（Playwright / ローカル配信）
import sys, json
from playwright.sync_api import sync_playwright

BASE = "http://localhost:8901/index.html"
results = []
errors = []

def check(name, cond):
    results.append((name, bool(cond)))
    print(("PASS " if cond else "FAIL ") + name)

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    pg.goto(BASE, wait_until="networkidle")

    check("ポータル表示・カード5件", pg.locator(".card").count() == 5)
    pg.screenshot(path="qa/shots/portal_1920.png")

    pg.click(".card >> nth=0")
    pg.wait_for_timeout(400)
    check("年齢ゲート表示", pg.locator("#gate").is_visible())
    pg.click("#gateYes")
    pg.wait_for_timeout(900)
    check("作品タイトル表示", pg.locator("#titleScr").is_visible())
    check("EXTRAはロック中", pg.locator('#tsMenu button[data-act="extra"]').is_disabled())
    pg.screenshot(path="qa/shots/title_sakura_1920.png")

    pg.click('#tsMenu button[data-act="start"]')
    pg.wait_for_timeout(1200)
    check("本編表示", pg.locator("#game").is_visible())
    check("1行目テキストあり", len(pg.locator("#text").inner_text()) > 0)
    pg.screenshot(path="qa/shots/game_1920.png")

    # 選択肢まで進める（書き直し版は最初の選択肢が a49＝48ノード先のため上限を拡大。
    # 旧版は a08＝7ノード先で 14 回で足りた。a01 は長文で複数ページに分かれる。
    # 2026-11-30 14:46：a345/a346 の分割で経路が2ページ増え 100 回では届かなくなったため 120 へ。
    # エンジン側の不具合ではなくテストの回数上限の問題）
    # 2026-12-02 06:46：桜14字行の分割で最初の選択肢までの経路が5ノード増え
    # （a06→a549・a07→a550・a27→a551・a36→a552・a39→a553）120 回では届かなくなったため 140 へ。
    # 2026-12-06 16:46：桜11字行の分割で最初の選択肢までの経路が6ノード増え
    # （a03→a688・a21→a689・a28→a690・a29→a691・a31→a692・a47→a693）140 回では届かなくなったため 160 へ。
    # エンジン側の不具合ではなくテストの回数上限の問題
    # 2026-12-11 00:46：桜編冒頭へ信号の伏線シーン12ノード（a816〜a827）を
    # 挿入し最初の選択肢までの経路が増えたため 160→190 へ。
    # 2026-12-15 09:46：桜編序盤の嘘の場面へすれ違い27ノード（a1177〜a1203）を
    # 挿入し最初の選択肢までの経路が増えたため 190→260 へ。
    found = False
    for i in range(260):
        if pg.locator("#choices").is_visible():
            found = True
            break
        pg.click("#textbox")
        pg.wait_for_timeout(320)
    check("選択肢が出現", found)
    pg.screenshot(path="qa/shots/choices_1920.png")
    pg.click("#choices button >> nth=0")
    pg.wait_for_timeout(600)
    check("選択肢を選んで進行", pg.locator("#choices").is_hidden())

    # クイックセーブ→セーブ画面
    pg.click('#quickbar button[data-q="qsave"]')
    pg.wait_for_timeout(300)
    pg.click('#quickbar button[data-q="save"]')
    pg.wait_for_timeout(500)
    check("セーブ画面表示", pg.locator("#saveScr").is_visible())
    check("クイック枠にデータ", "QUICK" in pg.locator("#slotQuick").inner_text())
    pg.screenshot(path="qa/shots/save_1920.png")
    pg.click("#saveClose")

    # 通常スロットにも保存
    pg.click('#quickbar button[data-q="save"]')
    pg.wait_for_timeout(400)
    pg.click("#slots .slot >> nth=0")
    pg.wait_for_timeout(400)
    txt = pg.locator("#slots .slot >> nth=0").inner_text()
    check("スロット1に保存された", "桜色シグナル" in txt)
    has_thumb = pg.locator("#slots .slot").nth(0).locator("img.thumb").count() == 1
    check("サムネイル付き", has_thumb)
    pg.click("#saveClose")

    # バックログ
    pg.click('#quickbar button[data-q="log"]')
    pg.wait_for_timeout(400)
    check("バックログ表示・行あり", pg.locator("#backlog").is_visible() and pg.locator(".log-line").count() > 3)
    pg.screenshot(path="qa/shots/log_1920.png")
    pg.click("#logClose")

    # コンフィグ
    pg.click('#quickbar button[data-q="config"]')
    pg.wait_for_timeout(300)
    check("コンフィグ表示", pg.locator("#configScr").is_visible())
    pg.screenshot(path="qa/shots/config_1920.png")
    pg.click("#configClose")

    # ボスキー
    pg.keyboard.press("Backspace")
    pg.wait_for_timeout(200)
    check("ボスキー表示", pg.locator("#bossScr").is_visible())
    pg.keyboard.press("Backspace")
    pg.wait_for_timeout(200)
    check("ボスキー解除", pg.locator("#bossScr").is_hidden())

    # a197の選択肢で「約束は約束だ。開けずに渡そう」を選んで trust=1 → a207分岐 else →
    # a277〜a297（選択肢なし）→ NORMAL END a297 到達（書き直し版の構造。
    # 旧版の a16／a20 は書き直しで消滅）。エンド到達後にタイトルへ戻るまで送る
    # ループ回数: 各ノードは複数ページあり、タイプライタ完了にも1クリック使うため
    # 60 では足りなくなった（2026-11-30 W2 分割で a201→a436 が1ページ増え、61 クリック要した）。
    # 2026-12-11 W2 で a581→a297 間に14ノード（a842〜a855）を挿入し 90 でも不足したため 120 へ。
    # 2026-12-12 W2 で a289→a290 間に doubt 型区別16ノード（a943〜a958）を挿入し 120 でも
    # 不足したため 160 へ。
    # 2026-12-14 W2 で a950/a958→a290 間に時計台のすれ違い25ノード（a1128〜a1152）を
    # 挿入し 160 でも不足したため 220 へ。
    # 2026-12-16 W2 で a635→a1007 間に平らな笑顔の選び直し27ノード（a1337〜a1363）を
    # 挿入し 220 でも不足したため 300 へ。エンジン側の不具合ではなくテストの回数上限の問題
    # 2026-12-18 W2 で a289→a973 間に todo-NORMAL の選び直し37ノード（a1621〜a1657）を
    # 挿入し経路が284ノードとなり 300 では届かなくなったため 420 へ
    # 2026-12-19 W2 で a936/a941→a207 間に trust の選び直し31ノード（a1814〜a1844）を
    # 挿入し必要クリック数が453回（実測、a297到達・エラーなし）となり 420 では
    # 届かなくなったため 540 へ。エンジン側の不具合ではなくテストの回数上限の問題
    # 2026-12-24 W2 で a940→a941 間に trust else の選び直し17ノード（a2364〜a2380）を
    # 挿入し、この trust=1 経路が長くなって 540 では届かなくなったため 640 へ。
    # エンジン側の不具合ではなくテストの回数上限の問題
    # 2026-12-26 W2 で a981→a1658 間に知る勇気の選び直し28ノード（a2732〜a2759）を
    # 挿入し、この経路が長くなって 640 では届かなくなったため 720 へ。
    # エンジン側の不具合ではなくテストの回数上限の問題
    pg.evaluate("goTo('a197')")
    pg.wait_for_timeout(600)
    pg.click("#choices button >> nth=1")
    pg.wait_for_timeout(600)
    for _ in range(720):
        if pg.locator("#titleScr").is_visible():
            break
        if pg.locator("#game").is_visible():
            pg.click("#textbox")
        pg.wait_for_timeout(400)
    txt = pg.evaluate("localStorage.getItem('vna_progress_v1')") or ""
    check("エンディングが記録された", "a297" in txt)
    check("タイトルに戻った", pg.locator("#titleScr").is_visible())
    check("EXTRAが解放された", not pg.locator('#tsMenu button[data-act="extra"]').is_disabled())
    check("CONTINUEが有効", not pg.locator('#tsMenu button[data-act="continue"]').is_disabled())

    # EXTRA: フローチャート/ギャラリー/エンディング
    pg.click('#tsMenu button[data-act="extra"]')
    pg.wait_for_timeout(600)
    check("フローチャート表示", pg.locator(".flow-node").count() >= 4)
    pg.screenshot(path="qa/shots/flow_1920.png")
    pg.click('.extra-tabs button[data-tab="gallery"]')
    pg.wait_for_timeout(400)
    check("ギャラリー表示", pg.locator(".g-item").count() >= 5)
    pg.screenshot(path="qa/shots/gallery_1920.png")
    pg.click('.extra-tabs button[data-tab="ends"]')
    pg.wait_for_timeout(300)
    check("エンディング一覧", pg.locator(".end-row").count() == 2)
    pg.click("#extraClose")

    # ロード画面から復帰できる
    pg.click('#tsMenu button[data-act="load"]')
    pg.wait_for_timeout(400)
    pg.click("#slots .slot >> nth=0")
    pg.wait_for_timeout(800)
    check("ロードで本編復帰", pg.locator("#game").is_visible())

    # リロード後もポータルに達成チップ
    pg.goto(BASE, wait_until="networkidle")
    check("達成チップ表示", "END" in pg.locator(".card >> nth=0").inner_text())

    # 390x844 / 1366x768
    pg2 = b.new_page(viewport={"width": 390, "height": 844})
    pg2.on("pageerror", lambda e: errors.append("mobile: " + str(e)))
    pg2.goto(BASE, wait_until="networkidle")
    pg2.screenshot(path="qa/shots/portal_390.png")
    pg2.click(".card >> nth=0")
    pg2.wait_for_timeout(400)
    if pg2.locator("#gate").is_visible():
        pg2.click("#gateYes")
    pg2.wait_for_timeout(900)
    pg2.screenshot(path="qa/shots/title_390.png")
    pg2.click('#tsMenu button[data-act="start"]')
    pg2.wait_for_timeout(1200)
    pg2.screenshot(path="qa/shots/game_390.png")
    check("モバイルで本編表示", pg2.locator("#game").is_visible())
    pg3 = b.new_page(viewport={"width": 1366, "height": 768})
    pg3.goto(BASE, wait_until="networkidle")
    pg3.screenshot(path="qa/shots/portal_1366.png")
    b.close()

fails = [n for n, ok in results if not ok]
print("\n==== SUMMARY ====")
print(f"{len(results) - len(fails)}/{len(results)} passed")
if fails: print("FAILED:", fails)
if errors: print("PAGE ERRORS:", json.dumps(errors[:8], ensure_ascii=False))
sys.exit(1 if fails or errors else 0)
