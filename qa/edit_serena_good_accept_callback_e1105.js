// W2 質的改善：セレナ編 GOOD ルートに accept のエンディング回収分岐 e1105 を与える
// 診断（2026-12-14 10:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：セレナ accept/serious/truth/confess のうち、エンディング
// 場面と接続できるものから」に対応。本ランは accept を実装する。
// セレナ編 accept（e115「引き受ける『やりましょう』（love:2,
// accept:1）／断る『教師の立場では無理です』（accept:0）」。accept=1 では
// 「生徒のピンチだから」と即座に引き受け、accept=0 では一度断ってから
// 「一回だけ」と折れる）の回収は判定前 e918（「あの言葉が、わたくしを
// ここまで連れて来たのですわ／それでも、一回だけと、手を差し伸べて
// くださった」と本音の選択の前置き）と NORMAL e1053（「演技の婚約は、
// 最後まで演技のままでしたわ／その一回が、一年になりました。最後の
// 言葉は、ありませんでした」）のみで、GOOD エンディングでは二度と
// 回収されなかった。GOOD ルートの式の準備の場面では、雇われの癖で
// 半歩下がる悠太へセレナは「もう雇われじゃないでしょ。わたしの夫に
// なる人でしょ」「それでこそ、わたしの悠太」（e810-e819）と告げる。
// accept=1（即座に引き受けた型）は「あの日の演技の婚約が本物になった」、
// accept=0（最初は断り一回だけと折れた型）は「その一回が本物になった」
// として、どちらも NORMAL 回収の「演技のまま／最後の言葉なし」を
// 反転する形で「夫になる人」へ直接接続できる。
// 対応：セレナの「わたしの悠太。」e819 の直後・地の文「その日から、
// 俺は彼女の横に並ぶ練習を始めた」e820 の直前に accept 回収を挿入
// する。accept>=1 なら「あの日、やりましょうと言ってくれた。演技の
// 婚約が、本物になった。夫になる人よ。」、else なら「あの日、最初は
// 断られたの。一回だけと、手を差し伸べてくれた。その一回が本物に
// なった。夫になる人よ。」とセレナ自身の言葉で回収して e820 へ合流
// する。判定前の accept 回収 e918（本音の選択の直前）・NORMAL の
// accept 回収 e1053（判定直後の場面）とは場面・時制を分けた
// （こちらは GOOD の式の準備の場面、演技の婚約が本物になったという
// 前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（accept の設定箇所は e115 のみ。
// love は e50/e115/e146/e173/e204/e226 の段階代入で、accept=0 でも
// 後段の e173/e204/e226 で love>=4 に到達できる。end ノードで止める
// フラグ付き状態探索で e819 への accept=0/1 両到達と全到達状態が
// GOOD（e236 通過済み・love>=4）であることを検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_serena_good_accept_callback_e1105.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1106', 'セレナ', 'あの日、', 'e1107'],
  ['e1107', 'セレナ', 'やりましょうと', 'e1108'],
  ['e1108', 'セレナ', '言ってくれた。', 'e1109'],
  ['e1109', 'セレナ', '演技の婚約が、', 'e1110'],
  ['e1110', 'セレナ', '本物になった。', 'e1111'],
  ['e1111', 'セレナ', '夫になる人よ。', 'e820'],
];
const ELSE = [
  ['e1112', 'セレナ', 'あの日、最初は', 'e1113'],
  ['e1113', 'セレナ', '断られたの。', 'e1114'],
  ['e1114', 'セレナ', '一回だけと、', 'e1115'],
  ['e1115', 'セレナ', '手を差し伸べて', 'e1116'],
  ['e1116', 'セレナ', 'くれた。その一回が', 'e1117'],
  ['e1117', 'セレナ', '本物になった。', 'e1118'],
  ['e1118', 'セレナ', '夫になる人よ。', 'e820'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e819（セレナ「わたしの悠太。」、jump で e820 へ）
const anchor = g.scenes.find(x => x.id === 'e819');
if (!anchor || anchor.jump !== 'e820' || anchor.name !== 'セレナ' ||
    anchor.text !== 'わたしの悠太。') {
  throw new Error(`e819 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 e818（セレナ「それでこそ、」→ e819）
const pred = g.scenes.find(x => x.id === 'e818');
if (!pred || pred.jump !== 'e819' || pred.name !== 'セレナ' || pred.text !== 'それでこそ、') {
  throw new Error(`e818 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 e820（地の文、jump で e821 へ）
const merge = g.scenes.find(x => x.id === 'e820');
if (!merge || merge.jump !== 'e821' || merge.name ||
    !merge.text.startsWith('その日から、俺は彼女の横に並ぶ練習を始めた。')) {
  throw new Error(`e820 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の accept 回収 e918 と NORMAL の accept 回収 e1053（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'e918');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'accept' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'e919' || preCb.branch.else !== 'e928') {
  throw new Error(`e918 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'e1053');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'accept' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'e1054' || normalCb.branch.else !== 'e1063') {
  throw new Error(`e1053 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// accept の型前提を検証（e115 は両選択とも accept を明示代入、設定箇所は e115 のみ）
const e115 = g.scenes.find(x => x.id === 'e115');
if (!e115 || e115.choice[0].set.accept !== 1 || e115.choice[0].set.love !== 2 ||
    e115.choice[1].set.accept !== 0) {
  throw new Error(`e115 set mismatch: ${JSON.stringify(e115 && e115.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'accept' in c.set && n.id !== 'e115') throw new Error(`unexpected accept setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e819 に accept=0/1 の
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
const acceptAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'e236';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e819') {
    anchorStates++;
    acceptAtAnchor.add(f.accept || 0);
    if (!isGood) {
      throw new Error(`e819 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    if ((f.love || 0) < 4) {
      throw new Error(`e819 reached without GOOD love: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !acceptAtAnchor.has(0) || !acceptAtAnchor.has(1)) {
  throw new Error(`accept reachability at e819: states=${anchorStates} values=${[...acceptAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1105')) throw new Error('id collision: e1105');

g.scenes.find(x => x.id === 'e819').jump = 'e1105';
g.scenes.push({ id: 'e1105', branch: { flag: 'accept', min: 1, then: 'e1106', else: 'e1112' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e819 -> e1105(branch accept>=1) -> e1106..e1111 / e1112..e1118 -> e820 (14 new nodes)');
