// W2 質的改善：美咲編 序盤（美咲の「……お願いだから」直後、
// b480→選択肢 b67 の直前）に、知りたいだけという悠太の好奇心への
// すれ違いと、聞くこと／黙ることの選び直し b1855-b1883 を挿入する
// 診断（2026-12-15 14:46 ラン、現行テキスト照合）：美咲編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは相沢と五年前の傘の
// 筋に置き換わっており、その序盤の山場候補として内緒の頼みの場面を
// 再照合した。店長が「本人の口から聞きな、それが筋さ」（b542-b952）と
// 言い、美咲が「今夜のことは、内緒ね。誰にも言わないで」（b798-b312）と
// 頼み、悠太が「俺、何も分かってないですよ。傘と、雨と、五年と」
// （b597-b448）とこぼし、美咲が「……全部。傘のことも、あの人のことも、
// 今夜の全部。……お願いだから」（b66-b480）と重ねた直後に、選択肢
// b67「美咲に、傘のことを聞いてみる／何も聞かず、夜勤を続ける」へ
// 直行していた。聞きたい気持ちが五年の秘密をのぞく好奇心や同情と紙一重
// であることも、聞かずにいることが彼女の外に置いていかれる怖さと表裏で
// あることも描かれず、選択が質問か放置かに見えた。回収 b1561-b1567
// 「傘のこと聞いてくれたよね。……でも、聞いてくれたから、今言える」／
// b1568-b1574「何も聞かずにいてくれたね。沈黙を、守ってくれたから。
// だから今、自分の言葉で言える」、NORMAL 側 b1685-b1693／b1694-b1702 も、
// 聞くことと黙ることがどちらも彼女の沈黙を守る手だと選び直した場面を
// 経ないため根拠が薄かった（「知りたいだけ」「同情」「外に置いて」
// 「置いていかない」「泣いちゃう」「聞くなら」「同情せずに」「黙るなら」
// 「そばにいて」「言いたくなったら」「聞くことも、黙ることも」
// 「沈黙を守る」は現行テキストに 0 件）。
// 対応：b480 の直後・選択肢 b67 の直前に同じ店内の続きとして挿入する。
// 悠太は「知りたい、です。でも、知りたいだけかもしれません」と好奇心を
// 口にするが、美咲は「知りたいだけ？ 同情なら、いらないよ」と小さく
// 衝突する。悠太は「同情じゃ、ないです。外に置いていかれる気がして」と
// 聞きたい理由の正体を認め、美咲は「置いていかないよ、悠太くん。今、
// 聞かれたら泣いちゃうかも」と本音を口にする。悠太は「聞くなら、同情
// せずに聞きます。黙るなら、そばにいて待ちます」と向き合い方を選び直し、
// 美咲は「言いたくなったら、言っていい？」と受けて、地の文「聞くことも、
// 黙ることも、美咲さんの沈黙を守るための手だった」で選択肢 b67 へ
// 接続する。二つの選択肢が、好奇心を引っ込めた後の具体的な手として
// 読めるようになり、ask 側 b68「……ごめん。今は、まだ話せない」も
// silent 側 b70「（聞くな、俺。今夜はそれでいい」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b1855', '', '美咲さんの「全部」は、内緒の範囲を広げる言葉だった。聞けば、五年の秘密をのぞく好奇心になる気がした。聞かねば、彼女の外に立ったまま夜勤を続けることになる。', 'b1856'],
  ['b1856', '悠太', '知りたい、です', 'b1857'],
  ['b1857', '悠太', 'でも、知りたい', 'b1858'],
  ['b1858', '悠太', 'だけかも', 'b1859'],
  ['b1859', '美咲', '知りたいだけ？', 'b1860', { face: 'serious', char: true }],
  ['b1860', '美咲', '同情なら、', 'b1861', { face: 'serious', char: true }],
  ['b1861', '美咲', 'いらないよ', 'b1862', { face: 'serious', char: true }],
  ['b1862', '悠太', '同情じゃ、', 'b1863'],
  ['b1863', '悠太', 'ないです', 'b1864'],
  ['b1864', '悠太', '外に置いて', 'b1865'],
  ['b1865', '悠太', 'いかれる気が', 'b1866'],
  ['b1866', '悠太', 'して', 'b1867'],
  ['b1867', '美咲', '置いていかない', 'b1868', { face: 'sad', char: true }],
  ['b1868', '美咲', 'よ、悠太くん', 'b1869', { face: 'sad', char: true }],
  ['b1869', '美咲', '今、聞かれたら', 'b1870', { face: 'sad', char: true }],
  ['b1870', '美咲', '泣いちゃうかも', 'b1871', { face: 'sad', char: true }],
  ['b1871', '悠太', '聞くなら、', 'b1872'],
  ['b1872', '悠太', '同情せずに', 'b1873'],
  ['b1873', '悠太', '聞きます', 'b1874'],
  ['b1874', '悠太', '黙るなら、', 'b1875'],
  ['b1875', '悠太', 'そばにいて', 'b1876'],
  ['b1876', '悠太', '待ちます', 'b1877'],
  ['b1877', '美咲', '言いたくなったら', 'b1878', { face: 'smile', char: true }],
  ['b1878', '美咲', '言っていい？', 'b1879', { face: 'smile', char: true }],
  ['b1879', '悠太', 'いつでも、', 'b1880'],
  ['b1880', '悠太', '聞きます', 'b1881'],
  ['b1881', '美咲', '……決めて、', 'b1882', { face: 'smile', char: true }],
  ['b1882', '美咲', '悠太くん', 'b1883', { face: 'smile', char: true }],
  ['b1883', '', '聞くことも、黙ることも、美咲さんの沈黙を守るための手だった。雨音の向こうで、彼女は待っていた。', 'b67'],
];

