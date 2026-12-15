// W2 質的改善：桜編 中盤（a173→選択肢 a174 の直前）に、
// 好奇心を言い訳にする追跡と聞かずに済ませる残留へのすれ違いと、
// 藤堂を追うこと／さくらの側に残ることの選び直し a1228-a1252 を挿入する
// 診断（2026-12-15 21:46 ラン、現行テキスト照合）：桜編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは個展中止と祖父のフィルム缶の筋に
// 置き換わっており、その中盤の山場候補として藤堂の再訪の場面を再照合した。
// 藤堂が「一週間、待ちます。それが限度です」（a319-a478）と期限を置き、
// 地の文が「藤堂は深く頭を下げて出ていった。丁寧で、正確で、だからこそ
// 冷たい背中だった」（a173）と告げた直後に、選択肢 a174「藤堂を追って
// 真意を聞く／さくらの側に残る」へ直行していた。追うことがさくらが
// 「出さない」と言い切った直後の店に彼女を置いていくことと、彼女の約束を
// 自分の好奇心の言い訳にすることと紙一重であることも、残ることが一週間と
// いう期限の重さを彼女一人に背負わせ、聞くべきことを聞かずに済ませる楽さと
// 表裏であることも描かれず、選択が行動力か優しさかに見えた。
// 回収 a917-a923「あの日、藤堂さんを追ってくれたよね。あの人も、ほんとは
// 怯えてたんだね。聞いてくれたから、わたし、決められる」／a924-a930「あの日、
// そばにいてくれたよね。隣が俺の場所だって言ってくれた。だから、わたし、
// 自分で決められる」、NORMAL 側 a974-a981／a982-a989、GOOD 側 a1070-a1077／
// a1078-a1083 も、追うことと残ることがどちらも彼女を一人で背負わせない手だと
// 選び直した場面を経ないため根拠が薄かった（「好奇心」「言い訳に」
// 「聞かずに済む」「一人で背負わせ」「追うなら」「残るなら」「必ず戻ります」
// 「隣で一緒に」「一人にしない」は現行テキストに 0 件）。
// 対応：a173 の直後・選択肢 a174 の直前に同じ店内の続きとして挿入する。
// 悠太は「追いたい、です。でも、好奇心かもしれません」と好奇心を口にするが、
// さくらは「私の約束を、言い訳にしないで」と小さく衝突する。悠太は「残る、は
// 楽なんです。聞かずに済むから」と逃げの正体を認め、さくらは「一週間、ずっと
// 考えなきゃ」と期限の重さを口にする。悠太は「追うなら、聞いて必ず戻ります。
// 残るなら、隣で一緒に考えます。一週間、ずっと」と向き合い方を選び直し、
// さくらは「戻るか、隣か。どちらも、私を一人にしないんだね」と受けて、
// 地の文「藤堂を追うことも、側に残ることも、さくらを一人で背負わせずに隣に
// 立つための手だった」で選択肢 a174 へ接続する。二つの選択肢が好奇心と逃げを
// 引っ込めた後の具体的な手として読めるようになり、todo=1 側 a175「……追って
// くるとは、思いませんでした」→a176「あんたの家の恥って、何だ」も todo=0 側
// a181「行かなくて、よかったの？」→a182「ああ。お前の隣が、俺の場所だ」も
// 地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1228', '', '藤堂の背中がドアの向こうへ消えた。追えば、さくらが「出さない」と言い切った直後の店に彼女を置いていくことになる。残れば、一週間という期限の重さを彼女一人に背負わせたまま、聞くべきことを聞かずに済ませることになる。どちらも、そのままでは彼女の隣に立つ手ではなかった。', 'a1229'],
  ['a1229', '悠太', '追いたい、です', 'a1230'],
  ['a1230', '悠太', 'でも、好奇心かも', 'a1231'],
  ['a1231', '悠太', 'しれません', 'a1232'],
  ['a1232', 'さくら', '私の約束を、', 'a1233', { face: 'serious', char: true }],
  ['a1233', 'さくら', '言い訳に', 'a1234', { face: 'serious', char: true }],
  ['a1234', 'さくら', 'しないで', 'a1235', { face: 'serious', char: true }],
  ['a1235', '悠太', '残る、は', 'a1236'],
  ['a1236', '悠太', '楽なんです', 'a1237'],
  ['a1237', '悠太', '聞かずに済むから', 'a1238'],
  ['a1238', 'さくら', '一週間、', 'a1239', { face: 'sad', char: true }],
  ['a1239', 'さくら', 'ずっと考えなきゃ', 'a1240', { face: 'sad', char: true }],
  ['a1240', '悠太', '追うなら、', 'a1241'],
  ['a1241', '悠太', '聞いて必ず', 'a1242'],
  ['a1242', '悠太', '戻ります', 'a1243'],
  ['a1243', '悠太', '残るなら、', 'a1244'],
  ['a1244', '悠太', '隣で一緒に', 'a1245'],
  ['a1245', '悠太', '考えます', 'a1246'],
  ['a1246', '悠太', '一週間、ずっと', 'a1247'],
  ['a1247', 'さくら', '戻るか、隣か', 'a1248', { face: 'serious', char: true }],
  ['a1248', 'さくら', 'どちらも、', 'a1249', { face: 'serious', char: true }],
  ['a1249', 'さくら', '私を一人に', 'a1250', { face: 'serious', char: true }],
  ['a1250', 'さくら', 'しないんだね', 'a1251', { face: 'serious', char: true }],
  ['a1251', '', '藤堂を追うことも、側に残ることも、さくらを一人で背負わせずに隣に立つための手だった。ドアのベルが、まだ小さく揺れていた。', 'a174'],
];

