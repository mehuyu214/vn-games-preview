// W2 質的改善：凛編 NORMAL ルートに「誤差ゼロの約束への小さな
// すれ違いと、結論を保留にする選び直し」c1512-c1530 を挿入する
// 診断（2026-12-15 02:46 ラン、現行テキスト照合）：前ラン候補
// 「凛 NORMAL のエンディング場面と接続できる小さな対立」に対応。
// 現行 NORMAL の駅の別れは、悠太の「向こうでも、誤差ゼロでいて
// ください、ずっと、約束です」（c1123/c434/c1032/c589/c1190）に
// 凛が「あなたも。……ありがとう、悠太。元気でね、じゃあ、私は
// 行くわ」（c290/c727/c1086/c435/c777）と穏やかに受けて、時計の
// 場面（c1247-c1260「47分あった夜も、3分しかない夕方も」）から
// 締めの c291「俺たちの再実験は、結論の出ないまま終わった。
// いつか続きができる日を信じて」へ直行する。言えないままの気持ち
// まで「誤差ゼロ」に整えようとする悠太の善意の言葉へのすれ違いも、
// 結論の出ないことを二人で選び直す場面も描かれず、c291 の
// 「結論の出ないまま」「いつか続き」がただの未練のように軽い。
// 現行テキストに「保留」「誤差のまま」「誤差にしないで」
// 「終わらせたくて」は 0 件。
// 対応：c1190「約束です。」の直後・c290「あなたも。」の直前に、
// 同じ駅ホームの続きとして挿入する。凛は「誤差ゼロは、無理よ。
// 言えないままの気持ちまで、誤差にしないで」と小さく衝突し、
// 悠太は「きれいに、終わらせたくて言いました」と自分の逃げを
// 認める。凛は「結論は、保留。それでいいの」と結論の出ない
// ことを自分の言葉で選び、悠太は「誤差のまま、覚えてます。
// 続きは、いつか」と支え方を変え、凛は「……ええ。それで、
// いいわ」と受けて c290「あなたも。」へ接続する。時計の場面の
// 47分と3分、c291 の「結論の出ないまま」「いつか続き」が、
// 二人で選んだ保留として読めるようになる。NORMAL の距離
// （別れそのもの、c291 のエンド）は変えない。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_rin_normal_error_zero_c1512.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const SCENE = [
  ['c1512', '', '凛は少しだけ目を伏せた。約束の言葉は、彼女の耳には別の響きで届いたようだった。発車ベルが、少しずつ近づいてきていた。', 'c1513'],
  ['c1513', '凛', '誤差ゼロは、', 'c1514'],
  ['c1514', '凛', '無理よ', 'c1515'],
  ['c1515', '悠太', 'え？', 'c1516'],
  ['c1516', '凛', '言えないままの', 'c1517'],
  ['c1517', '凛', '気持ちまで、', 'c1518'],
  ['c1518', '凛', '誤差にしないで', 'c1519'],
  ['c1519', '悠太', 'ごめんなさい', 'c1520'],
  ['c1520', '悠太', 'きれいに、', 'c1521'],
  ['c1521', '悠太', '終わらせたくて', 'c1522'],
  ['c1522', '悠太', '言いました', 'c1523'],
  ['c1523', '凛', '……ううん', 'c1524'],
  ['c1524', '凛', '結論は、保留', 'c1525'],
  ['c1525', '凛', 'それでいいの', 'c1526'],
  ['c1526', '悠太', '誤差のまま、', 'c1527'],
  ['c1527', '悠太', '覚えてます', 'c1528'],
  ['c1528', '悠太', '続きは、いつか', 'c1529'],
  ['c1529', '凛', '……ええ', 'c1530'],
  ['c1530', '凛', 'それで、いいわ', 'c290'],
];

// 判定ゲート：c228（stand>=1 で c229、他は c270=NORMAL）、
// c229（join>=1 で c230=GOOD、他は c270=NORMAL）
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
// 挿入点：c1190（現行 jump は c290）と c290
const p1 = g.scenes.find(x => x.id === 'c1190');
if (!p1 || p1.jump !== 'c290' || !(p1.text || '').includes('約束です')) {
  throw new Error(`c1190 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'c290').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['c1190'])) {
  throw new Error(`c290 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c290');
if (!m1 || m1.name !== '凛' || !(m1.text || '').includes('あなたも')) {
  throw new Error(`c290 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：誤差ゼロ c434、時計 c1247、47分/3分 c1260、反響先 c291
const c434 = g.scenes.find(x => x.id === 'c434');
if (!c434 || !(c434.text || '').includes('誤差ゼロ')) {
  throw new Error(`c434 mismatch: ${JSON.stringify(c434)}`);
}
const c1247 = g.scenes.find(x => x.id === 'c1247');
if (!c1247 || !(c1247.text || '').includes('秒針つきの時計')) {
  throw new Error(`c1247 mismatch: ${JSON.stringify(c1247)}`);
}
const c1260 = g.scenes.find(x => x.id === 'c1260');
if (!c1260 || !(c1260.text || '').includes('47分あった夜も、3分しかない夕方も')) {
  throw new Error(`c1260 mismatch: ${JSON.stringify(c1260)}`);
}
const c291 = g.scenes.find(x => x.id === 'c291');
if (!c291 || !(c291.text || '').includes('結論の出ないまま') || !(c291.text || '').includes('いつか続き')) {
  throw new Error(`c291 mismatch: ${JSON.stringify(c291)}`);
}
// 前提：現行テキストに「保留」「誤差のまま」「誤差にしないで」「終わらせたくて」は 0 件
if (g.scenes.some(n => (n.text || '').includes('保留'))) throw new Error('unexpected existing text: 保留');
if (g.scenes.some(n => (n.text || '').includes('誤差のまま'))) throw new Error('unexpected existing text: 誤差のまま');
if (g.scenes.some(n => (n.text || '').includes('誤差にしないで'))) throw new Error('unexpected existing text: 誤差にしないで');
if (g.scenes.some(n => (n.text || '').includes('終わらせたくて'))) throw new Error('unexpected existing text: 終わらせたくて');
// フラグ付き状態探索（end ノードで停止）：挿入点 c1190 への全到達状態が
// NORMAL（c270 通過済み・c230 未通過）のみであること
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
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1190') {
    anchorHits++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: c1190=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1190').jump = 'c1512';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1190 -> c1512..c1530 -> c290 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
