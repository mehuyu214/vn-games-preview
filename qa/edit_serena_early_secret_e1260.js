// W2 質的改善：セレナ編 序盤（ベルタの「一番無難でしょう」直後、
// e620→選択肢 e50 の直前）に、見ぬふりという無難へ逃げたくなる悠太の
// すれ違いと、聞くこと／黙ることの選び直し e1260-e1287 を挿入する
// 診断（2026-12-15 13:46 ラン、現行テキスト照合）：セレナ編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは判定（書斎の鍵の
// 行方）の筋に置き換わっており、その序盤の山場候補として電話の秘密の
// 場面を再照合した。完璧な敬語の電話（e39-e462）を聞かれたセレナが
// 「……見てしまいましたわね、先生。全部。」（e42-e400）と笑い、「では、
// 秘密にしてくださいな。お願いですわ。」（e44-e323）と頼み、悠太が内心で
// 「（まるで、バレたかったみたいな笑顔だ）」（e46-e402）と思い、ベルタが
// 「判定、見て見ぬふりが一番無難でしょう。」（e47-e403）と勧めた直後に、
// 選択肢 e50「正直に聞く『なぜ隠すんですか』／何も見なかったことに
// する」へ直行していた。見ぬふりが無難で楽だという誘惑に悠太が引かれた
// ことも、聞くことが生徒を詰める教師になる怖さも、見つかってほしかった
// ような笑顔への戸惑いも描かれず、選択が好奇心か見逃しかに見えた。
// 回収 e906-e911「最初の日、なぜ隠すのかと聞いてくれた。あの正直さが、
// わたくしの嘘をほどいたの」／e912-e917「最初の日、何も見なかったことに
// してくれた。あの優しい嘘が、わたくしを守ってくれたの」、NORMAL 側
// e1036-e1052、GOOD 側 e1089-e1104「嘘のない言葉で、言えますわ」も、
// 聞くことと黙ることがどちらも嘘から目をそらさない手だと選び直した
// 場面を経ないため根拠が薄かった（「楽な嘘」「嘘をつく側」「いたくない
// の」「責めずに」「逃げないで」「目をそらさない」「楽に、なりたい」
// 「見つかってほしかった」「無難、ですか」「聞くことも、黙ることも」は
// 現行テキストに 0 件）。
// 対応：e620 の直後・選択肢 e50 の直前に同じ応接の続きとして挿入する。
// 悠太は「無難、ですか。楽に、なりたいだけかもしれません」と逃げを口に
// するが、セレナは「楽な嘘は、いりませんわ」と小さく衝突する。悠太は
// 「嘘をつく側になりたくなくて」と黙ることへの怖さを認め、セレナは
// 「わたくしも、嘘のままでいたくないの」と本音を口にする。悠太は
// 「聞くなら、責めずに聞きます。黙るなら、守るために黙ります」と
// 向き合い方を選び直し、セレナは「聞いても、黙っても、逃げないで
// くださいまし」と受けて、地の文「聞くことも、黙ることも、セレナの
// 嘘から目をそらさないための手だった」で選択肢 e50 へ接続する。二つの
// 選択肢が、無難へ逃げる気持ちを引っ込めた後の具体的な手として読める
// ようになり、honest 側 e51「なぜ、と聞きますのね。まっすぐな方ですわ」
// も silent 側 e58「……何も見てません」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1260', '', 'ベルタさんの無難という言葉が、耳に残った。見ぬふりをすれば、授業は元通りになる。だがセレナの笑顔は、見つかってほしかったようにも見えた。聞けば、生徒を詰める教師になる気がした。', 'e1261'],
  ['e1261', '悠太', '無難、ですか', 'e1262'],
  ['e1262', 'ベルタ', 'はい、先生', 'e1263'],
  ['e1263', 'ベルタ', '見ぬふりが', 'e1264'],
  ['e1264', 'ベルタ', '一番、楽です', 'e1265'],
  ['e1265', '悠太', '楽に、なりたい', 'e1266'],
  ['e1266', '悠太', 'だけかも', 'e1267'],
  ['e1267', '悠太', 'しれません', 'e1268'],
  ['e1268', 'セレナ', '先生', 'e1269', { face: 'serious', char: true }],
  ['e1269', 'セレナ', '楽な嘘は、', 'e1270', { face: 'serious', char: true }],
  ['e1270', 'セレナ', 'いりませんわ', 'e1271', { face: 'serious', char: true }],
  ['e1271', '悠太', '嘘をつく側に', 'e1272'],
  ['e1272', '悠太', 'なりたくなくて', 'e1273'],
  ['e1273', 'セレナ', 'わたくしも、', 'e1274', { face: 'sad', char: true }],
  ['e1274', 'セレナ', '嘘のままで', 'e1275', { face: 'sad', char: true }],
  ['e1275', 'セレナ', 'いたくないの', 'e1276', { face: 'sad', char: true }],
  ['e1276', '悠太', '聞くなら、', 'e1277'],
  ['e1277', '悠太', '責めずに聞きます', 'e1278'],
  ['e1278', '悠太', '黙るなら、', 'e1279'],
  ['e1279', '悠太', '守るために', 'e1280'],
  ['e1280', '悠太', '黙ります', 'e1281'],
  ['e1281', 'セレナ', '聞いても、', 'e1282', { face: 'smile', char: true }],
  ['e1282', 'セレナ', '黙っても、', 'e1283', { face: 'smile', char: true }],
  ['e1283', 'セレナ', '逃げないで', 'e1284', { face: 'smile', char: true }],
  ['e1284', 'セレナ', 'くださいまし', 'e1285', { face: 'smile', char: true }],
  ['e1285', '悠太', '逃げません', 'e1286'],
  ['e1286', 'セレナ', '……決めて、', 'e1287', { face: 'smile', char: true }],
  ['e1287', 'セレナ', '先生', 'e1288', { face: 'smile', char: true }],
  ['e1288', '', '聞くことも、黙ることも、セレナの嘘から目をそらさないための手だった。冷めるお茶の湯気の向こうで、彼女は待っていた。', 'e50'],
];

