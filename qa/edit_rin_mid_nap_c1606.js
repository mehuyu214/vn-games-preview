// W2 質的改善：凛編 中盤（c734→選択肢 c126 の直前）に、
// 頼ってほしいだけの肩貸しと断られずに済むコーヒーへのすれ違いと、
// 肩を貸すこと／コーヒーを淹れることの選び直し c1606-c1631 を挿入する
// 診断（2026-12-15 23:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは再実験と真壁の照合の筋に
// 置き換わっており、その中盤の山場候補として深夜の仮眠の場面を
// 再照合した（c91 の真壁場面は c1531-c1555 で対応済みのため c126 を対象）。
// 再実験が7割まで進み（c120）、凛が「平気よ、まだ平気」（c125）
// 「あと少しだけ、付き合って、悠太、お願い」（c754-c734）と言った
// 直後に、選択肢 c126「肩を貸して、仮眠させる／熱いコーヒーを
// 淹れて起こす」へ直行していた。肩を貸すことが彼女に弱さを見せさせ、
// 頼ってほしいだけの押しつけと紙一重であることも、コーヒーを淹れる
// ことが断られずに済む楽さの代わりに疲れた体を起こし続けることと
// 表裏であることも描かれず、選択が優しさか気遣いかに見えた。
// 回収 c1277-c1283「あの夜、肩を貸してくれた。三十分、眠れた。
// 人に頼れたのは初めてだった」／c1284-c1290「あの夜、熱いコーヒーを
// 淹れてくれた。起きていられた。あなたのおかげ」、NORMAL 側
// c1371-c1376／c1377-c1382、GOOD 側 c1441-c1448／c1449-c1456 も、
// 肩を貸すこととコーヒーを淹れることがどちらも彼女に一人で耐えさせ
// ない手だと選び直した場面を経ないため根拠が薄かった（「貸したいです」
// 「ほしいだけかも」「頼る練習に」「断られずに」「頼るのが」「怖いよ」
// 「誤差なく起こします」「見守ります」「隣で数値を」「一人で耐え」
// 「させません」「眠るか、見るか」「一人じゃないね」「弱さの隣」は
// 現行テキストに 0 件）。
// 対応：c734 の直後・選択肢 c126 の直前に同じ深夜の研究室の続きとして
// 挿入する。悠太は「肩を、貸したいです。でも、頼ってほしいだけかも」と
// 頼ってほしいだけの気持ちを口にするが、凛は「頼る練習にしないで」と
// 小さく衝突する。悠太は「コーヒーは楽なんです。断られずに済むから」と
// 逃げの正体を認め、凛は「平気、はね。頼るのが怖いよ」と本音を口にする。
// 悠太は「肩なら、誤差なく起こします。数値は、見守ります。コーヒーなら、
// 隣で数値を一緒に見ます。一人で耐えさせません」と向き合い方を選び直し、
// 凛は「眠るか、見るか。どちらも、一人じゃないね」と受けて、
// 地の文「肩を貸すことも、コーヒーを淹れることも、彼女に一人で耐えさせず、
// 弱さの隣に立つための手だった」で選択肢 c126 へ接続する。二つの
// 選択肢が頼ってほしいだけの押しつけと断られずに済む逃げを引っ込めた
// 後の具体的な手として読めるようになり、close=1 側 c127「30分だけ
// 仮眠を」→c128「学部生の肩で寝る」→c130「30分だけ。誤差なく起こしてね」も
// close=0 側 c131「コーヒーです、熱いやつ」→c132「助かるわ」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1606', '', '再実験は7割。凛の「平気」は、残り3割を一人で耐えるための言葉だった。肩を貸せば、彼女に弱さを見せさせることになる。コーヒーを淹れれば、弱さを見せずに済む代わりに、疲れた体を起こし続けることになる。どちらも、そのままでは支えではなかった。', 'c1607'],
  ['c1607', '悠太', '肩を、貸したいです', 'c1608'],
  ['c1608', '悠太', 'でも、頼って', 'c1609'],
  ['c1609', '悠太', 'ほしいだけかも', 'c1610'],
  ['c1610', '凛', '頼る練習に', 'c1611', { face: 'serious', char: true }],
  ['c1611', '凛', 'しないで', 'c1612', { face: 'serious', char: true }],
  ['c1612', '悠太', 'コーヒーは', 'c1613'],
  ['c1613', '悠太', '楽なんです', 'c1614'],
  ['c1614', '悠太', '断られずに', 'c1615'],
  ['c1615', '悠太', '済むから', 'c1616'],
  ['c1616', '凛', '平気、はね', 'c1617', { face: 'sleepy', char: true }],
  ['c1617', '凛', '頼るのが', 'c1618', { face: 'sleepy', char: true }],
  ['c1618', '凛', '怖いよ', 'c1619', { face: 'sleepy', char: true }],
  ['c1619', '悠太', '肩なら、', 'c1620'],
  ['c1620', '悠太', '誤差なく起こします', 'c1621'],
  ['c1621', '悠太', '数値は、', 'c1622'],
  ['c1622', '悠太', '見守ります', 'c1623'],
  ['c1623', '悠太', 'コーヒーなら、', 'c1624'],
  ['c1624', '悠太', '隣で数値を', 'c1625'],
  ['c1625', '悠太', '一緒に見ます', 'c1626'],
  ['c1626', '悠太', '一人で耐え', 'c1627'],
  ['c1627', '悠太', 'させません', 'c1628'],
  ['c1628', '凛', '眠るか、見るか', 'c1629', { face: 'serious', char: true }],
  ['c1629', '凛', 'どちらも、', 'c1630', { face: 'serious', char: true }],
  ['c1630', '凛', '一人じゃないね', 'c1631', { face: 'serious', char: true }],
  ['c1631', '', '肩を貸すことも、コーヒーを淹れることも、彼女に一人で耐えさせず、弱さの隣に立つための手だった。培養器の唸りが、夜の研究室に低く響いていた。', 'c126'],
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
// 挿入点：c734（jump c126、text 悠太、お願い。）、c126 の前任はこの1件のみ
const p = g.scenes.find(x => x.id === 'c734');
if (!p || p.jump !== 'c126' || p.choice || p.branch || p.end ||
    p.name !== '凛' || p.text !== '悠太、お願い。') {
  throw new Error(`c734 mismatch: ${JSON.stringify(p)}`);
}
const preds = [];
g.scenes.forEach(n => {
  if (n.jump === 'c126') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'c126') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'c126' || n.branch.else === 'c126')) preds.push(n.id);
});
if (preds.sort().join(',') !== 'c734') {
  throw new Error(`c126 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c126');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c127' || m1.choice[1].jump !== 'c131' ||
    !m1.choice[0].set || m1.choice[0].set.close !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.close !== 0) {
  throw new Error(`c126 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：平気 c125、あと少し c754、close=1 側 c127/c128/c1003、
// close=0 側 c131/c132、回収 c1277/c1284/c1371/c1377/c1441/c1449
const checks = [
  ['c125', '平気よ、まだ平気。'], ['c754', '……あと少し'],
  ['c127', '30分だけ仮眠を。'], ['c128', '学部生の肩で寝る'],
  ['c1003', '30分だけ。'], ['c131', 'コーヒーです、'],
  ['c132', '助かるわ。'], ['c1277', 'あの夜、肩を'],
  ['c1284', 'あの夜、熱い'], ['c1371', 'あの夜、肩を'],
  ['c1377', 'あの夜、熱い'], ['c1441', 'あの夜、肩を'],
  ['c1449', 'あの夜、熱い'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['貸したいです', 'ほしいだけかも', '頼る練習に', '断られずに', '頼るのが', '怖いよ', '誤差なく起こします', '見守ります', '隣で数値を', '一人で耐え', 'させません', '眠るか、見るか', '一人じゃないね', '弱さの隣', '平気、はね', '楽なんです']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c734 への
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
  if (id === 'c734') {
    hits++;
    if (isGood || isNormal) throw new Error(`c734 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor reachability: c734=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c734').jump = 'c1606';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c734 -> c1606..c1631 -> c126 (${SCENE.length} new nodes, anchor hits c734=${hits})`);
