// W2 質的改善：優奈編の判定フラグ courage に判定直前の回収分岐 d1585 を与える
// 診断（2026-12-12 17:46 ラン）：前ラン候補の判定フラグ台詞回収の続き。
// 優奈編では handed/together/ledger/invite/plan の各併設フラグに台詞回収分岐が
// ある一方、GOOD/NORMAL 判定 d235 に使われる courage（d203「明日、園田さんに
// 渡そう」で courage:3）自体には台詞回収がなく、明日渡すと決めた経験も
// 作戦を練る道を選んだ経験も、配達後の閉館後・優奈自身の言葉が言えるかどうかの
// 分岐点へ接続していなかった。
// 対応：ledger 回収（d1512、d1518/d1524 で合流）の直後・判定 d235 の直前に
// branch d1585 を挿入。courage>=3 なら「あの決断が、背中を押したの。祖母の
// 言葉を届けられたの。私の言葉も、今日、届けたいの」、else なら「作戦を
// 練ろうと言ってくれた。手紙は、無事に届けられたの。私の言葉は、まだ準備が
// 要るの」と回収して d235 へ合流。plan 回収（d1572、配達の日直前）とは場面を
// 分け、判定前の共通ルートのため両分岐とも到達可能で、courage の判定条件・
// 既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。全員成人・合意ありは
// 維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_courage_callback_d1585.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1586', '優奈', 'あの決断が、', 'd1587'],
  ['d1587', '優奈', '背中を押したの。', 'd1588'],
  ['d1588', '優奈', '祖母の言葉を', 'd1589'],
  ['d1589', '優奈', '届けられたの。', 'd1590'],
  ['d1590', '優奈', '私の言葉も、', 'd1591'],
  ['d1591', '優奈', '今日、届けたいの。', 'd235'],
];
const ELSE = [
  ['d1592', '優奈', '作戦を練ろうと', 'd1593'],
  ['d1593', '優奈', '言ってくれた。', 'd1594'],
  ['d1594', '優奈', '手紙は、無事に', 'd1595'],
  ['d1595', '優奈', '届けられたの。', 'd1596'],
  ['d1596', '優奈', '私の言葉は、', 'd1597'],
  ['d1597', '優奈', 'まだ準備が要るの。', 'd235'],
];

const choice = g.scenes.find(x => x.id === 'd203');
if (!choice || !choice.choice) throw new Error('choice not found: d203');
if (JSON.stringify(choice.choice[0].set) !== '{"courage":3,"plan":0}' ||
    JSON.stringify(choice.choice[1].set) !== '{"plan":1}') {
  throw new Error(`d203 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
for (const anchorId of ['d1518', 'd1524']) {
  const anchor = g.scenes.find(x => x.id === anchorId);
  if (!anchor || anchor.jump !== 'd235') throw new Error(`${anchorId}.jump mismatch: ${anchor && anchor.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1585')) throw new Error('id collision: d1585');

for (const anchorId of ['d1518', 'd1524']) {
  g.scenes.find(x => x.id === anchorId).jump = 'd1585';
}
g.scenes.push({ id: 'd1585', branch: { flag: 'courage', min: 3, then: 'd1586', else: 'd1592' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1518/d1524 -> d1585(branch courage) -> d1586..d1591 / d1592..d1597 -> d235 (13 new nodes)');
