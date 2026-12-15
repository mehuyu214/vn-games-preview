// W2 質的改善：桜編 中盤（a486→選択肢 a135 の直前）に、
// 知りたいだけの踏み込みと見なかったふりの楽さへのすれ違いと、
// 声をかけること／帰ることの選び直し a1204-a1227 を挿入する
// 診断（2026-12-15 20:46 ラン、現行テキスト照合）：桜編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは個展中止と祖父のフィルム缶の筋に
// 置き換わっており、その中盤の山場候補として雨の夜に缶を移す場面を
// 再照合した。さくらが閉店後の店で缶を持ち出し「ここなら、誰も」
// （a133-a560）と置き、悠太が内心で「（あの缶を、移してるのか）」
// （a134-a561）「（声をかけるか、このまま帰るか）」（a347-a486）と
// 思った直後に、選択肢 a135「声をかける／見なかったことにして帰る」へ
// 直行していた。声をかけることが彼女が選んだ夜の静けさを奪い、缶の中身を
// 知りたいだけの踏み込みと紙一重であることも、帰ることが見てしまった
// 夜を明日の朝まで嘘のままにする楽さと表裏であることも描かれず、
// 選択が介入か無関心かに見えた。
// 回収 a887-a893「あの雨の夜、声をかけてくれたよね。缶を持った私に、
// 逃げなかった。だから、話せる」／a894-a900「あの雨の夜、気づいてたよ。
// 裏口の影、悠太だって。待ってくれた。だから、話せる」、NORMAL 側
// a1008-a1015／a1016-a1023、GOOD 側 a1040-a1046／a1047-a1053 も、
// 声をかけることと帰ることがどちらも見てしまった夜から逃げない手だと
// 選び直した場面を経ないため根拠が薄かった（「知りたいだけ」
// 「夜の静けさ」「見てしまった」「明日の朝」「嘘のまま」「震える手」
// 「昼の顔で待つ」「声をかけたい」「帰るのは楽」「一人で平気」
// 「震えていた」は現行テキストに 0 件）。
// 対応：a486 の直後・選択肢 a135 の直前に同じ裏口の続きとして挿入する。
// さくらは悠太に気づいていない（a132）ため、彼女との対話ではなく
// 悠太の内心と、気づかないままの彼女の独り言で構成する。悠太は
// 「（声をかけたい。でも、缶の中身を知りたいだけかもしれない）」と
// 踏み込みへの恐れを口にし、さくらは「……大丈夫。一人で、平気」と
// 独り言を置くが、缶を持つ手は小さく震えている。悠太は「（帰るのは、
// 楽だ。見なかったふりで、明日の朝を迎えられる）」と逃げの正体を認め、
// さくらは「おじいちゃん、ごめんね」と本音を漏らす。悠太は「（声を
// かけるなら、缶じゃなく、震える手の隣に立つ。帰るなら、昼の顔で待つ。
// 明日、必ず）」と向き合い方を選び直し、さくらが「……うん。ここなら、
// 大丈夫」と缶を置いて、地の文「声をかけることも、帰ることも、
// 見てしまった夜から逃げずに彼女の隣に立つための手だった」で
// 選択肢 a135 へ接続する。二つの選択肢が踏み込みと逃げを引っ込めた後の
// 具体的な手として読めるようになり、saw=1 側 a137「傘、忘れてな」→
// a618「……その缶は」も saw=0 側 a312「問い詰めるのは、昼の顔でやる」も
// 地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1204', '', '傘を取りに戻っただけだった。声をかければ、彼女が選んだ夜の静けさを奪う。缶の中身を知りたいだけかもしれない。帰れば、見てしまったことを明日の朝まで嘘のままにする。どちらも、彼女の隣に立つ手ではなかった。', 'a1205'],
  ['a1205', '悠太', '（声をかけたい', 'a1206'],
  ['a1206', '悠太', 'でも、缶の中身を', 'a1207'],
  ['a1207', '悠太', '知りたいだけかも', 'a1208'],
  ['a1208', '悠太', 'しれない）', 'a1209'],
  ['a1209', 'さくら', '……大丈夫', 'a1210', { face: 'sad', char: true }],
  ['a1210', 'さくら', '一人で、平気', 'a1211', { face: 'sad', char: true }],
  ['a1211', '', '缶を持つ彼女の手は、小さく震えていた。平気なはずが、なかった。', 'a1212'],
  ['a1212', '悠太', '（帰るのは、楽だ', 'a1213'],
  ['a1213', '悠太', '見なかったふりで', 'a1214'],
  ['a1214', '悠太', '明日の朝を', 'a1215'],
  ['a1215', '悠太', '迎えられる）', 'a1216'],
  ['a1216', 'さくら', 'おじいちゃん、', 'a1217', { face: 'sad', char: true }],
  ['a1217', 'さくら', 'ごめんね', 'a1218', { face: 'sad', char: true }],
  ['a1218', '悠太', '（声をかけるなら', 'a1219'],
  ['a1219', '悠太', '缶じゃなく、', 'a1220'],
  ['a1220', '悠太', '震える手の', 'a1221'],
  ['a1221', '悠太', '隣に立つ', 'a1222'],
  ['a1222', '悠太', '帰るなら、', 'a1223'],
  ['a1223', '悠太', '昼の顔で待つ', 'a1224'],
  ['a1224', '悠太', '明日、必ず）', 'a1225'],
  ['a1225', 'さくら', '……うん', 'a1226', { face: 'serious', char: true }],
  ['a1226', 'さくら', 'ここなら、大丈夫', 'a1227', { face: 'serious', char: true }],
  ['a1227', '', '声をかけることも、帰ることも、見てしまった夜から逃げずに彼女の隣に立つための手だった。裏口の明かりの中で、答えが待っていた。', 'a135'],
];

