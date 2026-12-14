// W2 質的改善：優奈編 NORMAL ルートに「立派な配達への訂正を膨らませた
// 小さなすれ違いと、開いたままの頁を選ぶ場面」d1782-d1808 を挿入する
// 診断（2026-12-15 01:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈 NORMAL の『立派な配達でした』（d277 周辺）への訂正を膨らませた
// 小さな衝突」に対応。現行 NORMAL は、悠太の「立派な配達でした」
// （d1197）へ優奈が「あれは、祖母の言葉です。わたしの言葉じゃ、ない」
// （d278/d1186/d616/d1212）と訂正し、「わたしの言葉は、まだ製本中
// なんです」（d392/d870）と続けるが、悠太はその訂正を受け止めず、
// 台帳・手渡し・作戦の回収を経て内心 d279「言いかけた何かを、彼女は
// そっと閉じた。本の頁を閉じるみたいに、静かに」へ直行する。悠太の
// 賞賛が彼女の言えない言葉を「終わったこと」にしてしまったことへの
// すれ違いも、優奈が自分の言葉を未完のまま持ち続けることを選び直した
// 場面も描かれず、締めの d282「言えなかった言葉は、きっとまだ修理の
// 途中」と棚卸しの d1511「言えなかった言葉はまだ数えられない」が、
// ただの惰性のように軽い。現行テキストに「開いたまま」「閉じないで」
// 「私の頁」は 0 件。
// 対応：作戦回収の合流点 d1750 の直後・内心 d279 の直前に、閉館後の
// 書庫の場面を挿入する（bg stacks・loc「書庫」・loctime「閉館後」）。
// 悠太は慰めのつもりで「今日は、もう十分ですよ」と終わらせようとする
// が、優奈には自分の頁を閉じる言葉に聞こえ「閉じないで、私の頁を」と
// 小さく衝突し、「立派、って祖母の言葉なの。私の言葉は、まだ、
// 開いてるの」と訂正を自分の言葉で膨らませる。悠太は「俺が、
// 閉じようとしてました。楽になりたくて」と自分の逃げを認め、優奈は
// 「言えないけど、消えたわけじゃないの」と本音を口にする。悠太は
// 「開いたまま、隣で待ちます。修理の続き、明日も」と支え方を変え、
// 優奈は「……うん。ありがとう、悠太さん」と受けて内心 d279 へ接続
// する。d279 の「頁を閉じる」は今日の言いかけを閉じることとして、
// d282 の「まだ修理の途中」と d1511 の数えられない言葉が、開いたまま
// 持ち続けることを二人で選んだ未完として読めるようになる。NORMAL の
// 距離（言えなかった言葉、d282 のエンド）は変えない。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_yuna_normal_delivery_page_d1782.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const SCENE = [
  ['d1782', '', '閉館の明かりが半分落ちた書庫で、優奈さんは修理台の詩集にそっと手を置いた。届いた手紙の余韻だけが、静かに残っていた。', 'd1783', { bg: 'stacks', loc: '書庫', loctime: '閉館後' }],
  ['d1783', '悠太', '今日は、もう', 'd1784'],
  ['d1784', '悠太', '十分ですよ', 'd1785'],
  ['d1785', '優奈', '……十分？', 'd1786'],
  ['d1786', '悠太', 'え？', 'd1787'],
  ['d1787', '優奈', '閉じないで、', 'd1788'],
  ['d1788', '優奈', '私の頁を', 'd1789'],
  ['d1789', '悠太', '頁を……？', 'd1790'],
  ['d1790', '優奈', '立派、って', 'd1791'],
  ['d1791', '優奈', '祖母の言葉なの', 'd1792'],
  ['d1792', '優奈', '私の言葉は、', 'd1793'],
  ['d1793', '優奈', 'まだ、開いてるの', 'd1794'],
  ['d1794', '悠太', 'ごめんなさい', 'd1795'],
  ['d1795', '悠太', '俺が、閉じようと', 'd1796'],
  ['d1796', '悠太', 'してました', 'd1797'],
  ['d1797', '悠太', '楽になりたくて', 'd1798'],
  ['d1798', '優奈', '……ううん', 'd1799'],
  ['d1799', '優奈', '言えないけど、', 'd1800'],
  ['d1800', '優奈', '消えたわけじゃ', 'd1801'],
  ['d1801', '優奈', 'ないの', 'd1802'],
  ['d1802', '悠太', '開いたまま、', 'd1803'],
  ['d1803', '悠太', '隣で待ちます', 'd1804'],
  ['d1804', '悠太', '修理の続き、', 'd1805'],
  ['d1805', '悠太', '明日も', 'd1806'],
  ['d1806', '優奈', '……うん', 'd1807'],
  ['d1807', '優奈', 'ありがとう、', 'd1808'],
  ['d1808', '優奈', '悠太さん', 'd279'],
];

// 判定ゲート：d235（courage>=3 で d236=GOOD、他は d271=NORMAL）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：作戦回収の合流点 d1750（現行 jump は d279）と内心 d279
const p1 = g.scenes.find(x => x.id === 'd1750');
if (!p1 || p1.jump !== 'd279' || !(p1.text || '').includes('作戦の外')) {
  throw new Error(`d1750 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'd279').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['d1750'])) {
  throw new Error(`d279 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd279');
if (!m1 || m1.name !== '悠太' || !(m1.text || '').includes('言いかけた')) {
  throw new Error(`d279 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：賞賛 d1197、訂正 d1186、製本中 d870、反響先 d1511／d282
const d1197 = g.scenes.find(x => x.id === 'd1197');
if (!d1197 || !(d1197.text || '').includes('立派な配達')) {
  throw new Error(`d1197 mismatch: ${JSON.stringify(d1197)}`);
}
const d1186 = g.scenes.find(x => x.id === 'd1186');
if (!d1186 || !(d1186.text || '').includes('祖母の言葉')) {
  throw new Error(`d1186 mismatch: ${JSON.stringify(d1186)}`);
}
const d870 = g.scenes.find(x => x.id === 'd870');
if (!d870 || !(d870.text || '').includes('製本中')) {
  throw new Error(`d870 mismatch: ${JSON.stringify(d870)}`);
}
const d1511 = g.scenes.find(x => x.id === 'd1511');
if (!d1511 || !(d1511.text || '').includes('数えられない')) {
  throw new Error(`d1511 mismatch: ${JSON.stringify(d1511)}`);
}
const d282 = g.scenes.find(x => x.id === 'd282');
if (!d282 || !(d282.text || '').includes('修理の途中')) {
  throw new Error(`d282 mismatch: ${JSON.stringify(d282)}`);
}
// 前提：現行テキストに「開いたまま」「閉じないで」「私の頁」は 0 件
if (g.scenes.some(n => (n.text || '').includes('開いたまま'))) throw new Error('unexpected existing text: 開いたまま');
if (g.scenes.some(n => (n.text || '').includes('閉じないで'))) throw new Error('unexpected existing text: 閉じないで');
if (g.scenes.some(n => (n.text || '').includes('私の頁'))) throw new Error('unexpected existing text: 私の頁');
// フラグ付き状態探索（end ノードで停止）：挿入点 d1750 への全到達状態が
// NORMAL（d271 通過済み・d236 未通過）のみであること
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
  if (id === 'd1750') {
    anchorHits++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: d1750=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1750').jump = 'd1782';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1750 -> d1782..d1808 -> d279 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
