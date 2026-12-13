// W2 質的改善：桜編 GOOD ルートに press のエンディング回収分岐 a1054 を与える
// 診断（2026-12-14 05:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/todo、美咲 ask/seek、セレナ honest/accept/
// serious/truth/confess/promise のうち、エンディング場面と接続できる
// ものから」に対応。本ランは桜 press を実装する（doubt は GOOD 中盤
// a959 に回収済み、saw は前ラン a1039 で回収済み）。
// 桜編 press（a115「中止の理由を追及する（press:1）／代わりに店で
// 小展示を提案（press:0）」。藤堂による個展中止の理由を追うか、
// 代わりに店の壁で小さな展示を提案するかの選択）の回収は判定前
// a871（「平らな声の嘘を見逃さなかった／中止の代わりに居場所くれた。
// だから今は、本当のことを言えるの」と告白の前置き）と NORMAL a990
// （「個展は、開けたよ。でも本当のことは、まだ言えないの。／店の
// 壁から、今日の個展だよ。居場所を、くれたのに。本当のことは、
// まだ言えないの。」）のみで、GOOD エンディングでは二度と回収され
// なかった。GOOD ルートでは個展は二週間後に開かれ大盛況となり
// （a241-a243）、さくらは「みんなのおかげ。」と笑って「……ねえ
// 悠太。夜、時間ある？　大事な話」（a521-a678）と今夜の告白へ
// 悠太を誘う。press=1（中止の理由を追い平らな声の嘘を見逃さな
// かった型）は「個展は開けた。今夜、本当のことを言える」、press=0
// （小さな展示を提案し居場所をくれた型）は「店の壁から今日の個展
// へ。今夜、本当のことを言える」として、どちらも NORMAL 回収の
// 「まだ言えない」を反転する形で直後の「大事な話」の誘いへ直接
// 接続できる。
// 対応：さくらの「みんなのおかげ。」a243 の直後・「……ねえ悠太。」
// a521 の直前に press 回収を挿入する。press>=1 なら「あの時、中止の
// 理由追ってくれたね。平らな声の嘘を見逃さなかった。個展は、開けた
// よ。今夜、本当のことを言えるの。」、else なら「あの時、小さな展示
// 提案してくれたね。店の壁から、今日の個展だよ。居場所を、くれた。
// 今夜、本当のことを言えるの。」とさくら自身の言葉で回収して a521
// へ合流する。判定前の press 回収 a871（告白の前置き）・NORMAL の
// press 回収 a990（「まだ言えない」の場面）とは場面・時制を分けた
// （こちらは GOOD の個展大盛況の場面、今夜言えるという前向きな
// 回収）。両分岐とも GOOD ルートで到達可能（press の設定箇所は
// a115 のみ、trust は a197 の代入で 3 に到達し press と独立。end
// ノードで止めるフラグ付き状態探索で a243 への press=0/1 両到達と
// trust>=2 を検証）。判定条件・既存セーブ互換は不変。台詞ノードは
// 9字以内（検証付き）。全員成人・合意ありは維持。R18の新規追加
// なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_good_press_callback_a1054.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a1055', 'さくら', 'あの時、中止の理由', 'a1056'],
  ['a1056', 'さくら', '追ってくれたね。', 'a1057'],
  ['a1057', 'さくら', '平らな声の嘘を', 'a1058'],
  ['a1058', 'さくら', '見逃さなかった。', 'a1059'],
  ['a1059', 'さくら', '個展は、開けたよ。', 'a1060'],
  ['a1060', 'さくら', '今夜、本当のことを', 'a1061'],
  ['a1061', 'さくら', '言えるの。', 'a521'],
];
const ELSE = [
  ['a1062', 'さくら', 'あの時、小さな展示', 'a1063'],
  ['a1063', 'さくら', '提案してくれたね。', 'a1064'],
  ['a1064', 'さくら', '店の壁から、', 'a1065'],
  ['a1065', 'さくら', '今日の個展だよ。', 'a1066'],
  ['a1066', 'さくら', '居場所を、くれた。', 'a1067'],
  ['a1067', 'さくら', '今夜、本当のことを', 'a1068'],
  ['a1068', 'さくら', '言えるの。', 'a521'],
];

// 判定ゲート a207（trust>=2 で GOOD a208、他は NORMAL a277）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 a243（さくら「みんなのおかげ。」、jump で a521 へ）
const anchor = g.scenes.find(x => x.id === 'a243');
if (!anchor || anchor.jump !== 'a521' || anchor.name !== 'さくら' ||
    anchor.text !== 'みんなのおかげ。') {
  throw new Error(`a243 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 a468（ミキ「さくら、すごいよ」→ a243）
const pred = g.scenes.find(x => x.id === 'a468');
if (!pred || pred.jump !== 'a243' || pred.name !== 'ミキ' || pred.text !== 'さくら、すごいよ') {
  throw new Error(`a468 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 a521（さくら「……ねえ悠太。」→ a368）
const merge = g.scenes.find(x => x.id === 'a521');
if (!merge || merge.jump !== 'a368' || merge.name !== 'さくら' || merge.text !== '……ねえ悠太。') {
  throw new Error(`a521 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の press 回収 a871 と NORMAL の press 回収 a990（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'a871');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'press' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'a872' || preCb.branch.else !== 'a879') {
  throw new Error(`a871 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'a990');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'press' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'a991' || normalCb.branch.else !== 'a999') {
  throw new Error(`a990 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// press の型前提を検証（a115 は両選択とも press を明示代入、設定箇所は a115 のみ）
const a115 = g.scenes.find(x => x.id === 'a115');
if (!a115 || a115.choice[0].set.press !== 1 || a115.choice[1].set.press !== 0) {
  throw new Error(`a115 set mismatch: ${JSON.stringify(a115 && a115.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'press' in c.set && n.id !== 'a115') throw new Error(`unexpected press setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a243 に press=0/1 の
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
const pressAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a243') {
    anchorStates++;
    pressAtAnchor.add(f.press || 0);
    if ((f.trust || 0) < 2) {
      throw new Error(`a243 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !pressAtAnchor.has(0) || !pressAtAnchor.has(1)) {
  throw new Error(`press reachability at a243: states=${anchorStates} values=${[...pressAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a1054')) throw new Error('id collision: a1054');

g.scenes.find(x => x.id === 'a243').jump = 'a1054';
g.scenes.push({ id: 'a1054', branch: { flag: 'press', min: 1, then: 'a1055', else: 'a1062' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a243 -> a1054(branch press>=1) -> a1055..a1061 / a1062..a1068 -> a521 (15 new nodes)');
