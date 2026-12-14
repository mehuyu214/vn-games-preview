// W2 質的改善：セレナ編 GOOD ルートに truth のエンディング回収分岐 e1129 を与える
// 診断（2026-12-14 12:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：セレナ truth/confess のうち、エンディング場面と接続できる
// ものから」に対応。本ランは truth を実装する。
// セレナ編 truth（e173「本音を言う『認められたい』（love:4, truth:1）／
// 教師面する『授業を続けましょう』（truth:0）」。truth=1 では悠太は
// 「怒ってないです。認められたいんです、俺は」と言いセレナは「そんな
// 言い方、ずるいですわ」、ベルタは「判定、先生は合格圏内」と言い、
// truth=0 では「……授業を続けましょう。それが仕事です」と言いセレナは
// 「先生らしい答えですわね。立派ですわ」、ベルタは「判定、今のは
// 本音じゃありませんね」と言う）の回収は判定前 e951（「認められたいと
// 本音を言ってくださいました。あの言葉が、明日の判定を支えます／
// 授業を続けましょうと教師の顔をなさいました。でも今夜の先生は、
// もう違いますわ」と判定の前置き）のみで、GOOD エンディングでは
// 二度と回収されなかった（NORMAL にも truth 回収はない。残課題）。
// GOOD ルートでは満了日の応接間でセレナが「判定、ですわ。先生は――
// 合格、ですわ」（e237-e659）と判定を下す。truth=1（認められたいと
// 本音を言えた型）は「その言葉が、今日の判定になりました」、
// truth=0（教師の顔で本音を隠した型）は「今日は本音のあなたを
// 認めました」として、どちらも判定前回収 e951 の「明日の判定を
// 支えます」を今日の判定として閉じる形で「合格、ですわ」へ直接
// 接続できる。truth=1 の型は当時のベルタ「合格圏内」の完成でもある。
// 対応：セレナの「合格、ですわ。」e659 の直後・アランの「妥当だ。」
// e238 の直前に truth 回収を挿入する。truth>=1 なら「あの日、
// 認められたいと言ってくださいました。今日、認めましたわ。その
// 言葉が、今日の判定になりましたわ。」、else なら「あの日は、
// 教師の顔でした。でも、今日は違いますわ。本音のあなたを認め
// ましたわ。」とセレナ自身の言葉で回収して e238 へ合流する。
// 判定前の truth 回収 e951（判定前夜、明日の判定を支えるという
// 未来形）とは場面・時制を分けた（こちらは GOOD の判定直後、
// 認めましたという完了形）。
// 両分岐とも GOOD ルートで到達可能（truth の設定箇所は e173 のみ。
// truth=1 は love:4 を代入してそのまま GOOD 圏内。truth=0 は
// love を代入しないが、後段の e204（confess:1 で love:5）または
// e226（promise:1 で love:6）の肯定で love>=4 に到達できる。
// end ノードで止めるフラグ付き状態探索で e659 への truth=0/1
// 両到達と全到達状態が GOOD（e236 通過済み・love>=4）であることを
// 検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_serena_good_truth_callback_e1129.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1130', 'セレナ', 'あの日、', 'e1131'],
  ['e1131', 'セレナ', '認められたいと', 'e1132'],
  ['e1132', 'セレナ', '言って', 'e1133'],
  ['e1133', 'セレナ', 'くださいました。', 'e1134'],
  ['e1134', 'セレナ', '今日、', 'e1135'],
  ['e1135', 'セレナ', '認めましたわ。', 'e1136'],
  ['e1136', 'セレナ', 'その言葉が、', 'e1137'],
  ['e1137', 'セレナ', '今日の判定に', 'e1138'],
  ['e1138', 'セレナ', 'なりましたわ。', 'e238'],
];
const ELSE = [
  ['e1139', 'セレナ', 'あの日は、', 'e1140'],
  ['e1140', 'セレナ', '教師の顔でした。', 'e1141'],
  ['e1141', 'セレナ', 'でも、今日は', 'e1142'],
  ['e1142', 'セレナ', '違いますわ。', 'e1143'],
  ['e1143', 'セレナ', '本音のあなたを', 'e1144'],
  ['e1144', 'セレナ', '認めましたわ。', 'e238'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e659（セレナ「合格、ですわ。」、jump で e238 へ）
const anchor = g.scenes.find(x => x.id === 'e659');
if (!anchor || anchor.jump !== 'e238' || anchor.name !== 'セレナ' ||
    anchor.text !== '合格、ですわ。' || anchor.face !== 'love') {
  throw new Error(`e659 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 e448（セレナ「先生は――」→ e659）
const pred = g.scenes.find(x => x.id === 'e448');
if (!pred || pred.jump !== 'e659' || pred.name !== 'セレナ' || pred.text !== '先生は――') {
  throw new Error(`e448 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 e238（アラン「妥当だ。」、jump で e761 へ）
const merge = g.scenes.find(x => x.id === 'e238');
if (!merge || merge.jump !== 'e761' || merge.name !== 'アラン' ||
    merge.text !== '妥当だ。') {
  throw new Error(`e238 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の truth 回収 e951（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'e951');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'truth' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'e952' || preCb.branch.else !== 'e959') {
  throw new Error(`e951 branch mismatch: ${JSON.stringify(preCb)}`);
}
// truth の型前提：e339「認められたい」→ e619、ベルタ「合格圏内。」e682、
// 「本音じゃありませんね。」e519
const t1 = g.scenes.find(x => x.id === 'e339');
const t2 = g.scenes.find(x => x.id === 'e682');
const t3 = g.scenes.find(x => x.id === 'e519');
if (!t1 || t1.name !== '悠太' || t1.text !== '認められたい' || t1.jump !== 'e619' ||
    !t2 || t2.name !== 'ベルタ' || t2.text !== '合格圏内。' || t2.jump !== 'e518' ||
    !t3 || t3.name !== 'ベルタ' || t3.text !== 'じゃありませんね。' || t3.jump !== 'e182') {
  throw new Error(`truth premise mismatch: ${JSON.stringify(t1)} ${JSON.stringify(t2)} ${JSON.stringify(t3)}`);
}
// truth の型前提を検証（e173 は両選択とも truth を明示代入、設定箇所は e173 のみ）
const e173 = g.scenes.find(x => x.id === 'e173');
if (!e173 || e173.choice[0].set.truth !== 1 || e173.choice[0].set.love !== 4 ||
    e173.choice[1].set.truth !== 0) {
  throw new Error(`e173 set mismatch: ${JSON.stringify(e173 && e173.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'truth' in c.set && n.id !== 'e173') throw new Error(`unexpected truth setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e659 に truth=0/1 の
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
const truthAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'e236';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e659') {
    anchorStates++;
    truthAtAnchor.add(f.truth || 0);
    if (!isGood) {
      throw new Error(`e659 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    if ((f.love || 0) < 4) {
      throw new Error(`e659 reached without GOOD love: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !truthAtAnchor.has(0) || !truthAtAnchor.has(1)) {
  throw new Error(`truth reachability at e659: states=${anchorStates} values=${[...truthAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1129')) throw new Error('id collision: e1129');

g.scenes.find(x => x.id === 'e659').jump = 'e1129';
g.scenes.push({ id: 'e1129', branch: { flag: 'truth', min: 1, then: 'e1130', else: 'e1139' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e659 -> e1129(branch truth>=1) -> e1130..e1138 / e1139..e1144 -> e238 (16 new nodes)');
