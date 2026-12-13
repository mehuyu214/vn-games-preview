// W2 質的改善：凛編 GOOD ルートに close の回収分岐 c1440 を与える
// 診断（2026-12-13 22:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：凛 close/open、桜 doubt/press/saw/todo、美咲 ask/seek、優奈
// handed/together/ledger/invite、セレナ honest/accept/serious/truth/
// confess/promise のうち、エンディング場面と接続できるものから」に
// 対応。本ランは凛 close を実装する。凛編 close（c126「肩を貸して、
// 仮眠させる（close:1）／熱いコーヒーを淹れて起こす（close:0）」）の
// 回収は判定前 c1276（「人に頼れたのは初めてだった／起きていられた。
// だから今夜、話したいの」と判定の選択へつなぐ）と NORMAL c1370
// （「人に頼れたのに言葉は残せなかった／支えられたのに言葉は残せな
// かった」）のみで、GOOD エンディングでは二度と回収されない。GOOD
// 終盤、数週間後の深夜の研究室で凛は「頼るのは、甘えよ」（c1220）と
// 言い、悠太は「甘えじゃないです。分担です、二人の。」（c1221-c1222）
// と応え、凛は「じゃあ、右半分」（c1226）と照合表を分担する。close=1
// （肩を貸され三十分眠れ、人に頼れたのは初めてだった型）は「今も、
// 頼っていいのね」、close=0（熱いコーヒーで起きていられ、支えられて
// いた型）は「今は、分担できるの」として、どちらもこの「頼る／分担」
// の場面と直後の「……悠太は、本当にしつこい」（c1223-c1224）へ直接
// 接続できる。対応：悠太の「分担です、二人の。」c1222 の直後・凛の
// 「……悠太は、」c1223 の直前に close 回収を挿入する。close>=1 なら
// 「あの夜、肩を貸してくれた。三十分、眠れたの。人に頼れたのは、
// 初めてだった。今も、頼っていいのね。」、else なら「あの夜、熱い
// コーヒーを淹れてくれた。起きていられた。支えられていたの。今は、
// 分担できるの。」と凛自身の言葉で回収して c1223 へ合流する。判定前
// の close 回収 c1276・NORMAL の close 回収 c1370 とは場面・時制を
// 分けた（こちらは GOOD の数週間後、照合表を分担する場面、頼っていい
// ／分担できるという前向きな回収）。両分岐とも GOOD ルートで到達可能
// （close の設定箇所は c126 のみ、stand/join と独立。フラグ付き状態
// 探索で c1222 への close=0/1 両到達と stand=1・join=1 を検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_good_close_callback_c1440.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1441', '凛', 'あの夜、肩を', 'c1442'],
  ['c1442', '凛', '貸してくれた。', 'c1443'],
  ['c1443', '凛', '三十分、', 'c1444'],
  ['c1444', '凛', '眠れたの。', 'c1445'],
  ['c1445', '凛', '人に頼れたのは', 'c1446'],
  ['c1446', '凛', '初めてだった。', 'c1447'],
  ['c1447', '凛', '今も、頼って', 'c1448'],
  ['c1448', '凛', 'いいのね。', 'c1223'],
];
const ELSE = [
  ['c1449', '凛', 'あの夜、熱い', 'c1450'],
  ['c1450', '凛', 'コーヒーを', 'c1451'],
  ['c1451', '凛', '淹れてくれた。', 'c1452'],
  ['c1452', '凛', '起きていられた。', 'c1453'],
  ['c1453', '凛', '支えられて', 'c1454'],
  ['c1454', '凛', 'いたの。', 'c1455'],
  ['c1455', '凛', '今は、分担', 'c1456'],
  ['c1456', '凛', 'できるの。', 'c1223'],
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
// 挿入点 c1222（悠太「分担です、二人の。」、jump で c1223 へ）
const anchor = g.scenes.find(x => x.id === 'c1222');
if (!anchor || anchor.jump !== 'c1223' || anchor.name !== '悠太' ||
    anchor.text !== '分担です、二人の。') {
  throw new Error(`c1222 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 c1221（悠太「甘えじゃないです。」→ c1222）と、その前 c1220（凛「頼るのは、甘えよ。」→ c1221）
const pred = g.scenes.find(x => x.id === 'c1221');
if (!pred || pred.jump !== 'c1222' || pred.name !== '悠太' || pred.text !== '甘えじゃないです。') {
  throw new Error(`c1221 mismatch: ${JSON.stringify(pred)}`);
}
const pred2 = g.scenes.find(x => x.id === 'c1220');
if (!pred2 || pred2.jump !== 'c1221' || pred2.name !== '凛' || pred2.text !== '頼るのは、甘えよ。') {
  throw new Error(`c1220 mismatch: ${JSON.stringify(pred2)}`);
}
// 合流点 c1223（凛「……悠太は、」→ c1224）
const merge = g.scenes.find(x => x.id === 'c1223');
if (!merge || merge.jump !== 'c1224' || merge.name !== '凛' || merge.text !== '……悠太は、') {
  throw new Error(`c1223 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の close 回収 c1276 と NORMAL の close 回収 c1370（場面を分ける前提）
const closeCb = g.scenes.find(x => x.id === 'c1276');
if (!closeCb || !closeCb.branch || closeCb.branch.flag !== 'close' || closeCb.branch.min !== 1 ||
    closeCb.branch.then !== 'c1277' || closeCb.branch.else !== 'c1284') {
  throw new Error(`c1276 branch mismatch: ${JSON.stringify(closeCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'c1370');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'close' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'c1371' || normalCb.branch.else !== 'c1377') {
  throw new Error(`c1370 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// close の型前提を検証（c126 は両選択とも close を明示代入、close の設定箇所は c126 のみ）
const c126 = g.scenes.find(x => x.id === 'c126');
if (!c126 || c126.choice[0].set.close !== 1 || c126.choice[1].set.close !== 0) {
  throw new Error(`c126 set mismatch: ${JSON.stringify(c126 && c126.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'close' in c.set && n.id !== 'c126') throw new Error(`unexpected close setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 c1222 に close=0/1 の両状態で到達でき、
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
const closeAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1222') {
    anchorStates++;
    closeAtAnchor.add(f.close || 0);
    if ((f.stand || 0) !== 1 || (f.join || 0) !== 1) {
      throw new Error(`c1222 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !closeAtAnchor.has(0) || !closeAtAnchor.has(1)) {
  throw new Error(`close reachability at c1222: states=${anchorStates} values=${[...closeAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1440')) throw new Error('id collision: c1440');

g.scenes.find(x => x.id === 'c1222').jump = 'c1440';
g.scenes.push({ id: 'c1440', branch: { flag: 'close', min: 1, then: 'c1441', else: 'c1449' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1222 -> c1440(branch close>=1) -> c1441..c1448 / c1449..c1456 -> c1223 (17 new nodes)');
