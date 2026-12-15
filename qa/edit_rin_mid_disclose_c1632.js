// W2 質的改善：凛編 中盤（c159→選択肢 c160 の直前）に、
// 許してもらいたい先手開示と責められずに済む沈黙へのすれ違いと、
// 先に開示すること／発表の場で出すことの選び直し c1632-c1657 を挿入する
// 診断（2026-12-16 00:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは再実験と真壁の照合の筋に
// 置き換わっており、その中盤の山場候補として真壁への開示を決める
// 場面を再照合した（c126 の仮眠場面は c1606-c1631 で対応済みのため
// c160 を対象）。教授が手帳の検算の跡を残して昼寝に行った（c159）
// 直後に、選択肢 c160「真壁に、こちらから先に開示する／開示せず、
// 発表の場で正面から出す」へ直行していた。先に開示することが、
// 許してもらえる気がする安心や凛のデータを自分の先手に変える取引と
// 紙一重であることも、開示しないことが本番まで責められずに済む
// 楽さと表裏であることも描かれず、選択が誠実か勇気かに見えた。
// 回収 c1292-c1298「真壁先生に先に開示したこと、正直、怖かった。
// でも、逃げなかった。その分、発表は正面から行ける」／c1299-c1305
// 「発表の場で、正面から出す。それが私の決めた戦い方よ。付き合って、
// 悠太」、NORMAL 側 c1384-c1389／c1390-c1395、GOOD 側
// c1458-c1462／c1463-c1467 も、先に開示することと発表の場で出す
// ことがどちらも真実を取引にも盾にもせず凛が自分の口で言えるよう
// 隣に立つ手だと選び直した場面を経ないため根拠が薄かった
// （「先に言いたい」「もらえる気が」「私のデータを」「取引にしないで」
// 「黙るのは」「責められずに」「震えるのが」「自分の口で」「言いたいの」
// 「凛さんの言葉で」「隣に立ちます」「責められても」「一緒に検算します」
// 「震えても」「先に言うか」「私の言葉だね」は現行テキストに 0 件）。
// 対応：c159 の直後・選択肢 c160 の直前に同じ研究室の続きとして
// 挿入する。悠太は「先に言いたい、です。でも、許してもらえる気が
// して、怖いんです」と許しを求める気持ちを口にするが、凛は
// 「私のデータを、取引にしないで」と小さく衝突する。悠太は
// 「黙るのは、責められずに済みますから」と逃げの正体を認め、凛は
// 「本番で、震えるのが怖いの。でも、自分の口で言いたいの」と本音を
// 口にする。悠太は「開示するなら、凛さんの言葉で。隣に立ちます。
// 責められても。出さないなら、本番まで、一緒に検算します。
// 震えても、隣で」と向き合い方を選び直し、凛は「先に言うか、本番か。
// どちらも私の言葉だね」と受けて、地の文「真壁に先に開示することも、
// 発表の場で正面から出すことも、真実を取引にも盾にもせず、凛が
// 自分の口で言えるよう隣に立つための手だった」で選択肢 c160 へ
// 接続する。二つの選択肢が許しを求める先手と責められずに済む沈黙を
// 引っ込めた後の具体的な手として読めるようになり、open=1 側
// c161「真壁先生、話があります」→c162「助手くんから先手とはね」も
// open=0 側 c163「助手くん、ちょっといいかな」→c164「発表の仕上げ
// です」→c166「（今はまだ言えない）」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1632', '', '教授の昼寝の気配が遠ざかった研究室で、凛は訂正版の表を見つめていた。真壁に先に開示すれば、誠実さは伝わる。だがそれは、凛の言葉を俺の先手に変えてしまうことにもなりかねない。開示しなければ、本番まで彼女は一人で震えることになる。どちらも、そのままでは支えではなかった。', 'c1633'],
  ['c1633', '悠太', '先に言いたい、です', 'c1634'],
  ['c1634', '悠太', 'でも、許して', 'c1635'],
  ['c1635', '悠太', 'もらえる気が', 'c1636'],
  ['c1636', '悠太', 'して、怖いんです', 'c1637'],
  ['c1637', '凛', '私のデータを', 'c1638', { face: 'serious', char: true }],
  ['c1638', '凛', '取引にしないで', 'c1639', { face: 'serious', char: true }],
  ['c1639', '悠太', '黙るのは、', 'c1640'],
  ['c1640', '悠太', '責められずに', 'c1641'],
  ['c1641', '悠太', '済みますから', 'c1642'],
  ['c1642', '凛', '本番で、', 'c1643', { face: 'serious', char: true }],
  ['c1643', '凛', '震えるのが', 'c1644', { face: 'serious', char: true }],
  ['c1644', '凛', '怖いの。でも', 'c1645', { face: 'serious', char: true }],
  ['c1645', '凛', '自分の口で', 'c1646', { face: 'serious', char: true }],
  ['c1646', '凛', '言いたいの', 'c1647', { face: 'serious', char: true }],
  ['c1647', '悠太', '開示するなら、', 'c1648'],
  ['c1648', '悠太', '凛さんの言葉で', 'c1649'],
  ['c1649', '悠太', '隣に立ちます', 'c1650'],
  ['c1650', '悠太', '責められても', 'c1651'],
  ['c1651', '悠太', '出さないなら、', 'c1652'],
  ['c1652', '悠太', '本番まで、', 'c1653'],
  ['c1653', '悠太', '一緒に検算します', 'c1654'],
  ['c1654', '悠太', '震えても、隣で', 'c1655'],
  ['c1655', '凛', '先に言うか、', 'c1656', { face: 'smile', char: true }],
  ['c1656', '凛', '本番か。どちらも', 'c1657', { face: 'smile', char: true }],
  ['c1657', '凛', '私の言葉だね', 'c1658', { face: 'smile', char: true }],
  ['c1658', '', '真壁に先に開示することも、発表の場で正面から出すことも、真実を取引にも盾にもせず、凛が自分の口で言えるよう隣に立つための手だった。教授の昼寝の気配が、廊下の向こうで静かに続いていた。', 'c160'],
];

