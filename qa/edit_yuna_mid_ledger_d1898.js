// W2 質的改善：優奈編 中盤（d628→選択肢 d122 の直前）に、
// 数字に隠れる記録調べと好奇心で証人に立たせる直接質問への
// すれ違いと、記録を調べる／園田さんに直接聞くことの
// 選び直し d1898-d1924 を挿入する
// 診断（2026-12-16 02:46 ラン、現行テキスト照合）：優奈編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは祖母の未返却本と手紙の筋に
// 置き換わっており、その中盤の山場候補として館長室で調べ方を決める
// 場面を再照合した。白鳥館長が「知っていました」「止める理由が、
// なかったからです」（d117-d119）と明かし、優奈が「わたしは、規則を
// 破っています。それは事実です」（d120-d627）と認め、館長が祖母の
// 口癖「『本は、届くべき人の元へ届けること』」（d121）と置いた後、
// 「お茶、もう一杯どうぞ。話は、それからです」（d1009-d628）の直後に
// 選択肢 d122「『あの本の記録を調べたい』と言う／『園田さんに直接
// 聞きたい』と言う」へ直行していた。記録を調べることが、数字の
// 向こうにいる人を置き去りにし、傷つかずに済む楽さと紙一重である
// ことも、園田さんに直接聞くことが、好奇心で老人を証人に立たせ、
// 祖母の物語を見せ物にすることと表裏であることも描かれず、選択が
// 記録か人の声かに見えた。回収 d1513-d1518「あの時、台帳を調べたい
// って言ってくれた。記録が、祖母の気持ちを教えてくれたの」／
// d1519-d1524「あの時、園田さんに直接聞きたいって言ってくれた。人の
// 声が、祖母の気持ちを届けてくれたの」、NORMAL 側 d1642-d1650／
// d1651-d1659、GOOD 側 d1703-d1711／d1712-d1719 も、記録を調べる
// ことと直接聞くことがどちらも祖母を数字にも証人にもせず、彼女の
// 気持ちを届けるための手だと選び直した場面を経ないため根拠が
// 薄かった（「調べたいです」「数字は楽」「傷つかずに」「祖母を、」
// 「数字にしないで」「聞くのは」「好奇心」「証人に」「見せ物に」
// 「人の声は」「怖いんです」「記録なら」「隣で読みます」「隣で聞きます」
// 「記録か、声か」「届けるためだね」は現行テキストに 0 件）。
// 対応：d628 の直後・選択肢 d122 の直前に同じ館長室の続きとして
// 挿入した。悠太は「記録を、調べたいです。でも、数字は楽なんです。
// 傷つかずに済むから」と数字に隠れる気持ちを口にするが、優奈は
// 「祖母を、数字にしないで」と小さく衝突する。悠太は「聞くのは、
// 好奇心かもしれません。園田さんを証人に立たせて」と踏み込みの
// 正体を認め、優奈は「人の声は、怖いんです。でも、知りたいんです」
// と本音を口にする。悠太は「記録なら、隣で読みます。数字の向こうの
// 人まで。聞くなら、隣で聞きます。証人にせず、声のまま」と
// 向き合い方を選び直し、優奈は「記録か、声か。どちらも、届ける
// ためだね」と受けて、地の文「記録を調べることも、園田さんに直接
// 聞くことも、祖母を数字にも証人にもせず、彼女の気持ちを届ける
// ための手だった」で選択肢 d122 へ接続した。二つの選択肢が数字への
// 逃げと好奇心の踏み込みを引っ込めた後の具体的な手として読める
// ようになり、ledger=1 側 d123「古い台帳の保管庫は、地下の薄暗い
// 一室だった」→d127「祖母の字です、この台帳」も ledger=0 側 d130
// 「昼休み、園田さんはいつもの席で目を閉じていた」→d134「おお、
// 司書さん」も地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1898', '', '湯呑みから湯気が立っていた。調べ方は二つあった。台帳の記録を辿ることは、数字の向こうにいる人を置き去りにすることにもなりかねない。園田さんに直接聞くことは、好奇心で老人を証人に立たせ、祖母の物語を見せ物にすることにもなりかねない。どちらも、そのままでは届けることではなかった。', 'd1899'],
  ['d1899', '悠太', '記録を、', 'd1900'],
  ['d1900', '悠太', '調べたいです', 'd1901'],
  ['d1901', '悠太', 'でも、数字は楽', 'd1902'],
  ['d1902', '悠太', 'なんです', 'd1903'],
  ['d1903', '悠太', '傷つかずに', 'd1904'],
  ['d1904', '悠太', '済むから', 'd1905'],
  ['d1905', '優奈', '祖母を、', 'd1906', { face: 'sad', char: true }],
  ['d1906', '優奈', '数字にしないで', 'd1907', { face: 'sad', char: true }],
  ['d1907', '悠太', '聞くのは、', 'd1908'],
  ['d1908', '悠太', '好奇心かも', 'd1909'],
  ['d1909', '悠太', 'しれません', 'd1910'],
  ['d1910', '悠太', '園田さんを', 'd1911'],
  ['d1911', '悠太', '証人に立たせて', 'd1912'],
  ['d1912', '優奈', '人の声は、', 'd1913', { face: 'serious', char: true }],
  ['d1913', '優奈', '怖いんです', 'd1914', { face: 'serious', char: true }],
  ['d1914', '優奈', 'でも、知りたい', 'd1915', { face: 'serious', char: true }],
  ['d1915', '優奈', 'んです', 'd1916', { face: 'serious', char: true }],
  ['d1916', '悠太', '記録なら、', 'd1917'],
  ['d1917', '悠太', '隣で読みます', 'd1918'],
  ['d1918', '悠太', '数字の向こうの', 'd1919'],
  ['d1919', '悠太', '人まで', 'd1920'],
  ['d1920', '悠太', '聞くなら、', 'd1921'],
  ['d1921', '悠太', '隣で聞きます', 'd1922'],
  ['d1922', '悠太', '証人にせず、', 'd1923'],
  ['d1923', '悠太', '声のまま', 'd1924'],
  ['d1924', '優奈', '記録か、声か', 'd1925', { face: 'smile', char: true }],
  ['d1925', '優奈', 'どちらも、', 'd1926', { face: 'smile', char: true }],
  ['d1926', '優奈', '届けるためだね', 'd1927', { face: 'smile', char: true }],
  ['d1927', '', '記録を調べることも、園田さんに直接聞くことも、祖母を数字にも証人にもせず、彼女の気持ちを届けるための手だった。優奈さんは湯呑みを置き、まっすぐにこちらを見た。', 'd122'],
];

