// W2 質的改善：美咲編 序盤（藤井「届けるのが筋」b1276 の直後、
// b1276→選択肢 b108 の直前）に、のぞく口実と仕事の影へ隠れる逃げへの
// すれ違いと、台帳を調べること／棚卸しを優先することの選び直し
// b1884-b1914 を挿入する
// 診断（2026-12-15 18:46 ラン、現行テキスト照合）：美咲編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは相沢と五年前の傘の筋に置き換わって
// おり、その序盤の山場候補としてメモの住所と台帳の場面を再照合した。
// 藤井が車に置いていったメモの住所を明かし（b105-b1360）、美咲が
// 「個人情報ですよ。勝手には……見ちゃいけないものです」（b106-b1332）と
// 止め、藤井が「忘れ物だよ、忘れ物。届けるのは、この店の仕事さ。
// 落とし物は届けるのが筋」（b107-b1276）と重ねた直後に、選択肢 b108
// 「落とし物の台帳を調べるのを手伝う／今日は棚卸しを優先する」へ
// 直行していた。台帳を開くことが五年の秘密をのぞく口実になりうることも、
// 棚卸しへ戻ることが仕事の影に隠れて後回しにする逃げになりうることも
// 描かれず、選択が好奇心か仕事優先かに見えた。
// 回収 b1603-b1611「あの日、台帳を一緒に調べてくれた。五年分の埃の
// 中から、答えが見つかった」／b1612-b1620「あの日、棚卸しを先に
// してくれた。約束どおり、後で二人で台帳を見た。仕事を守る優しさが、
// 今の答えに繋がった」、b1673-b1678「台帳は、後回しだった。でも
// あの日と、傘の手紙が、背中を押した」、b1659-b1666「全部、寄り添って
// くれたね。あの日も、台帳も、傘も」も、調べることと棚卸しを先に
// することがどちらも仕事の影に隠れず彼女の隣に立つ手だと選び直した
// 場面を経ないため根拠が薄かった（「のぞく口実」「口実かも」「筋だけで」
// 「私の五年を」「仕事の影」「隠れられる」「一人で待つ」「届けるため」
// 「隣で埃」「後で必ず」「逃げじゃない」「隣か、約束か」は現行テキストに
// 0 件）。
// 対応：b1276 の直後・選択肢 b108 の直前に同じ店内の続きとして挿入する。
// 悠太は「調べたい、です。でも、のぞく口実かも、しれません」と好奇心を
// 口にするが、美咲は「筋、だけで私の五年を見ないで」と小さく衝突する。
// 悠太は「棚卸し、は楽なんです。仕事の影に隠れられる」と逃げの正体を
// 認め、美咲は「後回し、は一人で待つみたいで」と本音を口にする。
// 悠太は「調べるなら、届けるためだけに、隣で埃をかぶります。棚卸し
// なら、後で必ず二人で、約束します」と向き合い方を選び直し、美咲は
// 「隣か、約束か。どちらも、逃げじゃないんだね」と受けて、地の文
// 「台帳を調べることも、棚卸しを先にすることも、仕事の影に隠れず
// 彼女の隣に立つための手だった」で選択肢 b108 へ接続する。二つの
// 選択肢が口実と逃げを引っ込めた後の具体的な手として読めるようになり、
// s2 側 b109「バックヤードの最下段。五年分の落とし物台帳は、埃を
// かぶって眠っていた」も、棚卸し側 b116「台帳、埃だらけですね。
// 棚卸しの後で見ましょう、二人で。今日は仕事が先です」→b117「棚卸しが
// 終わったら、二人で見よう。約束ね。逃げちゃ駄目だよ」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b1884', '', '藤井さんの「筋」は正しかった。だが、筋だけでは足りなかった。台帳を開けば、五年の秘密をのぞく口実になる。棚卸しへ戻れば、仕事の影に隠れて後回しにする逃げになる。どちらも、美咲さんの隣に立つ手ではなかった。', 'b1885'],
  ['b1885', '悠太', '調べたい、です', 'b1886'],
  ['b1886', '悠太', 'でも、のぞく', 'b1887'],
  ['b1887', '悠太', '口実かも、', 'b1888'],
  ['b1888', '悠太', 'しれません', 'b1889'],
  ['b1889', '美咲', '筋、だけで', 'b1890', { face: 'serious', char: true }],
  ['b1890', '美咲', '私の五年を', 'b1891', { face: 'serious', char: true }],
  ['b1891', '美咲', '見ないで', 'b1892', { face: 'serious', char: true }],
  ['b1892', '悠太', '棚卸し、は', 'b1893'],
  ['b1893', '悠太', '楽なんです', 'b1894'],
  ['b1894', '悠太', '仕事の影に', 'b1895'],
  ['b1895', '悠太', '隠れられる', 'b1896'],
  ['b1896', '美咲', '後回し、は', 'b1897', { face: 'sad', char: true }],
  ['b1897', '美咲', '一人で待つ', 'b1898', { face: 'sad', char: true }],
  ['b1898', '美咲', 'みたいで', 'b1899', { face: 'sad', char: true }],
  ['b1899', '悠太', '調べるなら、', 'b1900'],
  ['b1900', '悠太', '届けるため', 'b1901'],
  ['b1901', '悠太', 'だけに、', 'b1902'],
  ['b1902', '悠太', '隣で埃を', 'b1903'],
  ['b1903', '悠太', 'かぶります', 'b1904'],
  ['b1904', '悠太', '棚卸しなら、', 'b1905'],
  ['b1905', '悠太', '後で必ず', 'b1906'],
  ['b1906', '悠太', '二人で、', 'b1907'],
  ['b1907', '悠太', '約束します', 'b1908'],
  ['b1908', '美咲', '隣か、約束か', 'b1909', { face: 'smile', char: true }],
  ['b1909', '美咲', 'どちらも、', 'b1910', { face: 'smile', char: true }],
  ['b1910', '美咲', '逃げじゃない', 'b1911', { face: 'smile', char: true }],
  ['b1911', '美咲', 'んだね', 'b1912', { face: 'smile', char: true }],
  ['b1912', '美咲', '……決めて', 'b1913', { face: 'smile', char: true }],
  ['b1913', '美咲', '悠太くん', 'b1914', { face: 'smile', char: true }],
  ['b1914', '', '台帳を調べることも、棚卸しを先にすることも、仕事の影に隠れず彼女の隣に立つための手だった。閉店前の店で、答えが待っていた。', 'b108'],
];

