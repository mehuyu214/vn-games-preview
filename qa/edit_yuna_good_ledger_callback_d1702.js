// W2 質的改善：優奈編 GOOD ルートに ledger の回収分岐 d1702 を与える
// 診断（2026-12-14 02:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/saw/todo、美咲 ask/seek、優奈 ledger/invite、
// セレナ honest/accept/serious/truth/confess/promise のうち、
// エンディング場面と接続できるものから」に対応。本ランは優奈 ledger
// を実装する。優奈編 ledger（d122「『あの本の記録を調べたい』と言う
// （ledger:1）／『園田さんに直接聞きたい』と言う（ledger:0）」。
// 祖母の未返却の詩集の真実を、台帳の記録から辿るか、園田さんの声
// から聞くかの選択）の回収は判定前 d1512（「記録が、祖母の気持ちを
// 教えてくれたの／人の声が、祖母の気持ちを届けてくれたの」と判定の
// 選択へつなぐ）と NORMAL d1641（「私の気持ちは、記録のどこにも
// ないの／私の声は、まだ届いていないの」）のみで、GOOD エンディング
// では二度と回収されない。GOOD ルートでは優奈は「祖母の言葉じゃ
// なく、わたしの言葉で」（d441-d877）と告白し、「……言えました。
// やっと、言えました」（d460-d878）と自分の言葉を届け切る。
// ledger=1（記録が祖母の気持ちを教えてくれた型）は「私の気持ちは、
// 今、言葉にできたの」、ledger=0（人の声が祖母の気持ちを届けて
// くれた型）は「私の声は、今、届いたの」として、どちらも NORMAL
// 回収の「ない／届いていない」を反転する形で告白の成就へ直接接続
// できる。対応：優奈の「やっと、言えました」d878 の直後・悠太の
// 「……はい。喜んで。」d243 の直前に ledger 回収を挿入する。
// ledger>=1 なら「あの時、台帳を調べたいって言ってくれた。記録が、
// 祖母の気持ちを教えてくれたの。私の気持ちは、今、言葉にできた
// の。」、else なら「あの時、園田さんに聞きたいって言ってくれた。
// 人の声が、祖母の気持ちを届けてくれたの。私の声は、今、届いた
// の。」と優奈自身の言葉で回収して d243 へ合流する。判定前の
// ledger 回収 d1512・NORMAL の ledger 回収 d1641 とは場面・時制を
// 分けた（こちらは GOOD の告白直後、言えた直後の場面、言葉にできた
// ／届いたという前向きな回収）。両分岐とも GOOD ルートで到達可能
// （ledger の設定箇所は d122 のみ、courage は d60/d158/d203 の代入で
// 3 に到達し ledger と独立。フラグ付き状態探索で d878 への
// ledger=0/1 両到達と courage>=3 を検証）。判定条件・既存セーブ
// 互換は不変。台詞ノードは9字以内（検証付き）。全員成人・合意あり
// は維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_good_ledger_callback_d1702.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1703', '優奈', 'あの時、台帳を', 'd1704'],
  ['d1704', '優奈', '調べたいって', 'd1705'],
  ['d1705', '優奈', '言ってくれた。', 'd1706'],
  ['d1706', '優奈', '記録が、祖母の', 'd1707'],
  ['d1707', '優奈', '気持ちを', 'd1708'],
  ['d1708', '優奈', '教えてくれたの。', 'd1709'],
  ['d1709', '優奈', '私の気持ちは、', 'd1710'],
  ['d1710', '優奈', '今、言葉に', 'd1711'],
  ['d1711', '優奈', 'できたの。', 'd243'],
];
const ELSE = [
  ['d1712', '優奈', 'あの時、園田さんに', 'd1713'],
  ['d1713', '優奈', '聞きたいって', 'd1714'],
  ['d1714', '優奈', '言ってくれた。', 'd1715'],
  ['d1715', '優奈', '人の声が、祖母の', 'd1716'],
  ['d1716', '優奈', '気持ちを', 'd1717'],
  ['d1717', '優奈', '届けてくれたの。', 'd1718'],
  ['d1718', '優奈', '私の声は、', 'd1719'],
  ['d1719', '優奈', '今、届いたの。', 'd243'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d878（優奈「やっと、言えました」、jump で d243 へ）
const anchor = g.scenes.find(x => x.id === 'd878');
if (!anchor || anchor.jump !== 'd243' || anchor.name !== '優奈' ||
    anchor.text !== 'やっと、言えました') {
  throw new Error(`d878 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 d460（優奈「……言えました。」→ d878）
const pred = g.scenes.find(x => x.id === 'd460');
if (!pred || pred.jump !== 'd878' || pred.name !== '優奈' || pred.text !== '……言えました。') {
  throw new Error(`d460 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 d243（悠太「……はい。喜んで。」→ d733）
const merge = g.scenes.find(x => x.id === 'd243');
if (!merge || merge.jump !== 'd733' || merge.name !== '悠太' || merge.text !== '……はい。喜んで。') {
  throw new Error(`d243 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の ledger 回収 d1512 と NORMAL の ledger 回収 d1641（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'd1512');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'ledger' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'd1513' || preCb.branch.else !== 'd1519') {
  throw new Error(`d1512 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'd1641');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'ledger' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'd1642' || normalCb.branch.else !== 'd1651') {
  throw new Error(`d1641 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// ledger の型前提を検証（d122 は両選択とも ledger を明示代入、設定箇所は d122 のみ）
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
// フラグ付き状態探索：挿入点 d878 に ledger=0/1 の両状態で到達でき、
// 全到達状態が GOOD（courage>=3）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
const ledgerAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd878') {
    anchorStates++;
    ledgerAtAnchor.add(f.ledger || 0);
    if ((f.courage || 0) < 3) {
      throw new Error(`d878 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !ledgerAtAnchor.has(0) || !ledgerAtAnchor.has(1)) {
  throw new Error(`ledger reachability at d878: states=${anchorStates} values=${[...ledgerAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1702')) throw new Error('id collision: d1702');

g.scenes.find(x => x.id === 'd878').jump = 'd1702';
g.scenes.push({ id: 'd1702', branch: { flag: 'ledger', min: 1, then: 'd1703', else: 'd1712' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d878 -> d1702(branch ledger>=1) -> d1703..d1711 / d1712..d1719 -> d243 (18 new nodes)');
