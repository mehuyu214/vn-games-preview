// W2 質的改善：セレナ編 中盤（e479→選択肢 e146 の直前）に、
// 煽られて見せ場にする宣言と笑いの下に置き去りにする流しへの
// すれ違いと、本気ですと宣言する／演技ですよと笑って流すことの
// 選び直し e1317-e1350 を挿入する
// 診断（2026-12-16 04:46 ラン、現行テキスト照合）：セレナ編レビュー
// E1 は「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは婚約者演技の判定と遺言の
// 審査の筋に置き換わっており、その中盤の山場候補としてアランに
// 煽られて本気を宣言するか笑って流すかを決める場面を再照合した。
// ベルタが「判定、だいぶ婚約者らしくなってきました」（e141-e368）
// と置き、セレナが「らしく、じゃ困りますわ。本物らしく、ね」
// （e142-e369）と本音を覗かせ、アランが「じゃあ本物になればいい。
// 簡単な話だ」（e143-e477）と煽り、悠太が「アランさん、ずいぶん
// 煽りますね……」（e144-e478）と受け、アランが「本気の顔が
// 見たくてね。悪く思うなよ」（e145-e479）と置いた直後に、選択肢
// e146「宣言する『本気です』／笑って流す『演技ですよ』」へ直行して
// いた。本気ですと宣言することが、アランに煽られて見せ場として
// 言い、セレナの「本物らしく」を自分の宣言で上書きして彼女の言葉を
// 奪うことと紙一重であることも、演技ですよと笑って流すことが、場を
// 壊さずに済む楽さの代わりに彼女の言葉を笑いの下に置き去りにする
// ことと表裏であることも描かれず、選択が勇気か冗談かに見えた。
// 回収 e937-e943「あの日、本気ですと言ってくださった。演技の
// つもりが、本物になりました」／e944-e950「あの日、演技ですよと
// 笑って流されました。あの笑顔が、ずっと胸に残って」、NORMAL 側
// e1075-e1081「（アランの前で、本気ですと言えた。あの言葉は、
// 嘘じゃなかった。なのに最後は、言えなかった）」／e1082-e1087
// 「（アランの前で、演技ですよと笑って逃げた。あの逃げが、今日まで
// 続いた）」、GOOD 側 e1120-e1124 アラン「あの日、本気ですと言った
// 顔、忘れてないよ。本物になったね」／e1125-e1128「あの日、目が
// 泳いでたけど、もう逃げてない。本物になったね」も、宣言することと
// 笑って流すことがどちらも彼女の言葉を奪わず演技の後ろに隠れず
// 二人で本物らしくあるための手だと選び直した場面を経ないため根拠が
// 薄かった（「私の言葉を」「奪わないで」「煽られて」「見せ場に」
// 「笑うのは、」「場を壊さずに」「笑われる」「のが、怖いの」
// 「隣で受けます」「置き去りにせず」「言うか、笑うか」
// 「本物ですわね」「演技の後ろに隠れず」「二人で本物らしく」は
// 現行テキストに 0 件）。対応：e479 の直後・選択肢 e146 の直前に
// 同じ判定の場の続きとして挿入した。悠太は「本気です、と言いたい
// です。でも、煽られて、見せ場にしたいだけかもしれません」と
// 見せ場にしたい気持ちを口にするが、セレナは「私の言葉を、
// 奪わないで」と小さく衝突する。悠太は「笑うのは、楽なんです。
// 場を壊さずに済みますから」と逃げの正体を認め、セレナは「本物
// らしく、は本音ですわ。でも、笑われるのが、怖いの」と本音を口に
// する。悠太は「言うなら、セレナさんの隣で。言葉を奪わず、本物の
// まま。笑うなら、笑いの下に置き去りにせず、隣で受けます」と
// 向き合い方を選び直し、セレナは「言うか、笑うか。どちらも、
// 本物ですわね」と受けて、地の文「本気ですと宣言することも、
// 演技ですよと笑って流すことも、彼女の言葉を奪わず演技の後ろに
// 隠れず、二人で本物らしくあるための手だった」で選択肢 e146 へ
// 接続した。二つの選択肢が見せ場にしたい宣言と笑いの下に置き去りに
// する流しを引っ込めた後の具体的な手として読めるようになり、
// serious=1 側 e147「……本気です」→e337「文句ありますか」→e148
// 「せ、先生……！？」も serious=0 側 e152「はは、演技です」→e153
// 「……そうですわよね、演技」も地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1317', '', 'アランの笑いが、判定の空気を変えていた。本気ですと言えば、彼女の「本物らしく」を俺の宣言で上書きしてしまう。演技ですよと笑えば、その言葉を笑いの下に置き去りにしてしまう。どちらも、そのままでは本物ではなかった。', 'e1318'],
  ['e1318', '悠太', '本気です、と', 'e1319'],
  ['e1319', '悠太', '言いたいです', 'e1320'],
  ['e1320', '悠太', 'でも、煽られて、', 'e1321'],
  ['e1321', '悠太', '見せ場にしたい', 'e1322'],
  ['e1322', '悠太', 'だけかも', 'e1323'],
  ['e1323', '悠太', 'しれません', 'e1324'],
  ['e1324', 'セレナ', '私の言葉を、', 'e1325', { face: 'sad', char: true }],
  ['e1325', 'セレナ', '奪わないで', 'e1326', { face: 'sad', char: true }],
  ['e1326', '悠太', '笑うのは、', 'e1327'],
  ['e1327', '悠太', '楽なんです', 'e1328'],
  ['e1328', '悠太', '場を壊さずに', 'e1329'],
  ['e1329', '悠太', '済みますから', 'e1330'],
  ['e1330', 'セレナ', '本物らしく、は', 'e1331', { face: 'shy', char: true }],
  ['e1331', 'セレナ', '本音ですわ', 'e1332', { face: 'shy', char: true }],
  ['e1332', 'セレナ', 'でも、笑われる', 'e1333', { face: 'shy', char: true }],
  ['e1333', 'セレナ', 'のが、怖いの', 'e1334', { face: 'shy', char: true }],
  ['e1334', '悠太', '言うなら、', 'e1335'],
  ['e1335', '悠太', 'セレナさんの', 'e1336'],
  ['e1336', '悠太', '隣で', 'e1337'],
  ['e1337', '悠太', '言葉を奪わず、', 'e1338'],
  ['e1338', '悠太', '本物のまま', 'e1339'],
  ['e1339', '悠太', '笑うなら、', 'e1340'],
  ['e1340', '悠太', '笑いの下に', 'e1341'],
  ['e1341', '悠太', '置き去りにせず、', 'e1342'],
  ['e1342', '悠太', '隣で受けます', 'e1343'],
  ['e1343', 'セレナ', '言うか、笑うか', 'e1344', { face: 'smile', char: true }],
  ['e1344', 'セレナ', 'どちらも、', 'e1345', { face: 'smile', char: true }],
  ['e1345', 'セレナ', '本物ですわね', 'e1346', { face: 'smile', char: true }],
  ['e1346', '', '本気ですと宣言することも、演技ですよと笑って流すことも、彼女の言葉を奪わず演技の後ろに隠れず、二人で本物らしくあるための手だった。セレナはまっすぐにこちらを見た。', 'e146'],
];

