// W2 質的改善：凛編 中盤（真壁の訪問の直後、c1327/c1333→選択肢 c91 の直前）に
// 「真壁を追えば守れる」という悠太の焦りへの小さなすれ違いと、
// 支え方を二人で選び直す場面 c1531-c1555 を挿入する
// 診断（2026-12-15 06:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無、遠距離の火種は一言で蒸発」と指摘するが、
// 現行テキストは生データ提出を求める真壁（監査委員）の筋に置き換わっている。
// その中盤の山場候補として、真壁が「楽しみにしているよ。本番で会おう」と
// 去り（c87-c1185）、凛が「知っていても同じこと。再実験を終わらせるだけよ、
// 私たちは」（c90-c659）と受け、join 回収で「だから今日も、二人で進むわ」
// （c1327/c1333）と言った直後に、選択肢 c91「廊下で真壁を追い、探りをかわす／
// 研究室に残り、凛の作業を支える」へ直行していた。「二人で進む」と言った
// 直後に凛を置いて廊下へ出る選択肢へのすれ違いも、追うことが守ることだと
// 焦る悠太の気持ちも描かれず、選択の重みが薄かった（「置いて、」「悔しくて」
// 「何になるの」「見ていて」「声をかけて」は現行テキストに 0 件）。
// 対応：c1327/c1333「二人で進むわ。」の直後・選択肢 c91 の直前に同じ研究室の
// 続きとして挿入する。悠太は「真壁先生を、追います」と焦りを口にするが、
// 凛は「追って、何になるの。私を置いて、廊下へ行くの？」と小さく衝突する。
// 悠太は「守りたいんです。何もできないのが、悔しくて」と焦りの正体を認め、
// 凛は「守るのは、追うだけじゃない。ここで、私とデータを見ていて」と
// 支え方を自分の言葉で選び直す。悠太は「追うにしても、声をかけてから」と
// 受け、地の文「支え方は、二つある気がした」で選択肢 c91 へ接続する。
// 二つの選択肢（追う／残る）が、置いていくことと支えることの違いを
// 選び直した後の具体的な手として読めるようになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1531', '', '真壁の笑顔の圧が、部屋に残っていた。俺は椅子を立った。廊下へ出れば、まだ間に合う気がした。', 'c1532'],
  ['c1532', '悠太', '真壁先生を、', 'c1533'],
  ['c1533', '悠太', '追います', 'c1534'],
  ['c1534', '凛', '追って、', 'c1535', { face: 'serious', char: true }],
  ['c1535', '凛', '何になるの', 'c1536', { face: 'serious', char: true }],
  ['c1536', '悠太', '何か、', 'c1537'],
  ['c1537', '悠太', '聞き出せるかも', 'c1538'],
  ['c1538', '凛', '私を置いて、', 'c1539', { face: 'sad', char: true }],
  ['c1539', '凛', '廊下へ行くの？', 'c1540', { face: 'sad', char: true }],
  ['c1540', '凛', '二人で進むって、', 'c1541', { face: 'sad', char: true }],
  ['c1541', '凛', '言ったのに', 'c1542', { face: 'sad', char: true }],
  ['c1542', '悠太', 'ごめんなさい', 'c1543'],
  ['c1543', '悠太', '守りたいんです', 'c1544'],
  ['c1544', '悠太', '何もできないのが', 'c1545'],
  ['c1545', '悠太', '悔しくて', 'c1546'],
  ['c1546', '凛', '……うん', 'c1547', { face: 'sad', char: true }],
  ['c1547', '凛', '守るのは、', 'c1548', { face: 'serious', char: true }],
  ['c1548', '凛', '追うだけじゃない', 'c1549', { face: 'serious', char: true }],
  ['c1549', '凛', 'ここで、私と', 'c1550', { face: 'serious', char: true }],
  ['c1550', '凛', 'データを見ていて', 'c1551', { face: 'serious', char: true }],
  ['c1551', '悠太', '分かりました', 'c1552'],
  ['c1552', '悠太', '追うにしても、', 'c1553'],
  ['c1553', '悠太', '声をかけてから', 'c1554'],
  ['c1554', '悠太', '置いていきません', 'c1555'],
  ['c1555', '', '追うか、残るか。どちらも、一人で抱えるためではない。支え方は、二つある気がした。', 'c91'],
];

// 判定ゲート：c228(stand)→c229(join)→c230=GOOD / c270=NORMAL
const gate = g.scenes.find(x => x.id === 'c228');
if (!gate || !gate.branch || gate.branch.flag !== 'stand' || gate.branch.min !== 1 ||
    gate.branch.then !== 'c229' || gate.branch.else !== 'c270') {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || !gate2.branch || gate2.branch.flag !== 'join' || gate2.branch.min !== 1 ||
    gate2.branch.then !== 'c230' || gate2.branch.else !== 'c270') {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2)}`);
}
// 挿入点：c1327/c1333（凛「二人で進むわ。」、現行 jump は c91）と選択肢 c91
for (const pid of ['c1327', 'c1333']) {
  const p = g.scenes.find(x => x.id === pid);
  if (!p || p.jump !== 'c91' || p.name !== '凛' || !(p.text || '').includes('二人で進む')) {
    throw new Error(`${pid} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = g.scenes.filter(n => n.jump === 'c91').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['c1327', 'c1333'])) {
  throw new Error(`c91 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c91');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c92' || m1.choice[1].jump !== 'c96') {
  throw new Error(`c91 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：真壁の去り際 c87、凛の受け c295、追う側 c92・残る側 c96
const c87 = g.scenes.find(x => x.id === 'c87');
if (!c87 || !(c87.text || '').includes('楽しみにして')) {
  throw new Error(`c87 mismatch: ${JSON.stringify(c87)}`);
}
const c295 = g.scenes.find(x => x.id === 'c295');
if (!c295 || !(c295.text || '').includes('再実験を終わらせる')) {
  throw new Error(`c295 mismatch: ${JSON.stringify(c295)}`);
}
const c92 = g.scenes.find(x => x.id === 'c92');
if (!c92 || !(c92.text || '').includes('真壁先生')) {
  throw new Error(`c92 mismatch: ${JSON.stringify(c92)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const p of ['置いて、', '悔しくて', '何になるの', '見ていて', '声をかけて', '置いていきません', '何もできないのが', '追うだけじゃない']) {
  if (g.scenes.some(n => (n.text || '').includes(p))) throw new Error(`unexpected existing text: ${p}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1327/c1333 への全到達状態が
// 判定ゲートの前（c230・c270 とも未通過）であること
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
  if (id === 'c1327' || id === 'c1333') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: c1327/c1333=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1327').jump = 'c1531';
g.scenes.find(x => x.id === 'c1333').jump = 'c1531';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1327/c1333 -> c1531..c1555 -> c91 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