// 判定ゲート：a207 trust>=2 で GOOD a208 / NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a486（現行 jump は a135）、a135 の前任は a486 のみ
const p = g.scenes.find(x => x.id === 'a486');
if (!p || p.jump !== 'a135' || p.name !== '悠太' || !(p.text || '').includes('このまま帰るか')) {
  throw new Error(`a486 mismatch: ${JSON.stringify(p)}`);
}
const preds = [];
g.scenes.forEach(n => {
  if (n.jump === 'a135') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'a135') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'a135' || n.branch.else === 'a135')) preds.push(n.id);
});
if (JSON.stringify(preds) !== JSON.stringify(['a486'])) {
  throw new Error(`a135 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a135');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a136' || m1.choice[1].jump !== 'a142' ||
    !m1.choice[0].set || m1.choice[0].set.saw !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.saw !== 0) {
  throw new Error(`a135 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：気づいていない a132、ここなら誰も a560、声をかけるか a347、
// saw=1 側 a137/a618、saw=0 側 a312、回収 a887/a894/a1008/a1016/a1040/a1047
const checks = [
  ['a132', '気づいていない'], ['a560', 'ここなら、誰も'],
  ['a347', '声をかけるか'], ['a137', '傘、忘れてな'],
  ['a618', 'その缶は'], ['a312', '問い詰めるのは'],
  ['a887', 'あの雨の夜'], ['a894', 'あの雨の夜'],
  ['a1008', 'あの夜'], ['a1016', 'あの夜'],
  ['a1040', 'あの雨の夜'], ['a1047', 'あの雨の夜'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['知りたいだけ', '夜の静けさ', '見てしまった', '明日の朝', '嘘のまま', '震える手', '昼の顔で待つ', '声をかけたい', '帰るのは楽', '一人で平気', '震えていた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a486 への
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
  if (id === 'a486') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`a486 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a486=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a486').jump = 'a1204';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a486 -> a1204..a1227 -> a135 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
