// W2 質的改善：桜編 序盤（藤堂への嘘の直後、a681→選択肢 a49 の直前）に
// 「なんでもない」と閉じたさくらへの小さなすれ違いと、
// 聞くこと／待つことの選び直し a1177-a1203 を挿入する
// 診断（2026-12-15 09:46 ラン、現行テキスト照合）：桜編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「誤解・対立・第三者と
// いった揺さぶりの装置が一切ない」と指摘する。現行テキストは藤堂と
// フィルムの筋に置き換わっている。その序盤の山場候補として、さくらが
// 藤堂に「一本も、残っていません」（a39/a553）と嘘をつき、悠太が内心で
// 「嘘の顔だ」「さくらは嘘がつけない」（a40-a775）と見抜き、ミキに
// 「顔こわばってるよ？」（a46/a601）と指摘されても「大丈夫。
// なんでもないよ」（a47/a693）と閉じ、悠太が内心で「（なんでもない、
// が一番なんでもなくない）」（a48-a681）と思った直後に、選択肢 a49
// 「今の嘘、どういうことか聞く／今は聞かず、様子を見る」へ直行していた。
// 悠太が答えを詰め寄りたくなった衝動も、さくらが「なんでもない」と
// 閉じたことへのすれ違いも描かれず、選択がただの情報収集か放置に
// 見えた。後の回収 a857「逃げずに、向き合ってくれた」／a864「何も
// 言わず、隣にいてくれた」、a960「嘘を聞かれた日、怖かった。でも
// 逃げなかったね」／a966「信じて、隣にいたね」も、聞くことと待つ
// ことがどちらも彼女を置いていかない手だと選び直した場面を経ないため
// 根拠が薄かった（「詰めないで」「置いていかれる」「責めないで」
// 「見ないふり」「怖くて」「逃げもしない」は現行テキストに 0 件）。
// 対応：a681 の直後・選択肢 a49 の直前に同じ写真館の続きとして挿入
// する。悠太は「なんでもなく、ないだろ」と呼び止めるが、さくらは
// 「悠太、詰めないで。今、答えられないの」と小さく衝突する。悠太は
// 「怖くて、言った。置いていかれる気がして」と衝動の正体を認め、
// さくらは「聞くなら、責めないで聞いて。待つなら、見ないふりじゃなく
// 隣にいて」と向き合い方を自分の言葉で選び直す。悠太は「責めない。
// 逃げもしない」と受け、地の文「聞くことも、待つことも、さくらを
// 置いていかないための手だった」で選択肢 a49 へ接続する。二つの
// 選択肢が、詰め寄りを引っ込めた後の具体的な手として読めるように
// なり、ask 側 a50「……え。今の、嘘に見えた？」の驚き（藤堂への嘘
// そのものを見抜かれた驚き）も、wait 側 a55「（今聞いても、答えない
// 顔だ）」の判断も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1177', '', '暗室へ向かうさくらの背中が、まだ固かった。俺は、呼び止めずにいられなかった。', 'a1178'],
  ['a1178', '悠太', 'さくら、', 'a1179'],
  ['a1179', '悠太', 'なんでもなく', 'a1180'],
  ['a1180', '悠太', 'ないだろ', 'a1181'],
  ['a1181', 'さくら', '……悠太、', 'a1182', { face: 'serious', char: true }],
  ['a1182', 'さくら', '詰めないで', 'a1183', { face: 'serious', char: true }],
  ['a1183', 'さくら', '今、答えられ', 'a1184', { face: 'serious', char: true }],
  ['a1184', 'さくら', 'ないの', 'a1185', { face: 'sad', char: true }],
  ['a1185', '悠太', '……ごめん', 'a1186'],
  ['a1186', '悠太', '怖くて、', 'a1187'],
  ['a1187', '悠太', '言った', 'a1188'],
  ['a1188', '悠太', '置いていかれる', 'a1189'],
  ['a1189', '悠太', '気がして', 'a1190'],
  ['a1190', 'さくら', '置いていかない', 'a1191', { face: 'sad', char: true }],
  ['a1191', 'さくら', 'よ。ただ、', 'a1192', { face: 'sad', char: true }],
  ['a1192', 'さくら', '聞くなら、', 'a1193', { face: 'serious', char: true }],
  ['a1193', 'さくら', '責めないで', 'a1194', { face: 'serious', char: true }],
  ['a1194', 'さくら', '聞いて', 'a1195', { face: 'serious', char: true }],
  ['a1195', 'さくら', '待つなら、', 'a1196', { face: 'serious', char: true }],
  ['a1196', 'さくら', '見ないふり', 'a1197', { face: 'serious', char: true }],
  ['a1197', 'さくら', 'じゃなく', 'a1198', { face: 'serious', char: true }],
  ['a1198', 'さくら', '隣にいて', 'a1199', { face: 'smile', char: true }],
  ['a1199', '悠太', '……分かった', 'a1200'],
  ['a1200', '悠太', '責めない。', 'a1201'],
  ['a1201', '悠太', '逃げもしない', 'a1202'],
  ['a1202', 'さくら', '……うん', 'a1203', { face: 'smile', char: true }],
  ['a1203', '', '聞くことも、待つことも、さくらを置いていかないための手だった。俺は、どちらかを選ばなければならなかった。', 'a49'],
];

// 判定ゲート：a207 trust>=2 → a208(GOOD) / a277(NORMAL)
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a681（なくない））、現行 jump は a49、a49 の前任は a681 のみ
const p = g.scenes.find(x => x.id === 'a681');
if (!p || p.jump !== 'a49' || p.name !== '悠太' || !(p.text || '').includes('なくない')) {
  throw new Error(`a681 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'a49').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['a681'])) {
  throw new Error(`a49 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a49');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a50' || m1.choice[1].jump !== 'a55') {
  throw new Error(`a49 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：藤堂への嘘 a553、内心 a449、ミキの指摘 a601、なんでもない a693、
// ask 側 a50、wait 側 a55、回収 a857/a864/a960/a966
const checks = [
  ['a553', '残っていません'], ['a449', '今のは、'], ['a601', 'こわばってる'],
  ['a693', 'なんでもないよ'], ['a602', '嘘に見えた'], ['a55', '今聞いても'],
  ['a859', '逃げずに、'], ['a867', '隣にいてくれた'], ['a961', '怖かった'],
  ['a968', '信じて、隣に'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['詰めないで', '置いていかれる', '責めないで', '見ないふり', '怖くて', '逃げもしない']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a681 への全到達状態が
// 判定ゲートの前（a208・a277 とも未通過）であること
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
  if (id === 'a681') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`a681 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a681=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a681').jump = 'a1177';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a681 -> a1177..a1203 -> a49 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
