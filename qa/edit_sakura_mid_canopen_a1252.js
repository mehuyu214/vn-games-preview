// W2 質的改善：桜編 中盤（a878/a885→選択肢 a197 の直前）に、
// 守り番を破らせる開封と約束を盾にする手渡しへのすれ違いと、
// 一緒に開けること／開けずに渡すことの選び直し a1252-a1276 を挿入する
// 診断（2026-12-15 22:46 ラン、現行テキスト照合）：桜編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは個展中止と祖父のフィルム缶の筋に
// 置き換わっており、その中盤の山場候補として缶を開けるか渡すかの
// 決断場面を再照合した。さくらが「開けていいのは、俺だけってことか」
// （a363-a487）と祖父の「最後の約束」（a433）、「わたしはずっと、
// 守り番だったの。悠太が来るまで、誰にも渡さずに」（a321-a529）を明かし、
// doubt 回収（a857-a863／a864-a870）と press 回収（a872-a878／a879-a885）が
// 「だから今は、本当のことを言えるの」で閉じた直後に、選択肢 a197
// 「一緒に開けよう。真実を見よう／約束は約束だ。開けずに渡そう」へ
// 直行していた。開けることが守り番として過ごした何年かを見ることで
// 終わらせ、見たいだけの気持ちを真実の名で押し通すことと紙一重であることも、
// 渡すことが約束を盾にして真実を見ずに済ませる逃げと表裏であることも
// 描かれず、選択が勇気か約束遵守かに見えた。回収 a932-a936「一緒に開けようって
// 言ってくれた。怖くないよ、悠太となら」／a937-a941「約束は約束だって
// 言ってくれた。守るって、決めたんだよね」、GOOD 側 a1084-a1092「一緒に
// 開けようって言ってくれた。真実を見たから、今日があるの」、NORMAL 側
// a1094-a1102「約束は約束だと 言った。開けずに渡した。でも、開ける日は、
// きっと来る」も、開けることと渡すことがどちらも約束を盾にせず彼女の隣に
// 立つ手だと選び直した場面を経ないため根拠が薄かった（「開けたい」
// 「見たいだけ」「破らせないで」「守り番を」「約束を盾に」「見ずに済む」
// 「真実が」「開けるなら」「渡すなら」「隣で見ます」「隣で渡します」
// 「一人にしません」「二人で待ちます」「見るか、待つか」「盾にせず」
// 「開ける日を」「重くても」「見たいのに」「逃げられます」は現行テキストに 0 件）。
// 対応：a878・a885 の直後・選択肢 a197 の直前に同じ閉店後の店内の続きとして
// 挿入する。悠太は「開けたい、です。でも、見たいだけかもしれません」と
// 見たいだけの気持ちを口にするが、さくらは「守り番を、破らせないで」と
// 小さく衝突する。悠太は「渡す、は逃げられます。約束を盾にできます。
// 見ずに済むから」と逃げの正体を認め、さくらは「見たいのに、真実が怖いの」と
// 本音を口にする。悠太は「開けるなら、隣で見ます。重くても、一人にしません。
// 渡すなら、隣で渡します。開ける日を、二人で待ちます」と向き合い方を選び直し、
// さくらは「見るか、待つか。どちらも、一人じゃないね」と受けて、
// 地の文「一緒に開けることも、開けずに渡すことも、約束を盾にせず真実から
// 逃げずに彼女の隣に立つための手だった」で選択肢 a197 へ接続する。二つの
// 選択肢が見たいだけの押し通しと盾の逃げを引っ込めた後の具体的な手として
// 読めるようになり、trust=3 側 a198「ほんとに、いいの？開けちゃうの？」→
// a370「わたしも、怖いけど。見たい」も trust=1 側 a201「……そうだよね。
// 約束は、約束だよね」→a622「も、楽になれる」→a516「一番、平らだった」も
// 地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1252', '', '缶は二人の間にあった。開ければ、さくらが守り番として過ごした何年かを、見ることで終わらせることになる。渡せば、約束を盾にして真実を見ずに済ませ、彼女が一人で守ってきた重さを終わらせた顔だけを残すことになる。どちらも、そのままでは彼女の隣に立つ手ではなかった。', 'a1253'],
  ['a1253', '悠太', '開けたい、です', 'a1254'],
  ['a1254', '悠太', 'でも、見たいだけ', 'a1255'],
  ['a1255', '悠太', 'かもしれません', 'a1256'],
  ['a1256', 'さくら', '守り番を、', 'a1257', { face: 'serious', char: true }],
  ['a1257', 'さくら', '破らせないで', 'a1258', { face: 'serious', char: true }],
  ['a1258', '悠太', '渡す、は', 'a1259'],
  ['a1259', '悠太', '逃げられます', 'a1260'],
  ['a1260', '悠太', '約束を盾にできます', 'a1261'],
  ['a1261', '悠太', '見ずに済むから', 'a1262'],
  ['a1262', 'さくら', '見たいのに', 'a1263', { face: 'sad', char: true }],
  ['a1263', 'さくら', '真実が', 'a1264', { face: 'sad', char: true }],
  ['a1264', 'さくら', '怖いの', 'a1265', { face: 'sad', char: true }],
  ['a1265', '悠太', '開けるなら、', 'a1266'],
  ['a1266', '悠太', '隣で見ます', 'a1267'],
  ['a1267', '悠太', '重くても、', 'a1268'],
  ['a1268', '悠太', '一人にしません', 'a1269'],
  ['a1269', '悠太', '渡すなら、', 'a1270'],
  ['a1270', '悠太', '隣で渡します', 'a1271'],
  ['a1271', '悠太', '開ける日を、', 'a1272'],
  ['a1272', '悠太', '二人で待ちます', 'a1273'],
  ['a1273', 'さくら', '見るか、待つか', 'a1274', { face: 'serious', char: true }],
  ['a1274', 'さくら', 'どちらも、', 'a1275', { face: 'serious', char: true }],
  ['a1275', 'さくら', '一人じゃないね', 'a1276', { face: 'serious', char: true }],
  ['a1276', '', '一緒に開けることも、開けずに渡すことも、約束を盾にせず真実から逃げずに彼女の隣に立つための手だった。缶の蓋が、暗室の灯りを小さく返していた。', 'a197'],
];