// 判定ゲート：a207 trust>=2 で GOOD a208 / NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a173（現行は jump なしの落下で a174 へ）、a174 の前任は a173 のみ
const i173 = g.scenes.findIndex(x => x.id === 'a173');
const p = g.scenes[i173];
if (!p || p.jump || p.choice || p.branch || p.end || p.name !== '' ||
    !(p.text || '').includes('冷たい背中だった') ||
    !g.scenes[i173 + 1] || g.scenes[i173 + 1].id !== 'a174') {
  throw new Error(`a173 mismatch: ${JSON.stringify(p)}`);
}
const preds = [];
g.scenes.forEach(n => {
  if (n.jump === 'a174') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'a174') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'a174' || n.branch.else === 'a174')) preds.push(n.id);
});
if (preds.length !== 0) {
  throw new Error(`a174 jump predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a174');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a175' || m1.choice[1].jump !== 'a181' ||
    !m1.choice[0].set || m1.choice[0].set.todo !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.todo !== 0) {
  throw new Error(`a174 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：一週間 a319、限度 a478、出さない a171、todo=1 側 a175/a176、
// todo=0 側 a181/a182、回収 a917/a924/a974/a982/a1070/a1078
const checks = [
  ['a319', '一週間、待ちます'], ['a478', 'それが限度です'],
  ['a171', '出さない'], ['a175', '追って'],
  ['a176', 'あんたの家の恥'], ['a181', '行かなくて'],
  ['a182', 'ああ。お前の'], ['a917', 'あの日、藤堂さんを'],
  ['a924', 'あの日、そばに'], ['a974', '藤堂さんを'],
  ['a982', 'あの日、側に'], ['a1070', 'あの日、藤堂さんを'],
  ['a1078', 'あの日、側に'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['好奇心', '言い訳に', '聞かずに済む', '一人で背負わせ', '追うなら', '残るなら', '必ず戻ります', '隣で一緒に', '一人にしない', '追いたい', '私の約束を']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a173 への
// 全到達状態が判定ゲートの前（a208・a277 とも未通過）であること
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
let anchorHits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a173') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`a173 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a173=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a173').jump = 'a1228';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a173 -> a1228..a1251 -> a174 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
