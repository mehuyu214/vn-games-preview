// W2 質的改善：セレナ編 GOOD ルートに serious のエンディング回収分岐 e1119 を与える
// 診断（2026-12-14 11:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：セレナ serious/truth/confess のうち、エンディング場面と
// 接続できるものから」に対応。本ランは serious を実装する。
// セレナ編 serious（e146「宣言する『本気です』（love:3, serious:1）／
// 笑って流す『演技ですよ』（serious:0）」。serious=1 ではアランの前で
// 「……本気です。文句ありますか、アランさん」と宣言しベルタが「判定、
// 演技を完全に超えました」と言い、serious=0 では「はは、演技ですよ、
// 演技」と笑いアランが「つまらん。目が泳いでるぞ、婚約者くん」、
// ベルタが「判定、今のは逃げです。明白な逃げ」と言う）の回収は判定前
// e936（「本物になりました。だから今、聞かせてください／あの笑顔が、
// ずっと胸に残って。だから今、本当のことを」と告白の選択の前置き）と
// NORMAL e1074（「あの言葉は、嘘じゃなかった。なのに最後は、言え
// なかった／あの逃げが、今日まで続いた」）のみで、GOOD エンディング
// では二度と回収されなかった。GOOD ルートでは満了日の応接間で
// セレナが「判定、ですわ。先生は――合格、ですわ」と言い、アランは
// 「妥当だ。おめでとう、婚約者くん。本物だね」（e238-e346）と祝福
// する。serious=1（アランの前で本気ですと言えた型）は「あの顔を
// 忘れていない。本物になった」、serious=0（演技ですよと笑って目が
// 泳いだ型）は「もう逃げてない。本物になった」として、どちらも
// NORMAL 回収の「言えなかった／逃げが続いた」を反転する形で
// アランの「本物だね」へ直接接続できる。
// 対応：アランの「本物だね。」e346 の直後・ベルタの「判定、私と
// 同意見。」e239 の直前に serious 回収を挿入する。serious>=1 なら
// アランが「あの日、本気ですと言った顔、忘れてないよ。本物に
// なったね。」、else なら「あの日、目が泳いでたけど、もう逃げて
// ない。本物になったね。」と回収して e239 へ合流する。判定前の
// serious 回収 e936（告白の選択の直前）・NORMAL の serious 回収
// e1074（バス停、去り際の総括）とは場面・時制・話者を分けた
// （こちらは GOOD の満了日の応接間、アラン本人の祝福の場面）。
// 両分岐とも GOOD ルートで到達可能（serious の設定箇所は e146 のみ。
// love は e50/e115/e146/e173/e204/e226 の段階代入で、serious=0 でも
// 後段の e173/e204/e226 で love>=4 に到達できる。end ノードで止める
// フラグ付き状態探索で e346 への serious=0/1 両到達と全到達状態が
// GOOD（e236 通過済み・love>=4）であることを検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_serena_good_serious_callback_e1119.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1120', 'アラン', 'あの日、', 'e1121'],
  ['e1121', 'アラン', '本気ですと', 'e1122'],
  ['e1122', 'アラン', '言った顔、', 'e1123'],
  ['e1123', 'アラン', '忘れてないよ。', 'e1124'],
  ['e1124', 'アラン', '本物になったね。', 'e239'],
];
const ELSE = [
  ['e1125', 'アラン', 'あの日、目が', 'e1126'],
  ['e1126', 'アラン', '泳いでたけど、', 'e1127'],
  ['e1127', 'アラン', 'もう逃げてない。', 'e1128'],
  ['e1128', 'アラン', '本物になったね。', 'e239'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e346（アラン「本物だね。」、jump で e239 へ）
const anchor = g.scenes.find(x => x.id === 'e346');
if (!anchor || anchor.jump !== 'e239' || anchor.name !== 'アラン' ||
    anchor.text !== '本物だね。') {
  throw new Error(`e346 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 e540（アラン「婚約者くん。」→ e346）
const pred = g.scenes.find(x => x.id === 'e540');
if (!pred || pred.jump !== 'e346' || pred.name !== 'アラン' || pred.text !== '婚約者くん。') {
  throw new Error(`e540 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 e239（ベルタ「判定、私と同意見。」、jump で e500 へ）
const merge = g.scenes.find(x => x.id === 'e239');
if (!merge || merge.jump !== 'e500' || merge.name !== 'ベルタ' ||
    merge.text !== '判定、私と同意見。') {
  throw new Error(`e239 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の serious 回収 e936 と NORMAL の serious 回収 e1074（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'e936');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'serious' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'e937' || preCb.branch.else !== 'e944') {
  throw new Error(`e936 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'e1074');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'serious' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'e1075' || normalCb.branch.else !== 'e1082') {
  throw new Error(`e1074 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// serious=0 の型前提：アラン「目が泳いでるぞ」（e154→e603→e429）
const eye1 = g.scenes.find(x => x.id === 'e154');
const eye2 = g.scenes.find(x => x.id === 'e603');
if (!eye1 || eye1.name !== 'アラン' || eye1.text !== 'つまらん。目が' || eye1.jump !== 'e603' ||
    !eye2 || eye2.name !== 'アラン' || eye2.text !== '泳いでるぞ、' || eye2.jump !== 'e429') {
  throw new Error(`eye premise mismatch: ${JSON.stringify(eye1)} ${JSON.stringify(eye2)}`);
}
// serious の型前提を検証（e146 は両選択とも serious を明示代入、設定箇所は e146 のみ）
const e146 = g.scenes.find(x => x.id === 'e146');
if (!e146 || e146.choice[0].set.serious !== 1 || e146.choice[0].set.love !== 3 ||
    e146.choice[1].set.serious !== 0) {
  throw new Error(`e146 set mismatch: ${JSON.stringify(e146 && e146.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'serious' in c.set && n.id !== 'e146') throw new Error(`unexpected serious setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e346 に serious=0/1 の
// 両状態で到達でき、全到達状態が GOOD（e236 通過済み・love>=4）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false]];
const seriousAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'e236';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e346') {
    anchorStates++;
    seriousAtAnchor.add(f.serious || 0);
    if (!isGood) {
      throw new Error(`e346 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    if ((f.love || 0) < 4) {
      throw new Error(`e346 reached without GOOD love: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !seriousAtAnchor.has(0) || !seriousAtAnchor.has(1)) {
  throw new Error(`serious reachability at e346: states=${anchorStates} values=${[...seriousAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1119')) throw new Error('id collision: e1119');

g.scenes.find(x => x.id === 'e346').jump = 'e1119';
g.scenes.push({ id: 'e1119', branch: { flag: 'serious', min: 1, then: 'e1120', else: 'e1125' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e346 -> e1119(branch serious>=1) -> e1120..e1124 / e1125..e1128 -> e239 (10 new nodes)');
