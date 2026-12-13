// W2 質的改善：優奈編 NORMAL ルートに together の回収分岐 d1615 を与える
// 診断（2026-12-13 11:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：優奈 handed/together/ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。優奈編 together（d60「一緒に届け
// ましょうと言う（together:1）／優奈さんの判断に任せますと言う
// （together:0）」）の回収 d1542 は判定前（d943→d1542）で「一人で
// 抱えなくていいんだって思えたの／任されたから自分で決められたの」
// と前向きに回収するのみで、エンディングでは二度と回収されない。
// NORMAL ルートの別れの場面では優奈は「隣にいてくれて、助かり
// ました」「隣にいる、というのは大きなことです」（d275c-d1253）と
// 告げた直後に「……わたしは、直すことしかできません。届けるのは、
// 祖母の言葉だけ」（d276-d277）と自分の言葉の届かなさを嘆く。
// together=1（「一緒に届けよう」と言われた型）は「隣にいると言えた
// のに私の言葉だけ届かない」対比として、together=0（判断を任され
// 自分で決めて届けられた型）は「祖母の言葉は届けられたのに私の
// 言葉だけ届かない」対比として、どちらも NORMAL の「自分の言葉は
// 届かない」結末と直接接続できる。
// 対応：「大きなことです」d1253 の直後・「……わたしは、」d276 の
// 直前に together 回収を挿入する。together>=1 なら「一緒に届けようと
// 言ってくれた日。隣にいる、と言えたのに。私の言葉だけ、届かない
// の。」、else なら「判断に任せると言ってくれた日。自分で決めて、
// 届けられたのに。私の言葉だけ、届かないの。」と優奈自身の言葉で
// 回収して d276 へ合流する。判定前の together 回収 d1542（明日の
// 前夜、隣にいてくださいの場面）・courage 回収 d1598（NORMAL 冒頭）
// とは場面を分けた（こちらは別れの言葉の核心、「隣にいる」の直後）。
// 判定条件・既存セーブ互換は不変（together は d60 のみで設定され、
// NORMAL でも 0/1 両到達：together=1 は courage2→d203 で plan 選択、
// together=0 は d158 肯定→plan 選択または全て見守り側）。台詞
// ノードは9字以内（検証付き）。全員成人・合意ありは維持。R18なし。
// 既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_together_callback_d1615.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1616', '優奈', '一緒に届けようと', 'd1617'],
  ['d1617', '優奈', '言ってくれた日。', 'd1618'],
  ['d1618', '優奈', '隣にいる、', 'd1619'],
  ['d1619', '優奈', 'と言えたのに。', 'd1620'],
  ['d1620', '優奈', '私の言葉だけ、', 'd1621'],
  ['d1621', '優奈', '届かないの。', 'd276'],
];
const ELSE = [
  ['d1622', '優奈', '判断に任せると', 'd1623'],
  ['d1623', '優奈', '言ってくれた日。', 'd1624'],
  ['d1624', '優奈', '自分で決めて、', 'd1625'],
  ['d1625', '優奈', '届けられたのに。', 'd1626'],
  ['d1626', '優奈', '私の言葉だけ、', 'd1627'],
  ['d1627', '優奈', '届かないの。', 'd276'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1253（優奈「大きなことです」、jump で d276 へ）
const anchor = g.scenes.find(x => x.id === 'd1253');
if (!anchor || anchor.jump !== 'd276' || anchor.name !== '優奈' ||
    anchor.text !== '大きなことです') {
  throw new Error(`d1253 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 d276（優奈「……わたしは、」）
const merge = g.scenes.find(x => x.id === 'd276');
if (!merge || merge.name !== '優奈' || merge.text !== '……わたしは、') {
  throw new Error(`d276 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の together 回収 d1542
const cb = g.scenes.find(x => x.id === 'd1542');
if (!cb || !cb.branch || cb.branch.flag !== 'together' || cb.branch.min !== 1 ||
    cb.branch.then !== 'd1543' || cb.branch.else !== 'd1550') {
  throw new Error(`d1542 branch mismatch: ${JSON.stringify(cb)}`);
}
// together の型前提を検証（d60 は両選択とも together を明示代入、
// together の設定箇所は d60 のみ）
const d60 = g.scenes.find(x => x.id === 'd60');
if (!d60 || d60.choice[0].set.together !== 1 || d60.choice[1].set.together !== 0) {
  throw new Error(`d60 set mismatch: ${JSON.stringify(d60 && d60.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'together' in c.set && n.id !== 'd60') throw new Error(`unexpected together setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1615')) throw new Error('id collision: d1615');

g.scenes.find(x => x.id === 'd1253').jump = 'd1615';
g.scenes.push({ id: 'd1615', branch: { flag: 'together', min: 1, then: 'd1616', else: 'd1622' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1253 -> d1615(branch together>=1) -> d1616..d1621 / d1622..d1627 -> d276 (13 new nodes)');
