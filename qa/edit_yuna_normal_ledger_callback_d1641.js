// W2 質的改善：優奈編 NORMAL ルートに ledger の回収分岐 d1641 を与える
// 診断（2026-12-13 13:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：優奈 ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。優奈編 ledger（d122「あの本の記録を
// 調べたいと言う（ledger:1）／園田さんに直接聞きたいと言う
// （ledger:0）」）の回収 d1512 は判定前（d234→d1512→d235）で「記録が／
// 人の声が祖母の気持ちを教えて／届けてくれた」と前向きに回収するのみ
// で、エンディングでは二度と回収されなかった。NORMAL ルートの別れの
// 場面では悠太が「園田さんに、ちゃんと届けたじゃないですか」
// （d277-d1197）と励まし、優奈は「あれは、祖母の言葉です。わたしの
// 言葉じゃ、ない。」（d278-d1212）と応える。ledger=1（台帳の記録が
// 祖母の気持ちを教えてくれた型）は「記録は祖母の気持ちを教えてくれた
// のに私の気持ちは記録のどこにもない」、ledger=0（人の声が祖母の
// 気持ちを届けてくれた型）は「人の声は祖母の気持ちを届けてくれたのに
// 私の声はまだ届いていない」として、どちらも NORMAL の「自分の言葉は
// 届かない」結末と直接接続できる。
// 対応：「わたしの言葉じゃ、ない。」d1212 の直後・「わたしの言葉は、」
// d392 の直前に ledger 回収を挿入する。ledger>=1 なら「あの時、台帳を
// 調べたいって言ってくれた。記録が、祖母の気持ちを教えてくれた。私の
// 気持ちは、記録のどこにもないの。」、else なら「あの時、園田さんに
// 聞きたいって言ってくれた。人の声が、祖母の気持ちを届けてくれた。
// 私の声は、まだ届いていないの。」と優奈自身の言葉で回収して d392 へ
// 合流し、直後の「わたしの言葉は、まだ製本中なんです」へ自然に
// つなげる。判定前の ledger 回収 d1512（詩集が届いた直後）・together
// 回収 d1615（「隣にいる」の直後）・handed 回収 d1628（「製本中」の
// 告白の直後）とは場面を分けた（こちらは悠太の励ましへの応答の直後）。
// 判定条件・既存セーブ互換は不変（ledger は d122 のみで設定され、
// NORMAL でも 0/1 両到達：NORMAL は d235 の courage 判定で決まり
// ledger とは独立）。台詞ノードは9字以内（検証付き）。全員成人・
// 合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_ledger_callback_d1641.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1642', '優奈', 'あの時、台帳を', 'd1643'],
  ['d1643', '優奈', '調べたいって', 'd1644'],
  ['d1644', '優奈', '言ってくれた。', 'd1645'],
  ['d1645', '優奈', '記録が、祖母の', 'd1646'],
  ['d1646', '優奈', '気持ちを', 'd1647'],
  ['d1647', '優奈', '教えてくれた。', 'd1648'],
  ['d1648', '優奈', '私の気持ちは、', 'd1649'],
  ['d1649', '優奈', '記録のどこにも', 'd1650'],
  ['d1650', '優奈', 'ないの。', 'd392'],
];
const ELSE = [
  ['d1651', '優奈', 'あの時、園田さんに', 'd1652'],
  ['d1652', '優奈', '聞きたいって', 'd1653'],
  ['d1653', '優奈', '言ってくれた。', 'd1654'],
  ['d1654', '優奈', '人の声が、', 'd1655'],
  ['d1655', '優奈', '祖母の気持ちを', 'd1656'],
  ['d1656', '優奈', '届けてくれた。', 'd1657'],
  ['d1657', '優奈', '私の声は、', 'd1658'],
  ['d1658', '優奈', 'まだ届いて', 'd1659'],
  ['d1659', '優奈', 'いないの。', 'd392'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1212（優奈「じゃ、ない。」、jump で d392 へ）
const anchor = g.scenes.find(x => x.id === 'd1212');
if (!anchor || anchor.jump !== 'd392' || anchor.name !== '優奈' ||
    anchor.text !== 'じゃ、ない。') {
  throw new Error(`d1212 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 d392（優奈「わたしの言葉は、」）
const merge = g.scenes.find(x => x.id === 'd392');
if (!merge || merge.name !== '優奈' || merge.text !== 'わたしの言葉は、' ||
    merge.jump !== 'd870') {
  throw new Error(`d392 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の ledger 回収 d1512
const cb = g.scenes.find(x => x.id === 'd1512');
if (!cb || !cb.branch || cb.branch.flag !== 'ledger' || cb.branch.min !== 1 ||
    cb.branch.then !== 'd1513' || cb.branch.else !== 'd1519') {
  throw new Error(`d1512 branch mismatch: ${JSON.stringify(cb)}`);
}
// ledger の型前提を検証（d122 は両選択とも ledger を明示代入、
// ledger の設定箇所は d122 のみ）
const d122 = g.scenes.find(x => x.id === 'd122');
if (!d122 || d122.choice[0].set.ledger !== 1 || d122.choice[1].set.ledger !== 0) {
  throw new Error(`d122 set mismatch: ${JSON.stringify(d122 && d122.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ledger' in c.set && n.id !== 'd122') throw new Error(`unexpected ledger setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1641')) throw new Error('id collision: d1641');

g.scenes.find(x => x.id === 'd1212').jump = 'd1641';
g.scenes.push({ id: 'd1641', branch: { flag: 'ledger', min: 1, then: 'd1642', else: 'd1651' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1212 -> d1641(branch ledger>=1) -> d1642..d1650 / d1651..d1659 -> d392 (19 new nodes)');