// 判定ゲート：c228 stand>=1 で c229、c229 join>=1 で GOOD c230 / NORMAL c270
const gate1 = g.scenes.find(x => x.id === 'c228');
if (!gate1 || !gate1.branch || gate1.branch.flag !== 'stand' || gate1.branch.min !== 1 ||
    gate1.branch.then !== 'c229' || gate1.branch.else !== 'c270') {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate1)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || !gate2.branch || gate2.branch.flag !== 'join' || gate2.branch.min !== 1 ||
    gate2.branch.then !== 'c230' || gate2.branch.else !== 'c270') {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2)}`);
}
// 挿入点：c159（jump/choice/branch/end なし、次ノード c160 へ落下）、
// c160 の前任はこの fallthrough 1件のみ
const i159 = g.scenes.findIndex(x => x.id === 'c159');
const p = g.scenes[i159];
if (!p || p.jump || p.choice || p.branch || p.end ||
    p.name !== '' || !(p.text || '').includes('教授はそう言って昼寝に行った')) {
  throw new Error(`c159 mismatch: ${JSON.stringify(p)}`);
}
if (!g.scenes[i159 + 1] || g.scenes[i159 + 1].id !== 'c160') {
  throw new Error(`c160 is not the fallthrough successor of c159`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'c160') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'c160') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'c160' || n.branch.else === 'c160')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'c160') preds.push(n.id);
});
if (preds.sort().join(',') !== 'c159') {
  throw new Error(`c160 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c160');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c161' || m1.choice[1].jump !== 'c163' ||
    !m1.choice[0].set || m1.choice[0].set.open !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.open !== 0) {
  throw new Error(`c160 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：報告 c156、焦るな c157、open=1 側 c161/c162、open=0 側 c163/c164/c166、
// 回収 c1292/c1299/c1384/c1390/c1458/c1463
const checks = [
  ['c156', '教授、ご報告が'], ['c157', '凛くん、焦るな。'],
  ['c161', '真壁先生、'], ['c162', '助手くんから'],
  ['c163', '助手くん、'], ['c164', '発表の仕上げです。'],
  ['c166', '（今はまだ'], ['c1292', '真壁先生に先に'],
  ['c1299', '真壁先生には'], ['c1384', '真壁先生には、'],
  ['c1390', '発表の場では、'], ['c1458', '真壁先生には、'],
  ['c1463', '発表の場で、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['先に言いたい', 'もらえる気が', '私のデータを', '取引にしないで', '黙るのは', '責められずに', '震えるのが', '自分の口で', '言いたいの', '凛さんの言葉で', '隣に立ちます', '責められても', '一緒に検算します', '震えても', '先に言うか', '私の言葉だね', '取引にも盾にも']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c159 への
// 全到達状態が判定ゲートの前（c230・c270 とも未通過）であること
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
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c159') {
    hits++;
    if (isGood || isNormal) throw new Error(`c159 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor reachability: c159=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c159').jump = 'c1632';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c159 -> c1632..c1658 -> c160 (${SCENE.length} new nodes, anchor hits c159=${hits})`);
