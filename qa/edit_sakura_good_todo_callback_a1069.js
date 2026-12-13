// W2 質的改善：桜編 GOOD ルートに todo のエンディング回収分岐 a1069 を与える
// 診断（2026-12-14 06:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 todo、美咲 ask/seek、セレナ honest/accept/serious/truth/
// confess/promise のうち、エンディング場面と接続できるものから」に
// 対応。本ランは桜 todo を実装する（doubt は GOOD 中盤 a959、saw は
// a1039、press は a1054 で回収済み。これで桜編の副次フラグは全て
// GOOD エンディング回収を持つ）。
// 桜編 todo（a174「藤堂を追って真意を聞く（todo:1）／さくらの側に
// 残る（todo:0）」。個展中止を通告した藤堂を追って「家の恥」の真意
// （先代が藤堂家の不祥事を撮ったと聞かされて育った怯え）を聞くか、
// さくらの側に残って「隣が俺の場所だ」と告げるかの選択）の回収は
// 判定前 a916（「あの人も、ほんとは怯えてたんだね／隣が俺の場所だ
// って言ってくれた。だから、わたし決められる」と判定の選択へつなぐ）
// と NORMAL a973（「知らない幸せより、知る勇気をくれた。それでも、
// 私は言えなかった。／あの言葉は、今も胸に残ってる。だからこそ、
// 言えなかった。」）のみで、GOOD エンディングでは二度と回収され
// なかった。GOOD ルートではフィルムの真実（祖父は藤堂家を脅したの
// ではなく守っていた）が明かされ、藤堂は店に呼ばれて「個展の件、
// 全て元通りに。謝罪も、正式に」（a223-a593）と謝罪し、「私はもう、
// 怯えるのをやめます」（a358-a590）と告げる。todo=1（藤堂を追い真意
// と怯えを知った型）は「あの人の怯えも知れた。だから今日を迎えら
// れた」、todo=0（側に残り「隣が俺の場所だ」と言われた型）は「だから
// 今日も隣にいられる」として、どちらも藤堂の「怯えるのをやめます」
// の直後、ミキの「よかった……」へ直接接続できる。
// 対応：藤堂の「のをやめます」a590 の直後・ミキの「よかった……」
// a226 の直前に todo 回収を挿入する。todo>=1 なら「あの日、藤堂さん
// を追ってくれた。真意を、聞いてくれたの。あの人の怯えも、知れた
// の。だから、今日を迎えられたの。」、else なら「あの日、側に残って
// くれた。隣が俺の場所だって言ってくれた。だから、今日も隣にいら
// れるの。」とさくら自身の言葉で回収して a226 へ合流する。判定前の
// todo 回収 a916（決断の前置き）・NORMAL の todo 回収 a973（「言え
// なかった」の場面）とは場面・時制を分けた（こちらは GOOD の藤堂と
// の和解の場面、怯えを知れた／隣にいられるという前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（todo の設定箇所は a174 のみ、
// trust は a197 の代入で 3 に到達し todo と独立。end ノードで止める
// フラグ付き状態探索で a590 への todo=0/1 両到達と trust>=2 を検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_good_todo_callback_a1069.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a1070', 'さくら', 'あの日、藤堂さんを', 'a1071'],
  ['a1071', 'さくら', '追ってくれた。', 'a1072'],
  ['a1072', 'さくら', '真意を、聞いて', 'a1073'],
  ['a1073', 'さくら', 'くれたの。', 'a1074'],
  ['a1074', 'さくら', 'あの人の怯えも、', 'a1075'],
  ['a1075', 'さくら', '知れたの。', 'a1076'],
  ['a1076', 'さくら', 'だから、今日を', 'a1077'],
  ['a1077', 'さくら', '迎えられたの。', 'a226'],
];
const ELSE = [
  ['a1078', 'さくら', 'あの日、側に', 'a1079'],
  ['a1079', 'さくら', '残ってくれた。', 'a1080'],
  ['a1080', 'さくら', '隣が俺の場所だって', 'a1081'],
  ['a1081', 'さくら', '言ってくれた。', 'a1082'],
  ['a1082', 'さくら', 'だから、今日も', 'a1083'],
  ['a1083', 'さくら', '隣にいられるの。', 'a226'],
];

// 判定ゲート a207（trust>=2 で GOOD a208、他は NORMAL a277）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 a590（藤堂「のをやめます」、jump で a226 へ）
const anchor = g.scenes.find(x => x.id === 'a590');
if (!anchor || anchor.jump !== 'a226' || anchor.name !== '藤堂' ||
    anchor.text !== 'のをやめます') {
  throw new Error(`a590 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 a358（藤堂「私はもう、怯える」→ a590）
const pred = g.scenes.find(x => x.id === 'a358');
if (!pred || pred.jump !== 'a590' || pred.name !== '藤堂' || pred.text !== '私はもう、怯える') {
  throw new Error(`a358 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 a226（ミキ「よかった……」→ a520）
const merge = g.scenes.find(x => x.id === 'a226');
if (!merge || merge.jump !== 'a520' || merge.name !== 'ミキ' || merge.text !== 'よかった……') {
  throw new Error(`a226 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の todo 回収 a916 と NORMAL の todo 回収 a973（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'a916');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'todo' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'a917' || preCb.branch.else !== 'a924') {
  throw new Error(`a916 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'a973');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'todo' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'a974' || normalCb.branch.else !== 'a982') {
  throw new Error(`a973 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// todo の型前提を検証（a174 は両選択とも todo を明示代入、設定箇所は a174 のみ）
const a174 = g.scenes.find(x => x.id === 'a174');
if (!a174 || a174.choice[0].set.todo !== 1 || a174.choice[1].set.todo !== 0) {
  throw new Error(`a174 set mismatch: ${JSON.stringify(a174 && a174.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'todo' in c.set && n.id !== 'a174') throw new Error(`unexpected todo setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a590 に todo=0/1 の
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
const todoAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a590') {
    anchorStates++;
    todoAtAnchor.add(f.todo || 0);
    if ((f.trust || 0) < 2) {
      throw new Error(`a590 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !todoAtAnchor.has(0) || !todoAtAnchor.has(1)) {
  throw new Error(`todo reachability at a590: states=${anchorStates} values=${[...todoAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a1069')) throw new Error('id collision: a1069');

g.scenes.find(x => x.id === 'a590').jump = 'a1069';
g.scenes.push({ id: 'a1069', branch: { flag: 'todo', min: 1, then: 'a1070', else: 'a1078' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a590 -> a1069(branch todo>=1) -> a1070..a1077 / a1078..a1083 -> a226 (15 new nodes)');
