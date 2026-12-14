// W2 質的改善：優奈編 中盤（榊との対話の直後、d1533/d1541→選択肢 d203 の直前）に
// 「明日渡せば終わる」という悠太の焦りへの小さなすれ違いと、
// 届ける日を優奈自身が決める選び直し d1809-d1833 を挿入する
// 診断（2026-12-15 07:46 ラン、現行テキスト照合）：優奈編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」と指摘するが、現行テキストは
// 半世紀届かなかった祖母の手紙を園田へ届ける筋に置き換わっている。
// その中盤の山場候補として、榊が「届ける相手は、まだご存命なんですか」
// （d201-d1115）と聞き、優奈が「窓際の席の、あの方です」（d560/d1204）と
// 明かし、handed 回収で「あの信頼が、わたしをここまで連れてきたの」
// （d1533/d1541）と言った直後に、選択肢 d203「明日、園田さんに渡そうと
// 提案する／まず作戦を練ろう」へ直行していた。半世紀の手紙を明日渡す
// ことへの優奈の恐れも、急ぐことが二人の安心のためではないかという
// すれ違いも描かれず、選択の重みが薄かった（「急ぎたい」「見せ物」
// 「自分のため」「怖くて」「決めるのは私」「演出にしない」は現行テキストに
// 0 件）。対応：d1533/d1541「連れてきたの。」の直後・選択肢 d203 の直前に
// 同じカウンターの続きとして挿入する。悠太は「明日、渡しましょう」と
// 焦りを口にするが、優奈は「半世紀の手紙よ。見せ物みたいに、急がないで」
// と小さく衝突する。悠太は「早く、終わらせたくて」と焦りの正体を認め、
// 優奈は「決めるのは私。でも、明日は私が決めた日」と届ける日を自分の
// 言葉で選び直す。悠太は「演出にしないで、自然に」と支え方を変え、
// 地の文「急ぐことと、届けることは、同じではなかった」で選択肢 d203 へ
// 接続する。二つの選択肢（明日渡す／作戦を練る）が、優奈が決めた日を
// どう支えるかの具体的な手として読めるようになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1809', '', 'カウンターの向こうで、榊さんが静かに頷いた。俺は思わず身を乗り出した。明日渡せば、半世紀が終わる。そんな気がしていた。', 'd1810'],
  ['d1810', '悠太', '明日、', 'd1811'],
  ['d1811', '悠太', '渡しましょう', 'd1812'],
  ['d1812', '優奈', '悠太さん、', 'd1813', { face: 'serious', char: true }],
  ['d1813', '優奈', '少し、待って', 'd1814', { face: 'serious', char: true }],
  ['d1814', '優奈', '半世紀の手紙よ', 'd1815', { face: 'serious', char: true }],
  ['d1815', '優奈', '見せ物みたいに', 'd1816', { face: 'sad', char: true }],
  ['d1816', '優奈', '急がないで', 'd1817', { face: 'sad', char: true }],
  ['d1817', '悠太', 'ごめんなさい', 'd1818'],
  ['d1818', '悠太', '早く、', 'd1819'],
  ['d1819', '悠太', '終わらせたくて', 'd1820'],
  ['d1820', '悠太', '自分のためでした', 'd1821'],
  ['d1821', '優奈', '……うん', 'd1822', { face: 'sad', char: true }],
  ['d1822', '優奈', '私も、怖くて', 'd1823', { face: 'sad', char: true }],
  ['d1823', '優奈', '急ぎたいの', 'd1824', { face: 'sad', char: true }],
  ['d1824', '優奈', 'でも、決めるのは', 'd1825', { face: 'serious', char: true }],
  ['d1825', '優奈', '私よ', 'd1826', { face: 'serious', char: true }],
  ['d1826', '悠太', '分かりました', 'd1827'],
  ['d1827', '悠太', '演出にしないで', 'd1828'],
  ['d1828', '悠太', '自然に、支えます', 'd1829'],
  ['d1829', '優奈', '明日は、', 'd1830', { face: 'serious', char: true }],
  ['d1830', '優奈', '私が決めた日', 'd1831', { face: 'serious', char: true }],
  ['d1831', '優奈', 'だから、', 'd1832', { face: 'smile', char: true }],
  ['d1832', '優奈', '隣にいて', 'd1833', { face: 'smile', char: true }],
  ['d1833', '', '急ぐことと、届けることは、同じではなかった。明日は、優奈さんが決めた日だった。', 'd203'],
];

// 判定ゲート：d235 courage>=3 → d236(GOOD) / d271(NORMAL)
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：d1533/d1541（優奈「連れてきたの。」、現行 jump は d203）と選択肢 d203
for (const pid of ['d1533', 'd1541']) {
  const p = g.scenes.find(x => x.id === pid);
  if (!p || p.jump !== 'd203' || p.name !== '優奈' || !(p.text || '').includes('連れてきた')) {
    throw new Error(`${pid} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = g.scenes.filter(n => n.jump === 'd203').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['d1533', 'd1541'])) {
  throw new Error(`d203 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd203');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'd204' || m1.choice[1].jump !== 'd205') {
  throw new Error(`d203 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：榊の問い d201、優奈の明かし d560、明日側 d204・作戦側 d205
const d201 = g.scenes.find(x => x.id === 'd201');
if (!d201 || !(d201.text || '').includes('届ける相手')) {
  throw new Error(`d201 mismatch: ${JSON.stringify(d201)}`);
}
const d560 = g.scenes.find(x => x.id === 'd560');
if (!d560 || !(d560.text || '').includes('窓際の席')) {
  throw new Error(`d560 mismatch: ${JSON.stringify(d560)}`);
}
const d204 = g.scenes.find(x => x.id === 'd204');
if (!d204 || !(d204.text || '').includes('明日')) {
  throw new Error(`d204 mismatch: ${JSON.stringify(d204)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const p of ['急ぎたい', '見せ物', '自分のため', '怖くて', '演出にしない', '終わらせたくて', '私が決めた日']) {
  if (g.scenes.some(n => (n.text || '').includes(p))) throw new Error(`unexpected existing text: ${p}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1533/d1541 への全到達状態が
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
  if (id === 'd1533' || id === 'd1541') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: d1533/d1541=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1533').jump = 'd1809';
g.scenes.find(x => x.id === 'd1541').jump = 'd1809';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1533/d1541 -> d1809..d1833 -> d203 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
