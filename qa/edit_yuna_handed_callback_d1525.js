// W2 質的改善：優奈編の最初の選択 d29 にフラグ handed と後段の回収を与える
// 診断（2026-12-12 02:46 ラン）：前ラン候補の続き。優奈編の courage は
// 代入仕様のため d29（courage:1）/d60（courage:2）/d158（courage:2）の
// 初期選択は後の選択に上書きされ、回収分岐も ledger の d1512 のみで、
// 最初の選択「理由を聞かず本を渡す／理由だけ教えてと食い下がる」は
// 終盤の決断（d203「明日、園田さんに渡そう」）に接続していなかった。
// 対応：d29 に set {courage:1, handed:1} / {handed:0} を併設し
// （courage の終盤判定 d235 は不変、既存セーブ互換も維持）、決断の選択
// d203 の直前（d1359 → d203）の間に branch d1525 を挿入。handed>=1 なら
// 「理由も聞かずに本を渡してくれた、あの信頼がここまで連れてきた」、
// else なら「理由だけ教えてと食い下がってくれた、あの真っ直ぐさが
// ここまで連れてきた」と、どちらの選択も決断の前段として回収して
// d203 へ合流する。GOOD/NORMAL 分岐 d235 より前の共通ルートのため
// 両方に効く。ledger 回収（d1512、配達後）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_handed_callback_d1525.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const THEN = [
  ['d1526', '優奈', '最初の日、', 'd1527'],
  ['d1527', '優奈', '理由も聞かずに', 'd1528'],
  ['d1528', '優奈', '本を渡して', 'd1529'],
  ['d1529', '優奈', 'くれた。', 'd1530'],
  ['d1530', '優奈', 'あの信頼が、', 'd1531'],
  ['d1531', '優奈', 'わたしを', 'd1532'],
  ['d1532', '優奈', 'ここまで', 'd1533'],
  ['d1533', '優奈', '連れてきたの。', 'd203'],
];
const ELSE = [
  ['d1534', '優奈', '最初の日、', 'd1535'],
  ['d1535', '優奈', '理由だけ教えてと', 'd1536'],
  ['d1536', '優奈', '食い下がって', 'd1537'],
  ['d1537', '優奈', 'くれた。', 'd1538'],
  ['d1538', '優奈', 'あの真っ直ぐさが、', 'd1539'],
  ['d1539', '優奈', 'わたしを', 'd1540'],
  ['d1540', '優奈', 'ここまで', 'd1541'],
  ['d1541', '優奈', '連れてきたの。', 'd203'],
];

const choice = g.scenes.find(x => x.id === 'd29');
if (!choice || !choice.choice) throw new Error('choice not found: d29');
if (choice.choice[0].jump !== 'd30' || choice.choice[1].jump !== 'd33') {
  throw new Error(`d29 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"courage":1}' || choice.choice[1].set) {
  throw new Error(`d29 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'd1359');
if (!anchor) throw new Error('anchor not found: d1359');
if (anchor.jump !== 'd203') throw new Error(`d1359.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1525')) throw new Error('id collision: d1525');

choice.choice[0].set = { courage: 1, handed: 1 };
choice.choice[1].set = { handed: 0 };
anchor.jump = 'd1525';
g.scenes.push({ id: 'd1525', branch: { flag: 'handed', min: 1, then: 'd1526', else: 'd1534' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d29 set handed, d1359 -> d1525(branch handed) -> d1526..d1533 / d1534..d1541 -> d203 (17 new nodes)');
