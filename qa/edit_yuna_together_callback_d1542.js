// W2 質的改善：優奈編の選択 d60 にフラグ together と後段の回収を与える
// 診断（2026-12-12 03:46 ラン）：前ラン候補の続き。優奈編の courage は
// 代入仕様のため d60「一緒に届けましょう／優奈さんの判断に任せます」
// （courage:2／setなし）は d158・d203 の選択に上書きされ、回収分岐も
// なかった。d176c「明日、隣にいてください」という彼女自身の願いは、
// 一緒に届けると言われた経験とも、判断を任されて自分で決められた経験
// とも接続していなかった。
// 対応：d60 に set {courage:2, together:1} / {together:0} を併設し
// （courage の終盤判定 d235 は不変、既存セーブ互換も維持）、栞の場面の
// 直後（d943 → d176c）の間に branch d1542 を挿入。together>=1 なら
// 「一緒に届けようと言ってくれた、一人で抱えなくていいと思えた、
// だから明日も」、else なら「判断に任せると言ってくれた、任されたから
// 自分で決められた、だから明日は」と、どちらの選択も d176c の
// 「明日、隣にいてください」の前段として回収する。GOOD/NORMAL 分岐
// d235 より前の共通ルートのため両方に効く。handed 回収（d1525、決断
// 直前）・ledger 回収（d1512、配達後）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_together_callback_d1542.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const THEN = [
  ['d1543', '優奈', 'あの日、', 'd1544'],
  ['d1544', '優奈', '一緒に届けようと', 'd1545'],
  ['d1545', '優奈', '言ってくれた。', 'd1546'],
  ['d1546', '優奈', '一人で抱えなくて', 'd1547'],
  ['d1547', '優奈', 'いいんだって、', 'd1548'],
  ['d1548', '優奈', '思えたの。', 'd1549'],
  ['d1549', '優奈', 'だから明日も、', 'd176c'],
];
const ELSE = [
  ['d1550', '優奈', 'あの日、', 'd1551'],
  ['d1551', '優奈', '判断に任せると', 'd1552'],
  ['d1552', '優奈', '言ってくれた。', 'd1553'],
  ['d1553', '優奈', '任されたから、', 'd1554'],
  ['d1554', '優奈', 'わたしは自分で', 'd1555'],
  ['d1555', '優奈', '決められたの。', 'd1556'],
  ['d1556', '優奈', 'だから明日は、', 'd176c'],
];

const choice = g.scenes.find(x => x.id === 'd60');
if (!choice || !choice.choice) throw new Error('choice not found: d60');
if (choice.choice[0].jump !== 'd61' || choice.choice[1].jump !== 'd64') {
  throw new Error(`d60 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"courage":2}' || choice.choice[1].set) {
  throw new Error(`d60 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'd943');
if (!anchor) throw new Error('anchor not found: d943');
if (anchor.jump !== 'd176c') throw new Error(`d943.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1542')) throw new Error('id collision: d1542');

choice.choice[0].set = { courage: 2, together: 1 };
choice.choice[1].set = { together: 0 };
anchor.jump = 'd1542';
g.scenes.push({ id: 'd1542', branch: { flag: 'together', min: 1, then: 'd1543', else: 'd1550' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d60 set together, d943 -> d1542(branch together) -> d1543..d1549 / d1550..d1556 -> d176c (15 new nodes)');