// 判定ゲート：e235 love>=4 → GOOD e236 / NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：e620（しまいますよ。）、現行 jump は e50、e50 の前任は e620 のみ
const p = g.scenes.find(x => x.id === 'e620');
if (!p || p.jump !== 'e50' || p.name !== 'ベルタ' || !(p.text || '').includes('しまいますよ。')) {
  throw new Error(`e620 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'e50').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['e620'])) {
  throw new Error(`e50 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e50');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e51' || m1.choice[1].jump !== 'e58' ||
    !m1.choice[0].set || m1.choice[0].set.honest !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.honest !== 0) {
  throw new Error(`e50 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：秘密にして e44、無難 e403、笑顔だ e402、honest 側 e51、silent 側 e58、
// 回収 e907/e910/e913/e916/e1037/e1090
const checks = [
  ['e44', '秘密にして'], ['e403', '一番無難でしょう。'], ['e402', '笑顔だ）'],
  ['e51', 'なぜ、と'], ['e58', '……何も'],
  ['e907', '隠すのかと'], ['e910', 'わたくしの'], ['e913', '見なかったことに'],
  ['e916', 'わたくしを'], ['e1037', 'なぜ隠すのかと'], ['e1090', 'なぜ隠すのかと'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['楽な嘘', '嘘をつく側', 'いたくないの', '責めずに', '逃げないで', '目をそらさない', '楽に、なりたい', '見つかってほしかった', '無難、ですか', '聞くことも、黙ることも']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e620 への全到達状態が
// 判定ゲートの前（e236・e270 とも未通過）であること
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
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e620') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`e620 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: e620=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e620').jump = 'e1260';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e620 -> e1260..e1288 -> e50 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
