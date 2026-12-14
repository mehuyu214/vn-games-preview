// W2 質的改善：セレナ編 GOOD ルートに confess のエンディング回収分岐 e1145 を与える
// 診断（2026-12-14 13:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：セレナ confess のうち、エンディング場面と接続できるものから」
// に対応。本ランは confess を実装する。
// セレナ編 confess（e204「告げる『好きです、セレナ』（love:5,
// confess:1）／言えない『……寒くなってきた』（confess:0）」。
// confess=1 では悠太は「あなたが好きです。本気で」（e538-e380）と告げ、
// 求められて「好きです。審査抜きで、心から好きです」（e207-e438）と
// 重ね、セレナは「わたしも。ずっと、好きだったの」（e208-e343）と答える。
// confess=0 では「……寒くなってきましたね、セレナさん」（e211-e440）と
// 逃げ、ベルタは「判定、決定的に逃げました。残念です」（e213-e495）と
// 言う）の回収は判定前 e966（「好きだと言ってくださった。その言葉が、
// 今夜、わたくしをここへ連れて来た／寒くなってきたと言われましたわ。
// でも、その目が、本当のことを言っていました。だから今夜、ここへ
// 来ましたわ」と前夜来訪の理由）のみで、GOOD エンディングでは二度と
// 回収されなかった（NORMAL にも confess 回収はない。残課題）。
// GOOD ルートでは恩師の手紙の後、悠太が「セレナ。改めて言います。
// 好きです、愛してます」（e251-e695）と改めて告白し、セレナは
// 「わたしもですわ。審査抜きで、心から」（e252-e795）と応える。
// 「改めて」は e204 の最初の告白（または言えなかったこと）を前提と
// する言葉であり、confess=1（あの日も言えた型）は「あの言葉がずっと
// 胸にあった」、confess=0（あの日は逃げた型）は「今日は言えた。
// ずっと待っていた」として、どちらもベルタの「決定的に逃げました」を
// 反転する形で「わたしもですわ」へ直接接続できる。confess=1 の
// 「審査抜きで、心から好きです」（e687-e438）は直後の e501-e795 の
// 「審査抜きで、心から」への呼応でもある。
// 対応：悠太の「愛してます。」e695 の直後・セレナの「わたしもですわ。」
// e252 の直前に confess 回収を挿入する。confess>=1 なら「あの日も、
// 好きですと言ってくれた。あの言葉、ずっと胸にありましたわ。改めて、
// ありがとう。」、else なら「あの日は、寒くなってきたと言えなかった。
// 今日は、言えましたわね。ずっと、待ってましたわ。」とセレナ自身の
// 言葉で回収して e252 へ合流する。
// 判定前の confess 回収 e966（判定前夜、前夜来訪の理由という現在形）
// とは場面・時制を分けた（こちらは GOOD の手紙と再告白の場面、
// 言えた／待っていたという完了形）。
// 両分岐とも GOOD ルートで到達可能（confess の設定箇所は e204 のみ。
// confess=1 は love:5 を代入してそのまま GOOD 圏内。confess=0 は
// love を代入しないが、前段の e173（truth:1 で love:4）または後段の
// e226（promise:1 で love:6）の肯定で love>=4 に到達できる。
// end ノードで止めるフラグ付き状態探索で e695 への confess=0/1
// 両到達と全到達状態が GOOD（e236 通過済み・love>=4）であることを
// 検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_serena_good_confess_callback_e1145.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1146', 'セレナ', 'あの日も、', 'e1147'],
  ['e1147', 'セレナ', '好きですと', 'e1148'],
  ['e1148', 'セレナ', '言ってくれた。', 'e1149'],
  ['e1149', 'セレナ', 'あの言葉、', 'e1150'],
  ['e1150', 'セレナ', 'ずっと胸に', 'e1151'],
  ['e1151', 'セレナ', 'ありましたわ。', 'e1152'],
  ['e1152', 'セレナ', '改めて、', 'e1153'],
  ['e1153', 'セレナ', 'ありがとう。', 'e252'],
];
const ELSE = [
  ['e1154', 'セレナ', 'あの日は、', 'e1155'],
  ['e1155', 'セレナ', '寒くなってきたと', 'e1156'],
  ['e1156', 'セレナ', '言えなかった。', 'e1157'],
  ['e1157', 'セレナ', '今日は、', 'e1158'],
  ['e1158', 'セレナ', '言えましたわね。', 'e1159'],
  ['e1159', 'セレナ', 'ずっと、', 'e1160'],
  ['e1160', 'セレナ', '待ってましたわ。', 'e252'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e695（悠太「愛してます。」、jump で e252 へ）
const anchor = g.scenes.find(x => x.id === 'e695');
if (!anchor || anchor.jump !== 'e252' || anchor.name !== '悠太' ||
    anchor.text !== '愛してます。') {
  throw new Error(`e695 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 e297（悠太「好きです、」→ e695）と e645（「改めて言います。」→ e297）
const pred = g.scenes.find(x => x.id === 'e297');
const pred2 = g.scenes.find(x => x.id === 'e645');
if (!pred || pred.jump !== 'e695' || pred.name !== '悠太' || pred.text !== '好きです、' ||
    !pred2 || pred2.jump !== 'e297' || pred2.name !== '悠太' || pred2.text !== '改めて言います。') {
  throw new Error(`e297/e645 mismatch: ${JSON.stringify(pred)} ${JSON.stringify(pred2)}`);
}
// 合流点 e252（セレナ「わたしもですわ。」、jump で e501 へ）
const merge = g.scenes.find(x => x.id === 'e252');
if (!merge || merge.jump !== 'e501' || merge.name !== 'セレナ' ||
    merge.text !== 'わたしもですわ。' || merge.face !== 'love') {
  throw new Error(`e252 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の confess 回収 e966（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'e966');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'confess' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'e967' || preCb.branch.else !== 'e974') {
  throw new Error(`e966 branch mismatch: ${JSON.stringify(preCb)}`);
}
// confess の型前提：e538「あなたが好きです。」→ e380、e687「審査抜きで、」→ e438、
// ベルタ「判定、決定的に逃げ」e213
const t1 = g.scenes.find(x => x.id === 'e538');
const t2 = g.scenes.find(x => x.id === 'e687');
const t3 = g.scenes.find(x => x.id === 'e213');
if (!t1 || t1.name !== '悠太' || t1.text !== 'あなたが好きです。' || t1.jump !== 'e380' ||
    !t2 || t2.name !== '悠太' || t2.text !== '審査抜きで、' || t2.jump !== 'e438' ||
    !t3 || t3.name !== 'ベルタ' || t3.text !== '判定、決定的に逃げ' || t3.jump !== 'e495') {
  throw new Error(`confess premise mismatch: ${JSON.stringify(t1)} ${JSON.stringify(t2)} ${JSON.stringify(t3)}`);
}
// confess の型前提を検証（e204 は両選択とも confess を明示代入、設定箇所は e204 のみ）
const e204 = g.scenes.find(x => x.id === 'e204');
if (!e204 || e204.choice[0].set.confess !== 1 || e204.choice[0].set.love !== 5 ||
    e204.choice[1].set.confess !== 0) {
  throw new Error(`e204 set mismatch: ${JSON.stringify(e204 && e204.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'confess' in c.set && n.id !== 'e204') throw new Error(`unexpected confess setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e695 に confess=0/1 の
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
const confessAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'e236';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e695') {
    anchorStates++;
    confessAtAnchor.add(f.confess || 0);
    if (!isGood) {
      throw new Error(`e695 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    if ((f.love || 0) < 4) {
      throw new Error(`e695 reached without GOOD love: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !confessAtAnchor.has(0) || !confessAtAnchor.has(1)) {
  throw new Error(`confess reachability at e695: states=${anchorStates} values=${[...confessAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1145')) throw new Error('id collision: e1145');

g.scenes.find(x => x.id === 'e695').jump = 'e1145';
g.scenes.push({ id: 'e1145', branch: { flag: 'confess', min: 1, then: 'e1146', else: 'e1154' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e695 -> e1145(branch confess>=1) -> e1146..e1153 / e1154..e1160 -> e252 (16 new nodes)');
