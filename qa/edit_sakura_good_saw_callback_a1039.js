// W2 質的改善：桜編 GOOD ルートに saw のエンディング回収分岐 a1039 を与える
// 診断（2026-12-14 04:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/saw/todo、美咲 ask/seek、セレナ honest/accept/
// serious/truth/confess/promise のうち、エンディング場面と接続できる
// ものから」に対応。本ランは桜 saw を実装する。
// 桜編 saw（a135「声をかける（saw:1）／見なかったことにして帰る
// （saw:0）」。雨の夜、缶を持ったさくらへ声をかけるか、見なかった
// ふりで待つかの最初の選択）の回収は判定前 a886（「逃げなかった／
// 待ってくれた。だから、話せる」と告白の前置き）と NORMAL a1007
// （「明日、缶は返す。でも本当のことは、まだ言えないの。」）のみで、
// GOOD エンディングでは二度と回収されなかった（GOOD 中盤の a959 は
// doubt 回収、a901/a1024 は film 回収）。GOOD 終盤、娘の命名場面で
// さくらは「暗室の灯みたいに、暗い場所でも。誰かを守れる子に、
// なりますように」（a299-a483）と願い、悠太は「灯里。……いい名前
// だ。」（a273-a719）と応える。saw=1（声をかけ暗い場所で見つけた型）
// は「その灯を灯里に託せる」、saw=0（見なかったふりで待って守った
// 型）は「その灯を灯里に託せる」として、どちらも NORMAL 回収の
// 「まだ言えない」を反転し、暗い場所で見つけられた／守られた経験が
// 娘の名前の由来へ直接接続できる。
// 対応：さくらの「なりますように」a483 の直後・悠太の「灯里。……」
// a273 の直前に saw 回収を挿入する。saw>=1 なら「あの雨の夜、声を
// かけてくれたの。暗い場所で、見つけてくれたの。その灯を、灯里に
// 託せるの。」、else なら「あの雨の夜、待ってくれた。見なかった
// ふりで、守ってくれたの。その灯を、灯里に託せるの。」とさくら
// 自身の言葉で回収して a273 へ合流する。判定前の saw 回収 a886
// （告白の前置き）・NORMAL の saw 回収 a1007（「まだ言えない」の
// 場面）とは場面・時制を分けた（こちらは GOOD の命名場面、灯を
// 次世代へ託せるという前向きな回収）。両分岐とも GOOD ルートで
// 到達可能（saw の設定箇所は a135 のみ、trust は a197 の代入で
// 3 に到達し saw と独立。end ノードで止めるフラグ付き状態探索で
// a483 への saw=0/1 両到達と trust>=2 を検証）。判定条件・既存
// セーブ互換は不変。台詞ノードは9字以内（検証付き）。全員成人・
// 合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_good_saw_callback_a1039.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a1040', 'さくら', 'あの雨の夜、', 'a1041'],
  ['a1041', 'さくら', '声をかけて', 'a1042'],
  ['a1042', 'さくら', 'くれたの。', 'a1043'],
  ['a1043', 'さくら', '暗い場所で、', 'a1044'],
  ['a1044', 'さくら', '見つけてくれた', 'a1045'],
  ['a1045', 'さくら', 'の。その灯を、', 'a1046'],
  ['a1046', 'さくら', '灯里に託せるの。', 'a273'],
];
const ELSE = [
  ['a1047', 'さくら', 'あの雨の夜、', 'a1048'],
  ['a1048', 'さくら', '待ってくれた。', 'a1049'],
  ['a1049', 'さくら', '見なかった', 'a1050'],
  ['a1050', 'さくら', 'ふりで、', 'a1051'],
  ['a1051', 'さくら', '守ってくれたの。', 'a1052'],
  ['a1052', 'さくら', 'その灯を、', 'a1053'],
  ['a1053', 'さくら', '灯里に託せるの。', 'a273'],
];

// 判定ゲート a207（trust>=2 で GOOD a208、他は NORMAL a277）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 a483（さくら「なりますように」、jump で a273 へ）
const anchor = g.scenes.find(x => x.id === 'a483');
if (!anchor || anchor.jump !== 'a273' || anchor.name !== 'さくら' ||
    anchor.text !== 'なりますように') {
  throw new Error(`a483 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 a331（さくら「誰かを守れる子に、」→ a483）
const pred = g.scenes.find(x => x.id === 'a331');
if (!pred || pred.jump !== 'a483' || pred.name !== 'さくら' || pred.text !== '誰かを守れる子に、') {
  throw new Error(`a331 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 a273（悠太「灯里。……」→ a719）
const merge = g.scenes.find(x => x.id === 'a273');
if (!merge || merge.jump !== 'a719' || merge.name !== '悠太' || merge.text !== '灯里。……') {
  throw new Error(`a273 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の saw 回収 a886 と NORMAL の saw 回収 a1007（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'a886');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'saw' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'a887' || preCb.branch.else !== 'a894') {
  throw new Error(`a886 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'a1007');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'saw' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'a1008' || normalCb.branch.else !== 'a1016') {
  throw new Error(`a1007 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// saw の型前提を検証（a135 は両選択とも saw を明示代入、設定箇所は a135 のみ）
const a135 = g.scenes.find(x => x.id === 'a135');
if (!a135 || a135.choice[0].set.saw !== 1 || a135.choice[1].set.saw !== 0) {
  throw new Error(`a135 set mismatch: ${JSON.stringify(a135 && a135.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'saw' in c.set && n.id !== 'a135') throw new Error(`unexpected saw setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a483 に saw=0/1 の
// 両状態で到達でき、全到達状態が GOOD（trust>=2）であること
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
const q = [[g.scenes[0].id, {}]];
const sawAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a483') {
    anchorStates++;
    sawAtAnchor.add(f.saw || 0);
    if ((f.trust || 0) < 2) {
      throw new Error(`a483 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !sawAtAnchor.has(0) || !sawAtAnchor.has(1)) {
  throw new Error(`saw reachability at a483: states=${anchorStates} values=${[...sawAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a1039')) throw new Error('id collision: a1039');

g.scenes.find(x => x.id === 'a483').jump = 'a1039';
g.scenes.push({ id: 'a1039', branch: { flag: 'saw', min: 1, then: 'a1040', else: 'a1047' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a483 -> a1039(branch saw>=1) -> a1040..a1046 / a1047..a1053 -> a273 (15 new nodes)');
