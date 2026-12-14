// W2 質的改善：セレナ編 NORMAL ルートに「幸せに、という無難な
// 別れの言葉への小さなすれ違いと、本当の言葉を一つ置いていく
// 選び直し」e1215-e1234 を挿入する
// 診断（2026-12-15 03:46 ラン、現行テキスト照合）：前ラン候補
// 「セレナ NORMAL のエンディング場面と接続できる小さな対立」に
// 対応。これで全5作品の NORMAL に小さな対立が揃う。現行 NORMAL の
// 玄関の別れは、判定「保留、ですわ」（e648）と悠太の自責
// （e999-e1005「無難に返した。あの一言が、今日の保留を決めた」）
// を経て、悠太が「セレナも。……お元気で。幸せに。」
// （e284/e544/e720）と言い、誰の返事もなく e285「霧の山道を、
// 一人で降りた」へ直行する。保留を決めた「無難な一言」と同じ
// 種類の別れの言葉へのすれ違いも、判定は保留でも言葉まで保留に
// しないことを二人が選び直す場面も描かれず、e285「言えなかった
// 一言は、ポケットの中で今も温かい」と締めの e286/e560
// 「いつか、きっと――今度こそ」がただの未練のように軽い。
// 現行テキストに「保留にしないで」「幸せに、って」「帰りたく、
// ない」「きれいに去りたくて」「本当の言葉を一つ」は 0 件。
// 対応：e720「幸せに。」の直後・e285 の直前に、同じ玄関の続き
// として挿入する。セレナは「幸せに、って何？ 無難な、言葉ですわ」
// と小さく衝突し、悠太は「きれいに去りたくて、言いました」と
// 自分の逃げを認める。セレナは「判定は、保留。言葉は、保留に
// しないで。本当の言葉を一つ」と選び、悠太は「……帰りたく、
// ないです」と教師でない本当の言葉を一つ置く。セレナは「その
// 言葉、覚えておきます」と受けて e285 へ接続する。e285 の
// 「言えなかった一言」（e1174「好きですと、言えなかった」）は
// そのまま残り、e286/e560 の「今度こそ」が、言葉を一つ置けた
// 後の決意として読めるようになる。NORMAL の距離（扉は開かない
// まま、e285 の別れ、e560 のエンド）は変えない。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_serena_normal_farewell_e1215.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const SCENE = [
  ['e1215', '', 'セレナは少しだけ目を伏せた。別れの言葉は、彼女の耳には別の響きで届いたようだった。玄関の扉の向こうで、霧が濃くなっていた。', 'e1216'],
  ['e1216', 'セレナ', '幸せに、って', 'e1217'],
  ['e1217', 'セレナ', '何？', 'e1218'],
  ['e1218', '悠太', 'え？', 'e1219'],
  ['e1219', 'セレナ', '無難な、', 'e1220'],
  ['e1220', 'セレナ', '言葉ですわ', 'e1221'],
  ['e1221', '悠太', 'ごめんなさい', 'e1222'],
  ['e1222', '悠太', 'きれいに、', 'e1223'],
  ['e1223', '悠太', '去りたくて', 'e1224'],
  ['e1224', '悠太', '言いました', 'e1225'],
  ['e1225', 'セレナ', '……ううん', 'e1226'],
  ['e1226', 'セレナ', '判定は、保留', 'e1227'],
  ['e1227', 'セレナ', '言葉は、', 'e1228'],
  ['e1228', 'セレナ', '保留にしないで', 'e1229'],
  ['e1229', 'セレナ', '本当の言葉を', 'e1230'],
  ['e1230', 'セレナ', '一つ', 'e1231'],
  ['e1231', '悠太', '……帰りたく、', 'e1232'],
  ['e1232', '悠太', 'ないです', 'e1233'],
  ['e1233', 'セレナ', '……ええ', 'e1234'],
  ['e1234', 'セレナ', '覚えておきます', 'e285'],
];

// 判定ゲート：e235（love>=4 で e236=GOOD、他は e270=NORMAL）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：e720（現行 jump は e285）と e285
const p1 = g.scenes.find(x => x.id === 'e720');
if (!p1 || p1.jump !== 'e285' || !(p1.text || '').includes('幸せに')) {
  throw new Error(`e720 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'e285').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['e720'])) {
  throw new Error(`e285 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e285');
if (!m1 || !(m1.text || '').includes('言えなかった一言は、ポケットの中で今も温かい')) {
  throw new Error(`e285 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：保留 e648、無難 e1002、言えなかった e1174、反響先 e286/e560
const e648 = g.scenes.find(x => x.id === 'e648');
if (!e648 || !(e648.text || '').includes('保留')) {
  throw new Error(`e648 mismatch: ${JSON.stringify(e648)}`);
}
const e1002 = g.scenes.find(x => x.id === 'e1002');
if (!e1002 || !(e1002.text || '').includes('無難に返した')) {
  throw new Error(`e1002 mismatch: ${JSON.stringify(e1002)}`);
}
const e1174 = g.scenes.find(x => x.id === 'e1174');
if (!e1174 || !(e1174.text || '').includes('好きですと')) {
  throw new Error(`e1174 mismatch: ${JSON.stringify(e1174)}`);
}
const e560 = g.scenes.find(x => x.id === 'e560');
if (!e560 || !e560.end || !(e560.text || '').includes('今度こそ')) {
  throw new Error(`e560 mismatch: ${JSON.stringify(e560)}`);
}
// 前提：現行テキストに「保留にしないで」「幸せに、って」「帰りたく、ない」「きれいに去りたくて」「本当の言葉を一つ」は 0 件
if (g.scenes.some(n => (n.text || '').includes('保留にしないで'))) throw new Error('unexpected existing text: 保留にしないで');
if (g.scenes.some(n => (n.text || '').includes('幸せに、って'))) throw new Error('unexpected existing text: 幸せに、って');
if (g.scenes.some(n => (n.text || '').includes('帰りたく、ない'))) throw new Error('unexpected existing text: 帰りたく、ない');
if (g.scenes.some(n => (n.text || '').includes('きれいに去りたくて'))) throw new Error('unexpected existing text: きれいに去りたくて');
if (g.scenes.some(n => (n.text || '').includes('本当の言葉を一つ'))) throw new Error('unexpected existing text: 本当の言葉を一つ');
// フラグ付き状態探索（end ノードで停止）：挿入点 e720 への全到達状態が
// NORMAL（e270 通過済み・e236 未通過）のみであること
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
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e720') {
    anchorHits++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: e720=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e720').jump = 'e1215';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e720 -> e1215..e1234 -> e285 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
