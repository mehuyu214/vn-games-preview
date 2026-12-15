// W2 質的改善：優奈編 序盤（悠太の内心「行動が正直な人だ）」直後、
// d869→選択肢 d60 の直前）に、「一緒に」が横取りに、「任せる」が逃げに
// なりかねないというすれ違いと、一緒に届けること／判断を任せることの
// 選び直し d1869-d1897 を挿入する
// 診断（2026-12-15 16:46 ラン、現行テキスト照合）：優奈編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて一度も
// ない」と指摘する。現行テキストは半世紀届かなかった祖母の手紙を園田へ
// 届ける筋に置き換わっており、その序盤の山場候補として目録に無い本の
// 場面を再照合した。優奈が「規則では、未登録の資料は廃棄処分なんです。
// 見つかれば、あの本は捨てられてしまいます」（d56-d1473）と明かし、
// 悠太が「じゃあ優奈さんは、廃棄から守ってたんですね、あの本を。
// 修理の名目で、ずっと」（d57-d1401）と言い、優奈が「……わたしは、
// 直していただけです。本当に、それだけ。守るだなんて、大それたことは」
// （d58-d1059）と否定し、悠太が内心で「（直す、と守る。彼女の中では、
// きっと同じことだ。言葉にしない分、行動が正直な人だ）」（d59-d869）と
// 思った直後に、選択肢 d60「『一緒に届けましょう』と言う／『優奈さんの
// 判断に任せます』と言う」へ直行していた。「一緒に」が彼女が一人で
// 直してきた何年かの決断を横取りすることと紙一重であることも、
// 「任せる」が決断の重さを彼女一人へ戻す逃げと表裏であることも
// 描かれず、選択が同行か委任かに見えた。回収 d1543-d1549「あの日、
// 一緒に届けようと言ってくれた。一人で抱えなくていいんだって、
// 思えたの」／d1550-d1556「あの日、判断に任せると言ってくれた。
// 任されたから、わたしは自分で決められたの」、NORMAL 側
// d1616-d1621／d1622-d1627、GOOD 側 d1679-d1683／d1684-d1688 も、
// 一緒に届けることと判断を任せることがどちらも彼女の決める手を奪わずに
// 隣へ立つ手だと選び直した場面を経ないため根拠が薄かった（「横取り」
// 「一人へ戻す」「重さの半分」「隣で持つ」「隣で待つ」「決める手は」
// 「手のままで」「怖くないです」「隣へ立つ」「決める手を」
// 「楽なんです」「言いたいです」は現行テキストに 0 件）。
// 対応：d869 の直後・選択肢 d60 の直前に同じ書庫の続きとして挿入する。
// 悠太は「一緒に、と言いたいです。でも、横取りみたいで」と横取りへの
// 恐れを口にするが、優奈は「横取り、ですか。わたしの、決めること？」と
// 小さく衝突する。悠太は「任せる、は楽なんです。決断を一人へ戻すから」と
// 逃げの正体を認め、優奈は「一人へ、戻す。ずっと、一人で直してきたのに」
// と本音を口にする。悠太は「決める手は優奈さんの手のままで。一緒に、は
// 重さの半分を隣で持つこと。任せる、は隣で待つこと」と向き合い方を
// 選び直し、優奈は「隣で、ですね。それなら、怖くないです」と受けて、
// 地の文「一緒に届けることも、判断を任せることも、彼女の決める手を
// 奪わずに隣へ立つための手だった」で選択肢 d60 へ接続する。二つの
// 選択肢が、横取りと逃げを引っ込めた後の具体的な手として読めるように
// なり、together 側 d61「一緒に……ですか、悠太さんも一緒に」→
// d62「一人で抱えるから重いんです。荷物は分けるものです」も、
// leave 側 d64「任せる、だなんて……それは、少しずるいです」→
// d65「決めるのは、ずっと直してきた人だと思うんです。俺は、その決断に
// 付き合います」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1869', '', '「直すと守るは同じだ」と言えば、彼女が一人で直してきた何年かを、俺の言葉で横取りしてしまう気がした。「任せる」と言えば、決断の重さを彼女一人へ戻す逃げになる。どちらも、彼女の隣に立つ手ではなかった。', 'd1870'],
  ['d1870', '悠太', '一緒に、と', 'd1871'],
  ['d1871', '悠太', '言いたいです', 'd1872'],
  ['d1872', '悠太', 'でも、横取り', 'd1873'],
  ['d1873', '悠太', 'みたいで', 'd1874'],
  ['d1874', '優奈', '横取り、ですか', 'd1875', { face: 'serious', char: true }],
  ['d1875', '優奈', 'わたしの、', 'd1876', { face: 'serious', char: true }],
  ['d1876', '優奈', '決めること？', 'd1877', { face: 'serious', char: true }],
  ['d1877', '悠太', '任せる、は', 'd1878'],
  ['d1878', '悠太', '楽なんです', 'd1879'],
  ['d1879', '悠太', '決断を', 'd1880'],
  ['d1880', '悠太', '一人へ戻す', 'd1881'],
  ['d1881', '優奈', '一人へ、戻す', 'd1882', { face: 'sad', char: true }],
  ['d1882', '優奈', 'ずっと、一人で', 'd1883', { face: 'sad', char: true }],
  ['d1883', '優奈', '直してきたのに', 'd1884', { face: 'sad', char: true }],
  ['d1884', '悠太', '決める手は', 'd1885'],
  ['d1885', '悠太', '優奈さんの', 'd1886'],
  ['d1886', '悠太', '手のままで', 'd1887'],
  ['d1887', '悠太', '一緒に、は', 'd1888'],
  ['d1888', '悠太', '重さの半分を', 'd1889'],
  ['d1889', '悠太', '隣で持つこと', 'd1890'],
  ['d1890', '悠太', '任せる、は', 'd1891'],
  ['d1891', '悠太', '隣で待つこと', 'd1892'],
  ['d1892', '優奈', '隣で、ですね', 'd1893', { face: 'smile', char: true }],
  ['d1893', '優奈', 'それなら、', 'd1894', { face: 'smile', char: true }],
  ['d1894', '優奈', '怖くないです', 'd1895', { face: 'smile', char: true }],
  ['d1895', '優奈', '……決めて、', 'd1896', { face: 'smile', char: true }],
  ['d1896', '優奈', '悠太さん', 'd1897', { face: 'smile', char: true }],
  ['d1897', '', '一緒に届けることも、判断を任せることも、彼女の決める手を奪わずに隣へ立つための手だった。修理台の本が、静かに答えを待っていた。', 'd60'],
];

