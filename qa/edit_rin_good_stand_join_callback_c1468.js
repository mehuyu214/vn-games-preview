// W2 質的改善：凛編の判定フラグ stand／join に GOOD エンディングの
// 線形回収 c1468-c1481 を与える
// 診断（2026-12-14 15:46 ランの監査）：判定フラグの両エンディング回収に
// 残りがあり、凛 stand/join は GOOD 回収なし（桜 trust は前ランで完了）。
// 凛の判定ゲートは c228（stand>=1）→ c229（join>=1）→ c230（GOOD）で、
// どちらか0なら c270（NORMAL）。GOOD 到達時は stand=1 かつ join=1 のみ
// （状態探索で検証）ため、分岐は作らず両決断の事実を線形に回収する。
// 対応1（join）：数週間後の研究室、悠太の「共犯、ですよね」c1215 への
// 凛の「あの時の話でしょ。」c1217 の直後・悠太の「隣にいてって、」c1218
// の直前に「あの夜、手伝うと言ってくれた。一人じゃ、なかった。あの夜から、
// 二人なの。」を挿入する。「隣にいてって、約束しましたよね」へ直接接続し、
// 数週間後の場面で再実験の夜の決断を閉じる。途中の join 回収 c1321
// （「だから今日も、二人で進むわ」→ c91）とは場面・時制を分けた（こちらは
// GOOD の数週間後、あの夜から二人という完了形）。
// 対応2（stand）：一年後の「もう数えなくていいか、私たちには。」c708 の
// 直後・open 回収 c1457 の直前に「発表の日、隣に立ってくれた。一緒に、
// 頭を下げた。あの隣が、今も続くの。」を挿入する。open 回収を経て
// 「帰る場所、同じですもんね。俺たちの家に、二人で帰るんですから」c264
// と結婚 c265 へ接続し、発表の日の隣が今の家につながる形にした。
// 判定前の stand 回収 c1306（「だから今夜も、隣で聞いてほしいの」→ c228）
// とは場面・時制を分けた（こちらは一年後、あの隣が今も続くという継続形）。
// NORMAL 側の stand/join 回収 c1334/c1335（「その距離が、今も残ってるの」）
// の反転として対になる。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_rin_good_stand_join_callback_c1468.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const JOIN = [
  ['c1468', '凛', 'あの夜、', 'c1469'],
  ['c1469', '凛', '手伝うと', 'c1470'],
  ['c1470', '凛', '言ってくれた。', 'c1471'],
  ['c1471', '凛', '一人じゃ、', 'c1472'],
  ['c1472', '凛', 'なかった。', 'c1473'],
  ['c1473', '凛', 'あの夜から、', 'c1474'],
  ['c1474', '凛', '二人なの。', 'c1218'],
];
const STAND = [
  ['c1475', '凛', '発表の日、', 'c1476'],
  ['c1476', '凛', '隣に立って', 'c1477'],
  ['c1477', '凛', 'くれた。', 'c1478'],
  ['c1478', '凛', '一緒に、', 'c1479'],
  ['c1479', '凛', '頭を下げた。', 'c1480'],
  ['c1480', '凛', 'あの隣が、', 'c1481'],
  ['c1481', '凛', '今も続くの。', 'c1457'],
];