// 判定ゲート：e235 love>=4 で GOOD e236 / NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：e479（アラン「悪く思うなよ」→e146）、e146 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'e479');
if (!anchor || anchor.jump !== 'e146' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== 'アラン' || !(anchor.text || '').includes('悪く思うなよ')) {
  throw new Error(`e479 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'e146') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'e146') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'e146' || n.branch.else === 'e146')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'e146') preds.push(n.id);
});
if (preds.join(',') !== 'e479') {
  throw new Error(`e146 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e146');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e147' || m1.choice[1].jump !== 'e152' ||
    !m1.choice[0].set || m1.choice[0].set.love !== 3 || m1.choice[0].set.serious !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.serious !== 0) {
  throw new Error(`e146 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：判定 e141、本物らしく e142/e369、煽り e143/e477、煽りますね e478、
// 本気の顔 e145、serious=1 側 e147/e148、serious=0 側 e152/e153、
// 回収 e937/e944/e1075/e1082/e1120/e1125
const checks = [
  ['e141', '判定、だいぶ'], ['e142', 'らしく、じゃ'],
  ['e369', '本物らしく、ね'], ['e143', 'じゃあ本物に'],
  ['e477', '簡単な話だ'], ['e478', '煽りますね'],
  ['e145', '本気の顔が見たくて'],
  ['e147', '……本気です'], ['e148', 'せ、先生'],
  ['e152', '演技です'], ['e153', '……そうですわ'],
  ['e937', 'あの日、'], ['e938', '本気ですと'],
  ['e944', 'あの日、'], ['e945', '演技ですよと'],
  ['e1075', '（アランの前で、'], ['e1082', '（アランの前で、'],
  ['e1120', 'あの日、'], ['e1125', 'あの日、目が'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の言葉を', '奪わないで', '煽られて', '見せ場に', '笑うのは、', '場を壊さずに', '笑われる', 'のが、怖いの', '隣で受けます', '置き去りにせず', '言うか、笑うか', '本物ですわね', '演技の後ろに隠れず', '二人で本物らしく']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e479 への
// 全到達状態が判定ゲートの前（e236・e270 とも未通過）であること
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
const q = [[g.scenes[0].id, {}, false, false]];
let hits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e479') {
    hits++;
    if (isGood || isNormal) throw new Error(`e479 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor e479 unreachable');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e479').jump = 'e1317';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e479 -> e1317..e1346 -> e146 (${SCENE.length} new nodes, anchor hits ${hits})`);