// 判定ゲート：d235 courage → GOOD d236 / NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：d869（行動が正直な人だ））、現行 jump は d60、d60 の前任は d869 のみ
const p = g.scenes.find(x => x.id === 'd869');
if (!p || p.jump !== 'd60' || p.name !== '悠太' || !(p.text || '').includes('行動が正直な人だ）')) {
  throw new Error(`d869 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'd60').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['d869'])) {
  throw new Error(`d60 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd60');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'd61' || m1.choice[1].jump !== 'd64' ||
    !m1.choice[0].set || m1.choice[0].set.courage !== 2 || m1.choice[0].set.together !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.together !== 0) {
  throw new Error(`d60 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：規則では d56、じゃあ優奈さんは d57、わたしは d58、直すと守る d59、
// together 側 d61、leave 側 d64、決めるのは d65、
// 回収 d1544/d1551/d1616/d1622/d1679/d1684
const checks = [
  ['d56', '規則では、'], ['d57', 'じゃあ優奈さんは、'], ['d58', '……わたしは、'],
  ['d59', '（直す、と守る。'], ['d61', '一緒に……ですか、'], ['d64', '任せる、'],
  ['d65', '決めるのは、'], ['d1544', '一緒に届けようと'], ['d1551', '判断に任せると'],
  ['d1616', '一緒に届けようと'], ['d1622', '判断に任せると'],
  ['d1679', 'あの日、一緒に'], ['d1684', 'あの日、判断は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['横取り', '一人へ戻す', '重さの半分', '隣で持つ', '隣で待つ', '決める手は', '手のままで', '怖くないです', '隣へ立つ', '決める手を', '楽なんです', '言いたいです']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d869 への全到達状態が
// 判定ゲートの前（d236・d271 とも未通過）であること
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
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd869') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`d869 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: d869=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd869').jump = 'd1869';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d869 -> d1869..d1897 -> d60 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
