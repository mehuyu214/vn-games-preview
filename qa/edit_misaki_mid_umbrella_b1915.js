// W2 質的改善：美咲編 中盤（s2回収 b1611／b1620 の直後、
// b1611・b1620→選択肢 b191 の直前）に、飾る自己満足と
// 言葉から逃げる楽さへのすれ違いと、傘を磨いて手紙を添えること／
// そのまま返すことの選び直し b1915-b1945 を挿入する
// 診断（2026-12-15 19:46 ラン、現行テキスト照合）：美咲編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは相沢と五年前の傘の筋に置き換わって
// おり、その中盤の山場候補として傘の返し方を決める場面を再照合した。
// 美咲が父の死と相沢が事故の時に父と最後にいた人であることを明かし
// （b183-b187）、「責めてるんじゃ、ないと思う。わたしは、父のことを、
// 誰も責めてない」（b189-b827）と置き、悠太が「会えば分かります。
// 最後の雨の日に、全部聞きましょう。本人の口から、全部」
// （b190-b425）と言い、s2回収 b1603-b1611「あの日、台帳を一緒に
// 調べてくれた。五年分の埃の中から、答えが見つかった。だから今度は、
// 傘を返す番だね」／b1612-b1620「あの日、棚卸しを先にしてくれた。
// 約束どおり、後で二人で台帳を見た。仕事を守る優しさが、今の答えに
// 繋がったんだね」を経た直後に、選択肢 b191「傘を磨き、感謝の手紙を
// 添えようと提案する／傘はそのまま返すのがいいと言う」へ直行していた。
// 磨いて手紙を添えることが父の傘を飾る自己満足や五年の言葉を紙に
// 背負わせる重さと紙一重であることも、そのまま返すことが本番で声が
// 震える怖さから言葉へ逃げる楽さと表裏であることも描かれず、選択が
// 丁寧か素朴かに見えた。
// 回収 b1622-b1628「傘を磨いて、手紙を添えようって言ってくれた。
// 五年分の言葉、ちゃんと届けられるよ」／b1629-b1635「傘はそのまま
// 返そうって言ってくれた。飾らない言葉で、ちゃんと伝えられるよ」も、
// 磨くこととそのまま返すことがどちらも父の傘を飾らず言葉から逃げずに
// 彼女の隣に立つ手だと選び直した場面を経ないため根拠が薄かった
// （「自己満足」「飾らないで」「言葉から」「逃げられる」「声が震える」
// 「傷を消さず」「埃だけ」「隣で待ちます」「隣で聞きます」
// 「傷は、残して」「言葉は、隣で」「飾るのは」「父の傘を」は
// 現行テキストに 0 件）。
// 対応：b1611・b1620 の直後・選択肢 b191 の直前に同じ店内の続きとして
// 挿入する。悠太は「磨きたい、です。でも、飾るのは自己満足かも」と
// 飾ることへの恐れを口にするが、美咲は「父の傘を、飾らないで」と
// 小さく衝突する。悠太は「そのまま、も楽なんです。言葉から
// 逃げられる」と逃げの正体を認め、美咲は「本番で、言えるかな。
// 五年分、声が震える」と本音を口にする。悠太は「磨くなら、傷を
// 消さずに埃だけ落とします。手紙なら、隣で待ちます。そのままなら、
// 隣で聞きます。声が震えても」と向き合い方を選び直し、美咲は
// 「傷は、残して。言葉は、隣で。どちらも、逃げてないね」と受けて、
// 地の文「傘を磨くことも、そのまま返すことも、父の傘を飾らず
// 言葉から逃げずに彼女の隣に立つための手だった」で選択肢 b191 へ
// 接続する。二つの選択肢が自己満足と逃げを引っ込めた後の具体的な手
// として読めるようになり、s3 側 b192「手紙……わたし、書けるかな。
// 何度も書き直しそうだよ。五年分なんて、重くて」も、そのまま側
// b198「そのまま……そうだね。そのままが、誠実だよね。飾らないのが、
// 父の傘らしくて」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b1915', '', '相沢さんと会う約束は決まった。だが、傘をどう返すかは決まっていなかった。磨けば、父の傘を飾ることになる。手紙を添えれば、五年の言葉を紙に背負わせる。そのまま返せば、言葉から逃げることにもなる。どちらも、美咲さんの隣に立つ手ではなかった。', 'b1916'],
  ['b1916', '悠太', '磨きたい、です', 'b1917'],
  ['b1917', '悠太', 'でも、飾るのは', 'b1918'],
  ['b1918', '悠太', '自己満足かも', 'b1919'],
  ['b1919', '美咲', '父の傘を、', 'b1920', { face: 'serious', char: true }],
  ['b1920', '美咲', '飾らないで', 'b1921', { face: 'serious', char: true }],
  ['b1921', '悠太', 'そのまま、も', 'b1922'],
  ['b1922', '悠太', '楽なんです', 'b1923'],
  ['b1923', '悠太', '言葉から', 'b1924'],
  ['b1924', '悠太', '逃げられる', 'b1925'],
  ['b1925', '美咲', '本番で、', 'b1926', { face: 'sad', char: true }],
  ['b1926', '美咲', '言えるかな', 'b1927', { face: 'sad', char: true }],
  ['b1927', '美咲', '五年分、', 'b1928', { face: 'sad', char: true }],
  ['b1928', '美咲', '声が震える', 'b1929', { face: 'sad', char: true }],
  ['b1929', '悠太', '磨くなら、', 'b1930'],
  ['b1930', '悠太', '傷を消さずに', 'b1931'],
  ['b1931', '悠太', '埃だけ落とします', 'b1932'],
  ['b1932', '悠太', '手紙なら、', 'b1933'],
  ['b1933', '悠太', '隣で待ちます', 'b1934'],
  ['b1934', '悠太', 'そのままなら、', 'b1935'],
  ['b1935', '悠太', '隣で聞きます', 'b1936'],
  ['b1936', '悠太', '声が震えても', 'b1937'],
  ['b1937', '美咲', '傷は、残して', 'b1938', { face: 'smile', char: true }],
  ['b1938', '美咲', '言葉は、隣で', 'b1939', { face: 'smile', char: true }],
  ['b1939', '美咲', 'どちらも、', 'b1940', { face: 'smile', char: true }],
  ['b1940', '美咲', '逃げてないね', 'b1941', { face: 'smile', char: true }],
  ['b1941', '美咲', '……決めて', 'b1942', { face: 'smile', char: true }],
  ['b1942', '美咲', '悠太くん', 'b1943', { face: 'smile', char: true }],
  ['b1943', '', '傘を磨くことも、そのまま返すことも、父の傘を飾らず言葉から逃げずに彼女の隣に立つための手だった。最後の雨の前に、答えが待っていた。', 'b191'],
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
// 挿入点：b1611・b1620（s2回収の合流）、現行 jump はともに b191、
// b191 の前任はこの2件のみ
for (const [id, frag] of [['b1611', '傘を返す番だね'], ['b1620', '繋がったんだね']]) {
  const p = g.scenes.find(x => x.id === id);
  if (!p || p.jump !== 'b191' || p.name !== '美咲' || !(p.text || '').includes(frag)) {
    throw new Error(`${id} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = g.scenes.filter(n => n.jump === 'b191').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b1611', 'b1620'])) {
  throw new Error(`b191 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b191');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'b192' || m1.choice[1].jump !== 'b198' ||
    !m1.choice[0].set || m1.choice[0].set.s3 !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.s3 !== 0) {
  throw new Error(`b191 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：会えば分かります b190、全部聞きましょう b869、本人の口から b425、
// s2分岐 b1602、回収 b1603/b1612、s3側 b192、そのまま側 b198、
// 回収 b1622/b1629
const checks = [
  ['b190', '会えば分かります'], ['b869', '全部聞きましょう'],
  ['b425', '本人の口から'], ['b1603', 'あの日、台帳を'],
  ['b1612', 'あの日、棚卸しを'], ['b192', '手紙……'],
  ['b198', 'そのまま'], ['b1622', '傘を磨いて'],
  ['b1629', '傘はそのまま'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
const br = g.scenes.find(x => x.id === 'b1602');
if (!br || !br.branch || br.branch.flag !== 's2' || br.branch.then !== 'b1603' || br.branch.else !== 'b1612') {
  throw new Error(`b1602 mismatch: ${JSON.stringify(br)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['自己満足', '飾らないで', '言葉から', '逃げられる', '声が震える', '傷を消さず', '埃だけ', '隣で待ちます', '隣で聞きます', '傷は、残して', '言葉は、隣で', '飾るのは', '父の傘を']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1611・b1620 への
// 全到達状態が判定ゲートの前（b218・b245 とも未通過）であること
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
  if (id === 'b1611' || id === 'b1620') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1611/b1620=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1611').jump = 'b1915';
g.scenes.find(x => x.id === 'b1620').jump = 'b1915';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1611/b1620 -> b1915..b1943 -> b191 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
