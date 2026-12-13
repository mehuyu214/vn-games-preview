// W2 質的改善：優奈編 GOOD ルートに together の回収分岐 d1678 を与える
// 診断（2026-12-14 00:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/saw/todo、美咲 ask/seek、優奈 handed/together/
// ledger/invite、セレナ honest/accept/serious/truth/confess/promise の
// うち、エンディング場面と接続できるものから」に対応。本ランは優奈
// together を実装する。優奈編 together（d60「一緒に届けましょうと言う
// （courage:2, together:1）／優奈さんの判断に任せますと言う
// （together:0）」）の回収は判定前 d1542（「一人で抱えなくていいんだ
// って思えた／任されたから自分で決められた。だから明日も隣にいて
// ください」）と NORMAL d1615 のみで、GOOD エンディングでは二度と
// 回収されない。GOOD 終盤、数週間後の閉館後の書庫で優奈は破れた絵本
// を一人で直し、悠太は「頼ってほしいな」（d1483）と告げ、優奈は
// 「隣にいてください」（d1486-d1487）と頼み、「この絵本、直ったら
// 一緒に読みたい」（d1494-d1495）と応える。together=1（一緒に届け
// ようと言われた型）は「今は隣にいてって言える」、together=0（判断に
// 任せると言われ自分で決められた型）は「今は頼れる」として、どちら
// も直後の地の文「言えない言葉を一人で直す夜は、もう終わっていた」
// （d1497）へ直接接続できる。対応：悠太の「うん、二人で。」d1496 の
// 直後・地の文 d1497 の直前に together 回収を挿入する。together>=1
// なら「あの日、一緒に届けようって言ってくれた。今は、隣にいてって
// 言えるの。」、else なら「あの日、判断は任せるって言ってくれた。
// 自分で決められた。今は、頼れるの。」と優奈自身の言葉で回収して
// d1497 へ合流する。判定前の together 回収 d1542・NORMAL の together
// 回収 d1615 とは場面・時制を分けた（こちらは GOOD の数週間後、絵本
// を二人で直す場面、言える／頼れるという前向きな回収）。両分岐とも
// GOOD ルートで到達可能（together の設定箇所は d60 のみ、courage は
// d203 の代入で 3 に到達し together と独立。フラグ付き状態探索で
// d1496 への together=0/1 両到達と courage>=3 を検証）。判定条件・
// 既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。全員成人・
// 合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_good_together_callback_d1678.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1679', '優奈', 'あの日、一緒に', 'd1680'],
  ['d1680', '優奈', '届けようって', 'd1681'],
  ['d1681', '優奈', '言ってくれた。', 'd1682'],
  ['d1682', '優奈', '今は、隣にいてって', 'd1683'],
  ['d1683', '優奈', '言えるの。', 'd1497'],
];
const ELSE = [
  ['d1684', '優奈', 'あの日、判断は', 'd1685'],
  ['d1685', '優奈', '任せるって', 'd1686'],
  ['d1686', '優奈', '言ってくれた。', 'd1687'],
  ['d1687', '優奈', '自分で決められた。', 'd1688'],
  ['d1688', '優奈', '今は、頼れるの。', 'd1497'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1496（悠太「うん、二人で。」、jump で d1497 へ）
const anchor = g.scenes.find(x => x.id === 'd1496');
if (!anchor || anchor.jump !== 'd1497' || anchor.name !== '悠太' ||
    anchor.text !== 'うん、二人で。') {
  throw new Error(`d1496 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 d1495（優奈「一緒に読みたい。」→ d1496）と d1494（「この絵本、直ったら」→ d1495）
const pred = g.scenes.find(x => x.id === 'd1495');
if (!pred || pred.jump !== 'd1496' || pred.name !== '優奈' || pred.text !== '一緒に読みたい。') {
  throw new Error(`d1495 mismatch: ${JSON.stringify(pred)}`);
}
const pred2 = g.scenes.find(x => x.id === 'd1494');
if (!pred2 || pred2.jump !== 'd1495' || pred2.name !== '優奈' || pred2.text !== 'この絵本、直ったら') {
  throw new Error(`d1494 mismatch: ${JSON.stringify(pred2)}`);
}
// 合流点 d1497（地の文「破れた頁は…」→ d264）
const merge = g.scenes.find(x => x.id === 'd1497');
if (!merge || merge.jump !== 'd264' || !merge.text.startsWith('破れた頁は')) {
  throw new Error(`d1497 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の together 回収 d1542 と NORMAL の together 回収 d1615（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'd1542');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'together' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'd1543' || preCb.branch.else !== 'd1550') {
  throw new Error(`d1542 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'd1615');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'together' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'd1616' || normalCb.branch.else !== 'd1622') {
  throw new Error(`d1615 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// together の型前提を検証（d60 は両選択とも together を明示代入、設定箇所は d60 のみ）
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
// フラグ付き状態探索：挿入点 d1496 に together=0/1 の両状態で到達でき、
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
const togetherAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1496') {
    anchorStates++;
    togetherAtAnchor.add(f.together || 0);
    if ((f.courage || 0) < 3) {
      throw new Error(`d1496 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !togetherAtAnchor.has(0) || !togetherAtAnchor.has(1)) {
  throw new Error(`together reachability at d1496: states=${anchorStates} values=${[...togetherAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1678')) throw new Error('id collision: d1678');

g.scenes.find(x => x.id === 'd1496').jump = 'd1678';
g.scenes.push({ id: 'd1678', branch: { flag: 'together', min: 1, then: 'd1679', else: 'd1684' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1496 -> d1678(branch together>=1) -> d1679..d1683 / d1684..d1688 -> d1497 (11 new nodes)');