// 判定ゲート：a207 trust>=2 で GOOD a208 / NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a878・a885（ともに jump a197、text 言えるの）、a197 の前任はこの2件のみ
for (const id of ['a878', 'a885']) {
  const p = g.scenes.find(x => x.id === id);
  if (!p || p.jump !== 'a197' || p.choice || p.branch || p.end ||
      p.name !== 'さくら' || p.text !== '言えるの') {
    throw new Error(`${id} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = [];
g.scenes.forEach(n => {
  if (n.jump === 'a197') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'a197') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'a197' || n.branch.else === 'a197')) preds.push(n.id);
});
if (preds.sort().join(',') !== 'a878,a885') {
  throw new Error(`a197 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a197');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a198' || m1.choice[1].jump !== 'a201' ||
    !m1.choice[0].set || m1.choice[0].set.trust !== 3 ||
    !m1.choice[1].set || m1.choice[1].set.trust !== 1) {
  throw new Error(`a197 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：開けていいのは a363、最後の約束 a433、守り番 a480、誰にも渡さずに a529、
// trust=3 側 a198/a370、trust=1 側 a201/a622/a516、回収 a932/a937/a1085/a1096
const checks = [
  ['a363', '開けていいのは、'], ['a433', '最後の約束。'],
  ['a480', '守り番だったの。'], ['a529', '誰にも渡さずに'],
  ['a198', 'ほんとに、いいの？'], ['a370', 'わたしも、怖いけど'],
  ['a201', '……そうだよね。'], ['a622', 'も、楽になれる'],
  ['a516', '一番、平らだった'], ['a932', '一緒に開けようって'],
  ['a937', '約束は約束だって'], ['a1085', '一緒に開けようって'],
  ['a1096', '開けずに'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['開けたい', '見たいだけ', '破らせないで', '守り番を', '約束を盾に', '見ずに済む', '真実が', '開けるなら', '渡すなら', '隣で見ます', '隣で渡します', '一人にしません', '二人で待ちます', '見るか、待つか', '盾にせず', '開ける日を', '重くても', '見たいのに', '逃げられます']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a878・a885 への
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
let hits878 = 0;
let hits885 = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a878' || id === 'a885') {
    if (id === 'a878') hits878++; else hits885++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits878 || !hits885) throw new Error(`anchor reachability: a878=${hits878} a885=${hits885}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a878').jump = 'a1252';
g.scenes.find(x => x.id === 'a885').jump = 'a1252';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a878/a885 -> a1252..a1276 -> a197 (${SCENE.length} new nodes, anchor hits a878=${hits878} a885=${hits885})`);
