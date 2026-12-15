// W2 質的改善：セレナ編 序盤（セレナ「本当ですわ。」e511 の直後、
// e511→選択肢 e115 の直前）に、義務で受ける嘘と立場を盾にする逃げへの
// すれ違いと、引き受けること／断ることの選び直し e1289-e1316 を挿入する
// 診断（2026-12-15 17:46 ラン、現行テキスト照合）：セレナ編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて一度も
// ない」と指摘する。現行テキストは判定（書斎の鍵の行方）の筋に置き換わって
// おり、その序盤の山場候補として婚約者のふりの頼みの場面を再照合した。
// セレナが「わたくしの婚約者のふりを、していただけませんか」（e111-e691）
// と頼み、悠太が内心で「（お嬢様の頼みが、毎回重すぎる……）」（e113-e471）
// と思い、セレナが「先生しか、いませんの。本当ですわ。」（e114-e511）と
// 重ねた直後に、選択肢 e115「引き受ける『やりましょう』／断る『教師の
// 立場では無理です』」へ直行していた。義務感で受ければ嘘になることも、
// 立場を盾に断れば逃げになることも描かれず、選択が即答か拒否かに見えた。
// 回収 e919-e927「あの日、やりましょうと言ってくださった。生徒のピンチ
// だからと」／e928-e935「あの日、最初は断られましたわ。教師の立場では、
// 無理だと。それでも、一回だけと、手を差し伸べてくださった」、NORMAL 側
// e1054-e1062／e1063-e1073、GOOD 側 e1106-e1111／e1112-e1118 も、
// 引き受けることと断ることがどちらも立場の影に隠れない手だと選び直した
// 場面を経ないため根拠が薄かった（「盾にできます」「盾の向こう」
// 「義務で受けたら」「義務の婚約」「逃げたいだけ」「自分の意思で」
// 「隣に立ちます」「線を引きます」「正直な線」「立場の影」「隠れず」
// 「重いです」「嘘になります」「意思の隣」は現行テキストに 0 件）。
// 対応：e511 の直後・選択肢 e115 の直前に同じ庭園の続きとして挿入する。
// 悠太は「先生しか、は重いです。義務で受けたら嘘になります」と義務で
// 受ける嘘を口にするが、セレナは「義務の婚約はいりませんわ」と小さく
// 衝突する。悠太は「断れば、立場を盾にできます。逃げたいだけ、かも
// しれません」と逃げの正体を認め、セレナは「盾の向こうへ行かないで」と
// 本音を口にする。悠太は「受けるなら、義務ではなく自分の意思で隣に
// 立ちます。断るなら、逃げずに線を引きます」と向き合い方を選び直し、
// セレナは「意思の隣か、正直な線か。どちらも、先生の言葉ですわね」と
// 受けて、地の文「引き受けることも、断ることも、立場の影に隠れず彼女の
// 隣へ立つための手だった」で選択肢 e115 へ接続する。二つの選択肢が
// 義務と逃げを引っ込めた後の具体的な手として読めるようになり、accept 側
// e116「……分かりました。やりましょう、セレナさん」→e118「生徒のピンチ
// ですから。見捨てられません」も、refuse 側 e122「それは、立場上
// できません。教師ですから」→e126「……一回だけ、ですよ。本当に一回
// だけ」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1289', '', '「先生しかいません」は重かった。義務で受ければ、嘘の婚約に嘘を重ねることになる。立場で断れば、立場の影に隠れて逃げることになる。どちらも、彼女の隣に立つ手ではなかった。', 'e1290'],
  ['e1290', '悠太', '先生しか、は', 'e1291'],
  ['e1291', '悠太', '重いです', 'e1292'],
  ['e1292', '悠太', '義務で受けたら', 'e1293'],
  ['e1293', '悠太', '嘘になります', 'e1294'],
  ['e1294', 'セレナ', '義務の婚約は', 'e1295', { face: 'serious', char: true }],
  ['e1295', 'セレナ', 'いりませんわ', 'e1296', { face: 'serious', char: true }],
  ['e1296', '悠太', '断れば、立場を', 'e1297'],
  ['e1297', '悠太', '盾にできます', 'e1298'],
  ['e1298', '悠太', '逃げたいだけ、', 'e1299'],
  ['e1299', '悠太', 'かもしれません', 'e1300'],
  ['e1300', 'セレナ', '盾の向こうへ', 'e1301', { face: 'sad', char: true }],
  ['e1301', 'セレナ', '行かないで', 'e1302', { face: 'sad', char: true }],
  ['e1302', '悠太', '受けるなら、', 'e1303'],
  ['e1303', '悠太', '義務ではなく', 'e1304'],
  ['e1304', '悠太', '自分の意思で', 'e1305'],
  ['e1305', '悠太', '隣に立ちます', 'e1306'],
  ['e1306', '悠太', '断るなら、', 'e1307'],
  ['e1307', '悠太', '逃げずに', 'e1308'],
  ['e1308', '悠太', '線を引きます', 'e1309'],
  ['e1309', 'セレナ', '意思の隣か、', 'e1310', { face: 'smile', char: true }],
  ['e1310', 'セレナ', '正直な線か', 'e1311', { face: 'smile', char: true }],
  ['e1311', 'セレナ', 'どちらも、', 'e1312', { face: 'smile', char: true }],
  ['e1312', 'セレナ', '先生の言葉', 'e1313', { face: 'smile', char: true }],
  ['e1313', 'セレナ', 'ですわね', 'e1314', { face: 'smile', char: true }],
  ['e1314', 'セレナ', '……決めて', 'e1315', { face: 'smile', char: true }],
  ['e1315', 'セレナ', 'くださいまし', 'e1316', { face: 'smile', char: true }],
  ['e1316', '', '引き受けることも、断ることも、立場の影に隠れず彼女の隣へ立つための手だった。白い砂利の上で、答えが待っていた。', 'e115'],
];