// 判定ゲート c228（stand>=1 で c229、他は c270）／c229（join>=1 で c230、他は c270）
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
// join 挿入点 c1217（凛「あの時の話でしょ。」、jump で c1218 へ）と前任 c1216
const a1 = g.scenes.find(x => x.id === 'c1217');
const a1p = g.scenes.find(x => x.id === 'c1216');
if (!a1 || a1.jump !== 'c1218' || a1.name !== '凛' || a1.text !== 'あの時の話でしょ。' ||
    !a1p || a1p.jump !== 'c1217' || a1p.name !== '凛' || a1p.text !== '……それは、') {
  throw new Error(`c1217 mismatch: ${JSON.stringify(a1)} ${JSON.stringify(a1p)}`);
}
// join 合流点 c1218（悠太「隣にいてって、」）
const m1 = g.scenes.find(x => x.id === 'c1218');
if (!m1 || m1.name !== '悠太' || m1.text !== '隣にいてって、' || m1.jump !== 'c1219') {
  throw new Error(`c1218 mismatch: ${JSON.stringify(m1)}`);
}
// stand 挿入点 c708（凛「私たちには。」、jump で c1457 へ）と open 回収 c1457
const a2 = g.scenes.find(x => x.id === 'c708');
const m2 = g.scenes.find(x => x.id === 'c1457');
if (!a2 || a2.jump !== 'c1457' || a2.name !== '凛' || a2.text !== '私たちには。' ||
    !m2 || !m2.branch || m2.branch.flag !== 'open' || m2.branch.min !== 1 ||
    m2.branch.then !== 'c1458' || m2.branch.else !== 'c1463') {
  throw new Error(`c708/c1457 mismatch: ${JSON.stringify(a2)} ${JSON.stringify(m2)}`);
}
// open 回収の両合流点（c1462／c1467 → c264）と c264
for (const id of ['c1462', 'c1467']) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.jump !== 'c264') throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
const c264 = g.scenes.find(x => x.id === 'c264');
if (!c264 || c264.name !== '悠太' || c264.text !== '帰る場所、') {
  throw new Error(`c264 mismatch: ${JSON.stringify(c264)}`);
}
// 判定前の stand 回収 c1306（場面を分ける前提）と途中の join 回収 c1321
const p1 = g.scenes.find(x => x.id === 'c1306');
if (!p1 || !p1.branch || p1.branch.flag !== 'stand' || p1.branch.min !== 1 ||
    p1.branch.then !== 'c1307' || p1.branch.else !== 'c1314') {
  throw new Error(`c1306 branch mismatch: ${JSON.stringify(p1)}`);
}
const p2 = g.scenes.find(x => x.id === 'c1321');
if (!p2 || !p2.branch || p2.branch.flag !== 'join' || p2.branch.min !== 1 ||
    p2.branch.then !== 'c1322' || p2.branch.else !== 'c1328') {
  throw new Error(`c1321 branch mismatch: ${JSON.stringify(p2)}`);
}
// NORMAL 側の stand/join 回収 c1334/c1335（反転の対の前提）
const n1 = g.scenes.find(x => x.id === 'c1334');
if (!n1 || !n1.branch || n1.branch.flag !== 'stand' || n1.branch.min !== 1 ||
    n1.branch.then !== 'c1336' || n1.branch.else !== 'c1335') {
  throw new Error(`c1334 branch mismatch: ${JSON.stringify(n1)}`);
}
const n2 = g.scenes.find(x => x.id === 'c1335');
if (!n2 || !n2.branch || n2.branch.flag !== 'join' || n2.branch.min !== 1 ||
    n2.branch.then !== 'c1342' || n2.branch.else !== 'c1348') {
  throw new Error(`c1335 branch mismatch: ${JSON.stringify(n2)}`);
}
// stand／join の型前提を検証（設定箇所は c197／c49 のみ、各 1／0）
const c197 = g.scenes.find(x => x.id === 'c197');
if (!c197 || c197.choice[0].set.stand !== 1 || c197.choice[1].set.stand !== 0) {
  throw new Error(`c197 set mismatch: ${JSON.stringify(c197 && c197.choice)}`);
}
const c49 = g.scenes.find(x => x.id === 'c49');
if (!c49 || c49.choice[0].set.join !== 1 || c49.choice[1].set.join !== 0) {
  throw new Error(`c49 set mismatch: ${JSON.stringify(c49 && c49.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'stand' in c.set && n.id !== 'c197') throw new Error(`unexpected stand setter: ${n.id}`);
    if (c.set && 'join' in c.set && n.id !== 'c49') throw new Error(`unexpected join setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1217／c708 への全到達
// 状態が GOOD（c230 通過済み・c270 未通過・stand=1・join=1）のみである
// こと（線形回収の前提）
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
const anchorHits = { c1217: 0, c708: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1217' || id === 'c708') {
    anchorHits[id]++;
    if (!isGood || isNormal) throw new Error(`${id} reached off GOOD route: ${JSON.stringify(f)}`);
    if ((f.stand || 0) !== 1) throw new Error(`${id} reached with stand!=1: ${JSON.stringify(f)}`);
    if ((f.join || 0) !== 1) throw new Error(`${id} reached with join!=1: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits.c1217 || !anchorHits.c708) {
  throw new Error(`anchor reachability: ${JSON.stringify(anchorHits)}`);
}
for (const [id, name, text] of [...JOIN, ...STAND]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1217').jump = 'c1468';
g.scenes.find(x => x.id === 'c708').jump = 'c1475';
for (const [id, name, text, jump] of [...JOIN, ...STAND]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1217 -> c1468..c1474 -> c1218 / c708 -> c1475..c1481 -> c1457 (14 new nodes, anchors c1217=${anchorHits.c1217} c708=${anchorHits.c708})`);
