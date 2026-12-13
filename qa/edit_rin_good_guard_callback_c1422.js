// W2 質的改善：凛編 GOOD ルートに guard の回収分岐 c1422 を与える
// 診断（2026-12-13 21:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：凛 guard/close/open、桜 doubt/press/saw/todo、美咲 ask/seek、
// 優奈 handed/together/ledger/invite、セレナ honest/accept/serious/
// truth/confess/promise のうち、エンディング場面と接続できるものから」
// に対応。本ランは凛 guard を実装する。凛編 guard（c91「廊下で真壁を
// 追い、探りをかわす（guard:1）／研究室に残り、凛の作業を支える
// （guard:0）」）の回収は判定前 c1261（「守る側に回った／コーヒーの湯気、
// 作業支えてた。だから今も隣にいてほしいの」と判定の選択へつなぐ）と
// NORMAL c1354（「守られたのに／支えられたのに、全部は話せなかった」）
// のみで、GOOD エンディングでは二度と回収されない。GOOD 終盤、数週間後
// の深夜の研究室で凛は後輩の照合表を一人で引き受け、悠太は「分担です、
// 二人の」と半分を引き取り、凛は「終わったら、二人で最終電車に乗るの」
// （c1229-c1230）と応える。guard=1（廊下で真壁の探りをかわし守る側に
// 回った型）は「今は二人で守れる」、guard=0（研究室に残り作業を支えた
// 型）は「あの支えが今も続いてる」として、どちらも直後の地の文「照合表
// は半分ずつに分かれ、二つのペンの音が静かに重なった。一人で抱える夜
// は、もう終わっていた。」（c1232）へ直接接続できる。対応：悠太の
// 「はい、一緒に。」c1231 の直後・地の文 c1232 の直前に guard 回収を
// 挿入する。guard>=1 なら「あの日、廊下で真壁先生を追ってくれた。探り
// を、かわしてくれた。守る側に、回ってくれた。今は二人で、守れるの。」、
// else なら「あの日、研究室に残ってくれた。作業を、支えてくれた。あの
// 支えが、今も、続いてるの。」と凛自身の言葉で回収して c1232 へ合流
// する。判定前の guard 回収 c1261・NORMAL の guard 回収 c1354 とは場面・
// 時制を分けた（こちらは GOOD の数週間後、照合表を分担する場面、二人で
// 守れる／支えが続いてるという前向きな回収）。両分岐とも GOOD ルートで
// 到達可能（guard の設定箇所は c91 のみ、stand/join と独立。フラグ付き
// 状態探索で c1231 への guard=0/1 両到達と stand=1・join=1 を検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_good_guard_callback_c1422.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1423', '凛', 'あの日、廊下で', 'c1424'],
  ['c1424', '凛', '真壁先生を', 'c1425'],
  ['c1425', '凛', '追ってくれた。', 'c1426'],
  ['c1426', '凛', '探りを、', 'c1427'],
  ['c1427', '凛', 'かわしてくれた。', 'c1428'],
  ['c1428', '凛', '守る側に、', 'c1429'],
  ['c1429', '凛', '回ってくれた。', 'c1430'],
  ['c1430', '凛', '今は二人で、', 'c1431'],
  ['c1431', '凛', '守れるの。', 'c1232'],
];
const ELSE = [
  ['c1432', '凛', 'あの日、', 'c1433'],
  ['c1433', '凛', '研究室に', 'c1434'],
  ['c1434', '凛', '残ってくれた。', 'c1435'],
  ['c1435', '凛', '作業を、', 'c1436'],
  ['c1436', '凛', '支えてくれた。', 'c1437'],
  ['c1437', '凛', 'あの支えが、', 'c1438'],
  ['c1438', '凛', '今も、', 'c1439'],
  ['c1439', '凛', '続いてるの。', 'c1232'],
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
// 挿入点 c1231（悠太「はい、一緒に。」、jump で c1232 へ）
const anchor = g.scenes.find(x => x.id === 'c1231');
if (!anchor || anchor.jump !== 'c1232' || anchor.name !== '悠太' ||
    anchor.text !== 'はい、一緒に。') {
  throw new Error(`c1231 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 c1230（凛「最終電車に乗るの。」→ c1231）
const pred = g.scenes.find(x => x.id === 'c1230');
if (!pred || pred.jump !== 'c1231' || pred.name !== '凛' || pred.text !== '最終電車に乗るの。') {
  throw new Error(`c1230 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 c1232（地の文「照合表は半分ずつに分かれ…一人で抱える夜は、もう終わっていた。」）
const merge = g.scenes.find(x => x.id === 'c1232');
if (!merge || merge.name !== '' || !merge.text.includes('一人で抱える夜は、もう終わっていた')) {
  throw new Error(`c1232 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の guard 回収 c1261 と NORMAL の guard 回収 c1354（場面を分ける前提）
const guardCb = g.scenes.find(x => x.id === 'c1261');
if (!guardCb || !guardCb.branch || guardCb.branch.flag !== 'guard' || guardCb.branch.min !== 1 ||
    guardCb.branch.then !== 'c1262' || guardCb.branch.else !== 'c1269') {
  throw new Error(`c1261 branch mismatch: ${JSON.stringify(guardCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'c1354');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'guard' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'c1355' || normalCb.branch.else !== 'c1363') {
  throw new Error(`c1354 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// guard の型前提を検証（c91 は両選択とも guard を明示代入、guard の設定箇所は c91 のみ）
const c91 = g.scenes.find(x => x.id === 'c91');
if (!c91 || c91.choice[0].set.guard !== 1 || c91.choice[1].set.guard !== 0) {
  throw new Error(`c91 set mismatch: ${JSON.stringify(c91 && c91.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'guard' in c.set && n.id !== 'c91') throw new Error(`unexpected guard setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 c1231 に guard=0/1 の両状態で到達でき、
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
const guardAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1231') {
    anchorStates++;
    guardAtAnchor.add(f.guard || 0);
    if ((f.stand || 0) !== 1 || (f.join || 0) !== 1) {
      throw new Error(`c1231 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !guardAtAnchor.has(0) || !guardAtAnchor.has(1)) {
  throw new Error(`guard reachability at c1231: states=${anchorStates} values=${[...guardAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1422')) throw new Error('id collision: c1422');

g.scenes.find(x => x.id === 'c1231').jump = 'c1422';
g.scenes.push({ id: 'c1422', branch: { flag: 'guard', min: 1, then: 'c1423', else: 'c1432' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1231 -> c1422(branch guard>=1) -> c1423..c1431 / c1432..c1439 -> c1232 (18 new nodes)');
