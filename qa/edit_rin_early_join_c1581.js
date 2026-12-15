// W2 質的改善：凛編 序盤（悠太の「今夜のこと。」直後、
// c1057→選択肢 c49 の直前）に、帰れば楽になれるという悠太の逃げへの
// すれ違いと、手伝うこと／帰ることの選び直し c1581-c1609 を挿入する
// 診断（2026-12-15 15:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて一度も
// ない」と指摘する。現行テキストは生データ提出を求める真壁の筋に置き
// 換わっており、その序盤の山場候補として再実験への参加を決める場面を
// 再照合した。凛が三日前から毎晩一人で再実験を続け（c37-c1197）、
// バレれば助成金打ち切り・研究室解散（c39-c586）と明かし、小野寺を
// 最終電車へ帰し（c45-c697）、地の文が「今夜も帰れない。それが地獄の
// 一週間の始まりだった」（c46）と告げ、悠太が「凛さん、俺に決めさせて
// ください、今夜のこと」（c48-c1057）と言った直後に、選択肢 c49
// 「俺も、夜の再実験を手伝います／今夜は帰ります。明日考えます」へ
// 直行していた。帰れば今夜の重さから逃げられるという悠太の誘惑も、
// 巻き込みたくない凛の突き放しも、三晩一人で戦ってきた凛を一人で
// 戦わせたくないという悠太の本音も描かれず、選択が勤勉か怠惰かに
// 見えた。回収 c1322-c1327「あの夜、手伝うと言ってくれた。一人で
// 抱えずに済んだの。だから今日も、二人で進むわ」／c1328-c1333「あの夜、
// 帰ると言ったのに、研究室へ戻って来てくれた」、NORMAL 側
// c1342-c1347／c1348-c1353 も、手伝うことと帰ることがどちらも彼女を
// 一人で戦わせない手だと選び直した場面を経ないため根拠が薄かった
// （「帰りたい」「逃げられます」「巻き込みたく」「一人で戦わせ」
// 「手伝うなら」「共犯として」「帰るなら、」「必ず戻ります」
// 「手伝うことも、帰ることも」「一人で戦わせないため」は現行テキストに
// 0 件）。
// 対応：c1057 の直後・選択肢 c49 の直前に同じ研究室の続きとして
// 挿入する。悠太は「正直、帰りたいです。帰れば、逃げられます」と
// 逃げを口にするが、凛は「帰って、いいのよ。巻き込みたく、ないの」と
// 小さく衝突する。悠太は「でも、三日も一人で、毎晩。一人で戦わせたく、
// ないです」と本音を認め、凛は「……悠太」と言葉を失う。悠太は
// 「手伝うなら、共犯として最後まで。帰るなら、必ず戻ります」と
// 向き合い方を選び直し、凛は「戻る、約束ね」と受けて、地の文
// 「手伝うことも、帰ることも、凛さんを一人で戦わせないための手だった」
// で選択肢 c49 へ接続する。二つの選択肢が逃げを引っ込めた後の具体的な
// 手として読めるようになり、join 側 c50「俺も手伝います。再実験、二人で
// 終わらせましょう」も leave 側 c54「今夜は帰ります。……明日、ちゃんと
// 考えますから、凛さん、待ってて」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1581', '', '「決めさせて」と言ったくせに、俺の足は帰り道を向いていた。帰れば、今夜の重さは凛さん一人のものになる。それが、楽だった。', 'c1582'],
  ['c1582', '悠太', '正直、帰りたい', 'c1583'],
  ['c1583', '悠太', 'です', 'c1584'],
  ['c1584', '凛', '帰って、いいのよ', 'c1585', { face: 'serious', char: true }],
  ['c1585', '悠太', '帰れば、', 'c1586'],
  ['c1586', '悠太', '逃げられます', 'c1587'],
  ['c1587', '凛', '逃げて、いいの', 'c1588', { face: 'serious', char: true }],
  ['c1588', '凛', '巻き込みたく、', 'c1589', { face: 'serious', char: true }],
  ['c1589', '凛', 'ないの', 'c1590', { face: 'serious', char: true }],
  ['c1590', '悠太', 'でも、三日も', 'c1591'],
  ['c1591', '悠太', '一人で、毎晩', 'c1592'],
  ['c1592', '凛', '私の、仕事よ', 'c1593', { face: 'sad', char: true }],
  ['c1593', '悠太', '一人で戦わせ', 'c1594'],
  ['c1594', '悠太', 'たく、ないです', 'c1595'],
  ['c1595', '凛', '……悠太', 'c1596', { face: 'sad', char: true }],
  ['c1596', '悠太', '手伝うなら、', 'c1597'],
  ['c1597', '悠太', '共犯として', 'c1598'],
  ['c1598', '悠太', '最後まで', 'c1599'],
  ['c1599', '悠太', '帰るなら、', 'c1600'],
  ['c1600', '悠太', '必ず戻ります', 'c1601'],
  ['c1601', '凛', '戻る、約束ね', 'c1602', { face: 'smile', char: true }],
  ['c1602', '悠太', '約束、します', 'c1603'],
  ['c1603', '凛', '……決めて、', 'c1604', { face: 'smile', char: true }],
  ['c1604', '凛', '悠太', 'c1605', { face: 'smile', char: true }],
  ['c1605', '', '手伝うことも、帰ることも、凛さんを一人で戦わせないための手だった。培養器の低い唸りが、答えを待っていた。', 'c49'],
];

// 判定ゲート：c229 join → GOOD c230 / NORMAL c270
const gate = g.scenes.find(x => x.id === 'c229');
if (!gate || !gate.branch || gate.branch.flag !== 'join' || gate.branch.min !== 1 ||
    gate.branch.then !== 'c230' || gate.branch.else !== 'c270') {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：c1057（今夜のこと。）、現行 jump は c49、c49 の前任は c1057 のみ
const p = g.scenes.find(x => x.id === 'c1057');
if (!p || p.jump !== 'c49' || p.name !== '悠太' || !(p.text || '').includes('今夜のこと。')) {
  throw new Error(`c1057 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'c49').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['c1057'])) {
  throw new Error(`c49 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c49');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c50' || m1.choice[1].jump !== 'c54' ||
    !m1.choice[0].set || m1.choice[0].set.join !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.join !== 0) {
  throw new Error(`c49 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：私が見つけたのは c37、逃したわね c47、正確すぎ c48、
// join 側 c50、leave 側 c54、回収 c1322/c1328/c1342/c1348
const checks = [
  ['c37', '私が見つけたのは'], ['c47', '……逃したわね。'], ['c48', '正確すぎ'],
  ['c50', '俺も手伝います。'], ['c54', '今夜は帰ります。'],
  ['c1322', 'あの夜、手伝うと'], ['c1328', 'あの夜、帰ると'],
  ['c1342', 'あの夜、手伝って'], ['c1348', 'あの夜も、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['帰りたい', '逃げられます', '巻き込みたく', '一人で戦わせ', '手伝うなら', '共犯として', '帰るなら、', '必ず戻ります', '手伝うことも、帰ることも', '一人で戦わせないため']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1057 への全到達状態が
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
  if (id === 'c1057') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`c1057 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: c1057=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1057').jump = 'c1581';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1057 -> c1581..c1605 -> c49 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
