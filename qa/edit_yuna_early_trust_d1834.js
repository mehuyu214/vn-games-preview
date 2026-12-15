// W2 質的改善：優奈編 序盤（「信じてください」直後、d1227→選択肢 d29 の
// 直前）に、理由のない信頼を求められた悠太のすれ違いと、渡すこと／
// 聞くことの選び直し d1834-d1858 を挿入する
// 診断（2026-12-15 12:46 ラン、現行テキスト照合）：優奈編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは半世紀届かなかった
// 祖母の手紙を園田へ届ける筋に置き換わっている。その序盤の山場候補と
// して、目録に無い本を前に優奈が「今日のことは、全部見なかったことに
// してください。お願いですから」（d499-d24）と頼み、悠太が「規則の話
// じゃなくて、優奈さんの話を聞きたいんです」（d27-d979）と食い下がり、
// 優奈が「……ごめんなさい。でも、お願いです。返してください。わたし
// を、信じてください」（d28-d1227）と重ねた直後に、選択肢 d29「『分かり
// ました』と本を渡す／『理由だけ教えて』と食い下がる」へ直行していた。
// 理由のない「信じて」が悠太には壁の向こうに置いていかれることと紙一重
// に思えたことも、食い下がりが疑いではなく中に入れてほしいという願い
// であることも描かれず、選択が服従か詰問かに見えた。後の回収
// d1526-d1533「最初の日、理由も聞かずに本を渡してくれた。あの信頼が、
// わたしをここまで連れてきたの」／d1534-d1541「最初の日、理由だけ教えて
// と食い下がってくれた。あの真っ直ぐさが、わたしをここまで連れてきた
// の」、d1629-d1634／d1635-d1640、d1690-d1695／d1696-d1701 も、渡すことと
// 聞くことがどちらも彼女のそばにいる手だと選び直した場面を経ないため
// 根拠が薄かった（「信じるって」「試されて」「突き放」「置いていかれ」
// 「理由がほしい」「信じきれ」「黙って渡す」「中に入れて」「壁の向こう」
// 「疑ってるんじゃ」は現行テキストに 0 件）。
// 対応：d1227 の直後・選択肢 d29 の直前に同じカウンターの続きとして
// 挿入する。悠太は「信じるって、どうすればいいんですか」と戸惑いを口に
// し、優奈は「理由もなしに、信じてなんて」と自分の頼み方に小さく衝突
// する。悠太は「疑ってるんじゃないんです。置いていかれる気がして」と
// 食い下がりの正体を認め、優奈は「あなたを突き放したいんじゃないの」
// と本音を口にする。悠太は「渡すなら、黙って渡します。聞くなら、中に
// 入れてください」と向き合い方を選び直し、優奈は「渡してくれるなら、
// 信頼として受け取ります。聞いてくれるなら、真っ直ぐに受け止めます」
// と受けて、地の文「渡すことも、聞くことも、優奈さんのそばにいるため
// の手だった」で選択肢 d29 へ接続する。二つの選択肢が、置いていかれる
// 怖さを引っ込めた後の具体的な手として読めるようになり、handed 側
// d533「疑いもせず、本を返してくれるなんて」も、pressed 側 d33「理由
// は……今は、言えません」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1834', '', '優奈さんの手は、本に伸ばされたまま震えていた。信じてください、と言われても、理由のない信頼は、俺には突き放されることと紙一重に思えた。渡せば、俺は壁の向こうに置いていかれる。聞けば、疑っているようで怖かった。', 'd1835'],
  ['d1835', '悠太', '信じるって、', 'd1836'],
  ['d1836', '悠太', 'どうすれば', 'd1837'],
  ['d1837', '悠太', 'いいんですか', 'd1838'],
  ['d1838', '優奈', '……ごめんなさい', 'd1839'],
  ['d1839', '優奈', '理由もなしに、', 'd1840'],
  ['d1840', '優奈', '信じてなんて', 'd1841'],
  ['d1841', '悠太', '疑ってるんじゃ', 'd1842'],
  ['d1842', '悠太', 'ないんです', 'd1843'],
  ['d1843', '悠太', '置いていかれる', 'd1844'],
  ['d1844', '悠太', '気がして', 'd1845'],
  ['d1845', '優奈', '悠太さん', 'd1846'],
  ['d1846', '優奈', 'わたしは、', 'd1847'],
  ['d1847', '優奈', 'あなたを', 'd1848'],
  ['d1848', '優奈', '突き放したいんじゃ', 'd1849'],
  ['d1849', '優奈', 'ないの', 'd1850'],
  ['d1850', '悠太', '……じゃあ', 'd1851'],
  ['d1851', '悠太', '渡すなら、', 'd1852'],
  ['d1852', '悠太', '黙って渡します', 'd1853'],
  ['d1853', '悠太', '聞くなら、', 'd1854'],
  ['d1854', '悠太', '中に入れて', 'd1855'],
  ['d1855', '悠太', 'ください', 'd1856'],
  ['d1856', '優奈', '渡してくれるなら、', 'd1857'],
  ['d1857', '優奈', '信頼として', 'd1858'],
  ['d1858', '優奈', '受け取ります', 'd1859'],
  ['d1859', '優奈', '聞いてくれるなら、', 'd1860'],
  ['d1860', '優奈', '真っ直ぐに', 'd1861'],
  ['d1861', '優奈', '受け止めます', 'd1862'],
  ['d1862', '悠太', '分かりました', 'd1863'],
  ['d1863', '悠太', 'どっちでも、', 'd1864'],
  ['d1864', '悠太', '壁の向こうには', 'd1865'],
  ['d1865', '悠太', 'いきません', 'd1866'],
  ['d1866', '優奈', '……決めて、', 'd1867'],
  ['d1867', '優奈', '悠太さん', 'd1868'],
  ['d1868', '', '渡すことも、聞くことも、優奈さんのそばにいるための手だった。俺は本に添えた手の力を、そっと緩めた。', 'd29'],
];

// 判定ゲート：d235 courage>=3 → GOOD d236 / NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：d1227（信じてください）、現行 jump は d29、d29 の前任は d1227 のみ
const p = g.scenes.find(x => x.id === 'd1227');
if (!p || p.jump !== 'd29' || p.name !== '優奈' || !(p.text || '').includes('信じてください')) {
  throw new Error(`d1227 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'd29').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['d1227'])) {
  throw new Error(`d29 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd29');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'd30' || m1.choice[1].jump !== 'd33' ||
    !m1.choice[0].set || m1.choice[0].set.handed !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.handed !== 0) {
  throw new Error(`d29 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：見なかったことに d24、聞きたいんです d979、お願いです d805、
// handed 側 d533、pressed 側 d33、回収 d1528/d1530/d1535/d1538/d1631/d1694
const checks = [
  ['d24', '見なかったことに、'], ['d979', '聞きたいんです。'], ['d805', 'でも、お願いです。'],
  ['d533', '疑いもせず、'], ['d33', '理由は……今は、'],
  ['d1528', '本を渡して'], ['d1530', 'あの信頼が、'], ['d1535', '理由だけ教えてと'],
  ['d1538', 'あの真っ直ぐさが、'], ['d1631', '本を渡して'], ['d1694', 'あの信頼が、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['信じるって', '試されて', '突き放', '置いていかれ', '理由がほしい', '信じきれ', '黙って渡す', '中に入れて', '壁の向こう', '疑ってるんじゃ']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1227 への全到達状態が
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
  if (id === 'd1227') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`d1227 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: d1227=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1227').jump = 'd1834';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1227 -> d1834..d1868 -> d29 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
