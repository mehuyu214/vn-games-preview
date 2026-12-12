// W2 質的改善：優奈編 NORMAL ルートに courage の型区別回収分岐 d1598 を与える
// 診断（2026-12-12 20:46 ラン）：前ラン候補「NORMAL 側の型区別を他作品へ」。
// 優奈編の courage は代入仕様で、判定 d235 は courage>=3 で GOOD。
// GOOD 側は d203「明日、園田さんに渡そう」のみ到達で型は単一。
// NORMAL 側（courage<3）は型の区別がなかった。NORMAL 到達は
// (a) courage==2＝d60「一緒に届けましょう」または d158「明日、届けに
// 行きましょう」で踏み込んだが、d203 で「まず作戦を練ろう」を選んだ
// 「近接型」と、(b) courage 0-1＝「優奈さんの判断に任せます」／
// 「榊さんも誘いましょう」側で直接は踏み込まなかった「見守り型」に
// 分かれる。NORMAL 冒頭の地の文 d271-d274（共通）の直後・優奈の
// 別れの台詞 d275「悠太さん、今日はありがとう」の前に branch d1598
// （courage>=2）を挿入し、近接型には「何度も、背中を押してくれたの。
// 最後の一歩が、今日は届かなかったの。それでも、ありがとう。」、
// 見守り型には「急かさず、見守ってくれたの。私の歩幅で、進めたの。
// 自分の言葉は、まだ直しているの。」と優奈自身の言葉で型を回収して
// d275 へ合流する。判定直前の共通回収 d1585 とは場面を分けた。
// 両分岐とも NORMAL ルートで到達可能（courage2 は d60/d158 肯定→
// d203 否定、0-1 は d60・d158 とも否定側）。courage の判定条件・
// 既存セーブ互換は不変（flags 未設定は engine が 0 として扱う）。
// 台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。
// R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_courage_callback_d1598.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1599', '優奈', '何度も、', 'd1600'],
  ['d1600', '優奈', '背中を', 'd1601'],
  ['d1601', '優奈', '押してくれたの。', 'd1602'],
  ['d1602', '優奈', '最後の一歩が、', 'd1603'],
  ['d1603', '優奈', '今日は', 'd1604'],
  ['d1604', '優奈', '届かなかったの。', 'd1605'],
  ['d1605', '優奈', 'それでも、', 'd1606'],
  ['d1606', '優奈', 'ありがとう。', 'd275'],
];
const ELSE = [
  ['d1607', '優奈', '急かさず、', 'd1608'],
  ['d1608', '優奈', '見守って', 'd1609'],
  ['d1609', '優奈', 'くれたの。', 'd1610'],
  ['d1610', '優奈', '私の歩幅で、', 'd1611'],
  ['d1611', '優奈', '進めたの。', 'd1612'],
  ['d1612', '優奈', '自分の言葉は、', 'd1613'],
  ['d1613', '優奈', 'まだ', 'd1614'],
  ['d1614', '優奈', '直しているの。', 'd275'],
];

const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'd274');
if (!anchor || anchor.jump !== undefined) throw new Error(`d274 mismatch: ${JSON.stringify(anchor)}`);
const idx274 = g.scenes.findIndex(x => x.id === 'd274');
if (!g.scenes[idx274 + 1] || g.scenes[idx274 + 1].id !== 'd275') {
  throw new Error(`d274 next mismatch: ${g.scenes[idx274 + 1] && g.scenes[idx274 + 1].id}`);
}
const farewell = g.scenes.find(x => x.id === 'd275');
if (!farewell || farewell.name !== '優奈') throw new Error(`d275 mismatch: ${JSON.stringify(farewell)}`);
// courage の型前提を検証（d60/d158 肯定側のみ courage:2、d203 否定側は不変）
const d60 = g.scenes.find(x => x.id === 'd60');
if (!d60 || d60.choice[0].set.courage !== 2 || d60.choice[1].set.courage !== undefined) {
  throw new Error(`d60 set mismatch: ${JSON.stringify(d60 && d60.choice)}`);
}
const d158 = g.scenes.find(x => x.id === 'd158');
if (!d158 || d158.choice[0].set.courage !== 2 || d158.choice[1].set.courage !== undefined) {
  throw new Error(`d158 set mismatch: ${JSON.stringify(d158 && d158.choice)}`);
}
const d203 = g.scenes.find(x => x.id === 'd203');
if (!d203 || d203.choice[0].set.courage !== 3 || d203.choice[1].set.courage !== undefined) {
  throw new Error(`d203 set mismatch: ${JSON.stringify(d203 && d203.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1598')) throw new Error('id collision: d1598');

anchor.jump = 'd1598';
g.scenes.push({ id: 'd1598', branch: { flag: 'courage', min: 2, then: 'd1599', else: 'd1607' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d274 -> d1598(branch courage>=2) -> d1599..d1606 / d1607..d1614 -> d275 (17 new nodes)');