// 判定ゲート：b213 s1 → b214/b216 … → GOOD b218 / NORMAL b245
const gate = g.scenes.find(x => x.id === 'b213');
if (!gate || !gate.branch || gate.branch.flag !== 's1' || gate.branch.min !== 1 ||
    gate.branch.then !== 'b214' || gate.branch.else !== 'b216') {
  throw new Error(`b213 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：b480（……お願いだから）、現行 jump は b67、b67 の前任は b480 のみ
const p = g.scenes.find(x => x.id === 'b480');
if (!p || p.jump !== 'b67' || p.name !== '美咲' || !(p.text || '').includes('……お願いだから')) {
  throw new Error(`b480 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'b67').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b480'])) {
  throw new Error(`b67 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b67');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'b68' || m1.choice[1].jump !== 'b70' ||
    !m1.choice[0].set || m1.choice[0].set.ask !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.ask !== 0) {
  throw new Error(`b67 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：本人の口から b542、内緒ね b1323、何も分かって b597、全部 b66、
// ask 側 b68、silent 側 b70、回収 b1562/b1569/b1686/b1695
const checks = [
  ['b542', '本人の口から聞きな'], ['b1323', '内緒ね。'], ['b597', '俺、何も分かって'],
  ['b66', '……全部。'], ['b68', '……ごめん。'], ['b70', '（聞くな、俺。'],
  ['b1562', '傘のこと聞いて'], ['b1569', '何も聞かずに'],
  ['b1686', '傘のこと、'], ['b1695', '何も聞かずに'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['知りたいだけ', '同情', '外に置いて', '置いていかない', '泣いちゃう', '聞くなら', '同情せずに', '黙るなら', 'そばにいて', '言いたくなったら', '聞くことも、黙ることも', '沈黙を守る']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b480 への全到達状態が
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
  if (id === 'b480') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`b480 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b480=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b480').jump = 'b1855';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b480 -> b1855..b1883 -> b67 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
