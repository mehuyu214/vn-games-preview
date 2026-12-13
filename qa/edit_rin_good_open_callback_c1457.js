// W2 質的改善：凛編 GOOD ルートに open の回収分岐 c1457 を与える
// 診断（2026-12-13 23:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：凛 open、桜 doubt/press/saw/todo、美咲 ask/seek、優奈
// handed/together/ledger/invite、セレナ honest/accept/serious/truth/
// confess/promise のうち、エンディング場面と接続できるものから」に
// 対応。本ランは凛 open を実装する。凛編 open（c160「真壁に、こちら
// から先に開示する（open:1）／開示せず、発表の場で正面から出す
// （open:0）」）の回収は判定前 c1291（発表への覚悟として回収）と
// NORMAL c1383（「研究の真実は開示できたのに自分の気持ちは開示でき
// ないまま」）のみで、GOOD エンディングでは二度と回収されない。
// GOOD 終盤、一年後の研究室で凛は時計の場面を経て「もう数えなくて
// いいか、私たちには。」（c431-c708）と告げ、悠太は「帰る場所、
// 同じですもんね。俺たちの家に、二人で帰るんですから。」（c264-c670）
// と応える。open=1（真壁へ先に開示し逃げなかった型）は「今はあなた
// にも全部言える」、open=0（発表の場で正面から出し真実を隠さなかった
// 型）は「今も隠さない」として、どちらもこの「数えなくていい／同じ
// 帰る場所」の場面へ直接接続できる。対応：凛の「私たちには。」c708
// の直後・悠太の「帰る場所、」c264 の直前に open 回収を挿入する。
// open>=1 なら「真壁先生には、先に開示した。逃げなかった。今は、
// あなたにも全部言えるの。」、else なら「発表の場で、正面から出した。
// 真実は、隠さなかった。今も、隠さないの。」と凛自身の言葉で回収して
// c264 へ合流する。判定前の open 回収 c1291・NORMAL の open 回収
// c1383 とは場面・時制を分けた（こちらは GOOD の一年後、時計を数え
// なくなった場面、全部言える／隠さないという前向きな回収）。これで
// 凛編の副次フラグ（record/guard/close/open）は全て GOOD エンディング
// 回収を持つ。両分岐とも GOOD ルートで到達可能（open の設定箇所は
// c160 のみ、stand/join と独立。フラグ付き状態探索で c708 への
// open=0/1 両到達と stand=1・join=1 を検証）。判定条件・既存セーブ
// 互換は不変。台詞ノードは9字以内（検証付き）。全員成人・合意ありは
// 維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_good_open_callback_c1457.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1458', '凛', '真壁先生には、', 'c1459'],
  ['c1459', '凛', '先に開示した。', 'c1460'],
  ['c1460', '凛', '逃げなかった。', 'c1461'],
  ['c1461', '凛', '今は、あなたにも', 'c1462'],
  ['c1462', '凛', '全部言えるの。', 'c264'],
];
const ELSE = [
  ['c1463', '凛', '発表の場で、', 'c1464'],
  ['c1464', '凛', '正面から出した。', 'c1465'],
  ['c1465', '凛', '真実は、', 'c1466'],
  ['c1466', '凛', '隠さなかった。', 'c1467'],
  ['c1467', '凛', '今も、隠さないの。', 'c264'],
];

// 判定ゲート c228-c229（stand>=1 かつ join>=1 で GOOD c230、他は NORMAL c270）
const gateExpect = {
  c228: { flag: 'stand', min: 1, then: 'c229', else: 'c270' },
  c229: { flag: 'join', min: 1, then: 'c230', else: 'c270' },
};
for (const [id, exp] of Object.entries(gateExpect)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== exp.flag || n.branch.min !== exp.min ||
      n.branch.then !== exp.then || n.branch.else !== exp.else) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 c708（凛「私たちには。」、jump で c264 へ）
const anchor = g.scenes.find(x => x.id === 'c708');
if (!anchor || anchor.jump !== 'c264' || anchor.name !== '凛' ||
    anchor.text !== '私たちには。') {
  throw new Error(`c708 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 c1031（凛「いいか、」→ c708）と、その前 c431（凛「もう数えなくて」→ c1031）
const pred = g.scenes.find(x => x.id === 'c1031');
if (!pred || pred.jump !== 'c708' || pred.name !== '凛' || pred.text !== 'いいか、') {
  throw new Error(`c1031 mismatch: ${JSON.stringify(pred)}`);
}
const pred2 = g.scenes.find(x => x.id === 'c431');
if (!pred2 || pred2.jump !== 'c1031' || pred2.name !== '凛' || pred2.text !== 'もう数えなくて') {
  throw new Error(`c431 mismatch: ${JSON.stringify(pred2)}`);
}
// 合流点 c264（悠太「帰る場所、」→ c880）
const merge = g.scenes.find(x => x.id === 'c264');
if (!merge || merge.jump !== 'c880' || merge.name !== '悠太' || merge.text !== '帰る場所、') {
  throw new Error(`c264 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の open 回収 c1291 と NORMAL の open 回収 c1383（場面を分ける前提）
const openCb = g.scenes.find(x => x.id === 'c1291');
if (!openCb || !openCb.branch || openCb.branch.flag !== 'open' || openCb.branch.min !== 1 ||
    openCb.branch.then !== 'c1292' || openCb.branch.else !== 'c1299') {
  throw new Error(`c1291 branch mismatch: ${JSON.stringify(openCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'c1383');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'open' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'c1384' || normalCb.branch.else !== 'c1390') {
  throw new Error(`c1383 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// open の型前提を検証（c160 は両選択とも open を明示代入、open の設定箇所は c160 のみ）
const c160 = g.scenes.find(x => x.id === 'c160');
if (!c160 || c160.choice[0].set.open !== 1 || c160.choice[1].set.open !== 0) {
  throw new Error(`c160 set mismatch: ${JSON.stringify(c160 && c160.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'open' in c.set && n.id !== 'c160') throw new Error(`unexpected open setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 c708 に open=0/1 の両状態で到達でき、
// 全到達状態が GOOD（stand=1 かつ join=1）であること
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
const openAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c708') {
    anchorStates++;
    openAtAnchor.add(f.open || 0);
    if ((f.stand || 0) !== 1 || (f.join || 0) !== 1) {
      throw new Error(`c708 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !openAtAnchor.has(0) || !openAtAnchor.has(1)) {
  throw new Error(`open reachability at c708: states=${anchorStates} values=${[...openAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1457')) throw new Error('id collision: c1457');

g.scenes.find(x => x.id === 'c708').jump = 'c1457';
g.scenes.push({ id: 'c1457', branch: { flag: 'open', min: 1, then: 'c1458', else: 'c1463' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c708 -> c1457(branch open>=1) -> c1458..c1462 / c1463..c1467 -> c264 (11 new nodes)');