// 判定ゲート：d235 courage>=3 で GOOD d236 / NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：d628（白鳥「話は、それからです」→d122）、d122 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd628');
if (!anchor || anchor.jump !== 'd122' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '白鳥' || !(anchor.text || '').includes('話は、それからです')) {
  throw new Error(`d628 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'd122') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'd122') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'd122' || n.branch.else === 'd122')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'd122') preds.push(n.id);
});
if (preds.join(',') !== 'd628') {
  throw new Error(`d122 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd122');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'd123' || m1.choice[1].jump !== 'd130' ||
    !m1.choice[0].set || m1.choice[0].set.ledger !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.ledger !== 0) {
  throw new Error(`d122 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：館長の明かし d117、優奈の認め d120、祖母の口癖 d121、
// ledger=1 側 d123/d127、ledger=0 側 d130/d134、
// 回収 d1513/d1519/d1642/d1651/d1703/d1712
const checks = [
  ['d117', '知っていました'], ['d119', '止める理由が、'],
  ['d120', 'わたしは、規則を'], ['d121', '『本は、'],
  ['d123', '古い台帳の保管庫は'], ['d127', '祖母の字です'],
  ['d130', '昼休み、園田さん'], ['d134', 'おお、司書さん'],
  ['d1513', 'あの時、台帳を'], ['d1519', 'あの時、園田さんに'],
  ['d1642', 'あの時、台帳を'], ['d1651', 'あの時、園田さんに'],
  ['d1703', 'あの時、台帳を'], ['d1712', 'あの時、園田さんに'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['数字は楽', '傷つかずに', '祖母を、', '数字にしないで', '聞くのは、', '好奇心かも', '園田さんを', '証人に立たせて', '人の声は、', '怖いんです', '記録なら、', '隣で読みます', '数字の向こうの', '隣で聞きます', '証人にせず', '記録か、声か', '届けるためだね', '数字にも証人にもせず']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d628 への
// 全到達状態が判定ゲートの前（d236・d271 とも未通過）であること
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
let hits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd628') {
    hits++;
    if (isGood || isNormal) throw new Error(`d628 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor d628 unreachable');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd628').jump = 'd1898';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d628 -> d1898..d1927 -> d122 (${SCENE.length} new nodes, anchor hits ${hits})`);
