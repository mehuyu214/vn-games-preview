// W2 質的改善：セレナ編 中盤（判定前夜、e911/e917→選択肢 e226 の直前）に
// 「無難に返せば楽だ」という悠太の逃げへの小さなすれ違いと、
// 自分の言葉で向き合う選び直し e1235-e1259 を挿入する
// 診断（2026-12-15 08:46 ラン、現行テキスト照合）：セレナ編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは判定（書斎の鍵の行方）
// の筋に置き換わっている。その中盤の山場候補として、満了日前夜にセレナが
// 「明日、わたくしは判定しますわ。覚悟を。」（e224/e555/e444）と告げ、
// honest 回収で「あの正直さが、わたくしの嘘をほどいたの。」（e911）／
// 「あの優しい嘘が、わたくしを守ってくれたの。」（e917）と言った直後に、
// 選択肢 e226「約束する『嘘なしで向き合います』／無難に返す
// 『よろしくお願いします』」へ直行していた。明日の判定が怖くて無難な
// 教師の言葉に逃げたくなる悠太の気持ちも、セレナが無難な言葉ではなく
// 悠太自身の言葉を求めるすれ違いも描かれず、選択の重みが薄かった
// （「怖くて」「教師の言葉」「あなたの言葉で」「楽になりたくて」は現行
// テキストに 0 件）。NORMAL 側 e1002「無難に返した。あの一言が、今日の
// 保留を決めた」の回収も、前夜に無難へ逃げたくなった場面を経ないため
// 唐突だった。対応：e911/e917 の直後・選択肢 e226 の直前に同じ夜の
// 続きとして挿入する。悠太は「明日が、怖くて。無難に、返したくなります」
// と逃げを口にするが、セレナは「教師の言葉は、いりませんわ」と小さく
// 衝突する。悠太は「楽になりたくて、言いました」と認め、セレナは
// 「嘘なしでも、無難でも、あなたの言葉で」と向き合い方を自分の言葉で
// 選び直す。悠太は「分かりました。自分の言葉で、向き合います」と受け、
// 地の文「約束も、無難も、選ぶのは俺だった」で選択肢 e226 へ接続する。
// 二つの選択肢が、逃げを認めた後の具体的な手として読めるようになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1235', '', 'セレナの言葉に、俺はすぐ答えられなかった。明日の判定が、頭の中で鳴り続けていた。', 'e1236'],
  ['e1236', '悠太', '明日が、怖くて', 'e1237'],
  ['e1237', '悠太', '無難に、返したく', 'e1238'],
  ['e1238', '悠太', 'なります', 'e1239'],
  ['e1239', 'セレナ', '悠太、', 'e1240', { face: 'serious', char: true }],
  ['e1240', 'セレナ', '教師の言葉は', 'e1241', { face: 'serious', char: true }],
  ['e1241', 'セレナ', 'いりませんわ', 'e1242', { face: 'serious', char: true }],
  ['e1242', '悠太', '……ごめんなさい', 'e1243'],
  ['e1243', '悠太', '楽になりたくて', 'e1244'],
  ['e1244', '悠太', '言いました', 'e1245'],
  ['e1245', 'セレナ', '怖いのは、', 'e1246', { face: 'sad', char: true }],
  ['e1246', 'セレナ', 'わたくしもですわ', 'e1247', { face: 'sad', char: true }],
  ['e1247', 'セレナ', 'でも、判定は', 'e1248', { face: 'serious', char: true }],
  ['e1248', 'セレナ', '言葉で決めますの', 'e1249', { face: 'serious', char: true }],
  ['e1249', '悠太', '分かりました', 'e1250'],
  ['e1250', '悠太', '自分の言葉で', 'e1251'],
  ['e1251', '悠太', '向き合います', 'e1252'],
  ['e1252', 'セレナ', '嘘なしでも、', 'e1253', { face: 'serious', char: true }],
  ['e1253', 'セレナ', '無難でも、', 'e1254', { face: 'serious', char: true }],
  ['e1254', 'セレナ', 'あなたの言葉で', 'e1255', { face: 'smile', char: true }],
  ['e1255', 'セレナ', '聞かせて', 'e1256', { face: 'smile', char: true }],
  ['e1256', '悠太', 'はい。明日、', 'e1257'],
  ['e1257', '悠太', '自分の言葉で', 'e1258'],
  ['e1258', 'セレナ', '……ええ、覚悟を', 'e1259', { face: 'smile', char: true }],
  ['e1259', '', '約束も、無難も、選ぶのは俺だった。逃げたくなった気持ちごと、明日へ持っていく。', 'e226'],
];

// 判定ゲート：e235 love>=4 → e236(GOOD) / e270(NORMAL)
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：e911（嘘をほどいたの。）/ e917（守ってくれたの。）、現行 jump は e226
for (const [pid, frag] of [['e911', '嘘をほどいた'], ['e917', '守ってくれた']]) {
  const p = g.scenes.find(x => x.id === pid);
  if (!p || p.jump !== 'e226' || p.name !== 'セレナ' || !(p.text || '').includes(frag)) {
    throw new Error(`${pid} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = g.scenes.filter(n => n.jump === 'e226').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['e911', 'e917'])) {
  throw new Error(`e226 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e226');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e227' || m1.choice[1].jump !== 'e231') {
  throw new Error(`e226 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：判定の予告 e224、約束側 e227・無難側 e231、NORMAL 回収 e1002
const e224 = g.scenes.find(x => x.id === 'e224');
if (!e224 || !(e224.text || '').includes('明日、わたくしは')) {
  throw new Error(`e224 mismatch: ${JSON.stringify(e224)}`);
}
const e1002 = g.scenes.find(x => x.id === 'e1002');
if (!e1002 || !(e1002.text || '').includes('無難に返した')) {
  throw new Error(`e1002 mismatch: ${JSON.stringify(e1002)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const p of ['怖くて', '教師の言葉', 'あなたの言葉で', '楽になりたくて']) {
  if (g.scenes.some(n => (n.text || '').includes(p))) throw new Error(`unexpected existing text: ${p}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e911/e917 への全到達状態が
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
  if (id === 'e911' || id === 'e917') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: e911/e917=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e911').jump = 'e1235';
g.scenes.find(x => x.id === 'e917').jump = 'e1235';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e911/e917 -> e1235..e1259 -> e226 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