// 判定ゲート：e235 love → GOOD e236 / NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：e511（本当ですわ。）、現行 jump は e115、e115 の前任は e511 のみ
const p = g.scenes.find(x => x.id === 'e511');
if (!p || p.jump !== 'e115' || p.name !== 'セレナ' || !(p.text || '').includes('本当ですわ')) {
  throw new Error(`e511 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'e115').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['e511'])) {
  throw new Error(`e115 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e115');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e116' || m1.choice[1].jump !== 'e122' ||
    !m1.choice[0].set || m1.choice[0].set.love !== 2 || m1.choice[0].set.accept !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.accept !== 0) {
  throw new Error(`e115 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：わたくしの e111、はい e112、お嬢様の頼みが e113、先生しか e114、
// accept 側 e116、生徒のピンチ e118、refuse 側 e122、一回だけ e126、
// 回収 e920/e930/e1055/e1065/e1107/e1114
const checks = [
  ['e111', 'わたくしの'], ['e112', '……はい？'], ['e113', '（お嬢様の頼みが、'],
  ['e114', '先生しか、'], ['e116', '……分かりました。'], ['e118', '生徒のピンチ'],
  ['e122', 'それは、立場上'], ['e126', '……一回だけ'],
  ['e920', 'やりましょうと'], ['e930', '教師の立場では、'],
  ['e1055', 'やりましょうと'], ['e1065', '教師の立場では'],
  ['e1107', 'やりましょうと'], ['e1114', '一回だけと、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['盾にできます', '盾の向こう', '義務で受けたら', '義務の婚約', '逃げたいだけ', '自分の意思で', '隣に立ちます', '線を引きます', '正直な線', '立場の影', '隠れず', '重いです', '嘘になります', '意思の隣']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e511 への全到達状態が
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
  if (id === 'e511') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`e511 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: e511=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e511').jump = 'e1289';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e511 -> e1289..e1316 -> e115 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