// 判定ゲート：b213-b217 の複合で GOOD b218 / NORMAL b245
const gateChecks = [
  ['b213', 's1', 'b214', 'b216'], ['b214', 's2', 'b218', 'b215'],
  ['b215', 's3', 'b218', 'b245'], ['b216', 's2', 'b217', 'b245'],
  ['b217', 's3', 'b218', 'b245'],
];
for (const [id, flag, then, els] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点：b1276（届けるのが筋）、現行 jump は b108、b108 の前任は b1276 のみ
const p = g.scenes.find(x => x.id === 'b1276');
if (!p || p.jump !== 'b108' || p.name !== '藤井' || !(p.text || '').includes('届けるのが筋')) {
  throw new Error(`b1276 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'b108').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b1276'])) {
  throw new Error(`b108 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b108');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'b109' || m1.choice[1].jump !== 'b116' ||
    !m1.choice[0].set || m1.choice[0].set.s2 !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.s2 !== 0) {
  throw new Error(`b108 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：メモの住所 b1360、勝手には b407、忘れ物だよ b107、落とし物は b408、
// s2 側 b109、棚卸し側 b116/b117/逃げちゃ駄目 b1183、
// 回収 b1603/b1612/b1673/b1662
const checks = [
  ['b1360', 'メモの住所。'], ['b407', '勝手には……'], ['b107', '忘れ物だよ'],
  ['b408', '落とし物は'], ['b109', 'バックヤードの最下段'],
  ['b116', '台帳、'], ['b117', 'うん。棚卸しが'], ['b1183', '逃げちゃ駄目だよ'],
  ['b1603', 'あの日、台帳を'], ['b1612', 'あの日、棚卸しを'],
  ['b1673', '台帳は、'], ['b1662', 'あの日も、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['のぞく口実', '口実かも', '筋だけで', '私の五年を', '仕事の影', '隠れられる', '一人で待つ', '届けるため', '隣で埃', '後で必ず', '逃げじゃない', '隣か、約束か']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1276 への全到達状態が
// 判定ゲートの前（b218・b245 とも未通過）であること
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
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1276') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`b1276 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1276=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1276').jump = 'b1884';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1276 -> b1884..b1914 -> b108 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
