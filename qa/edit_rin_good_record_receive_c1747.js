// W2 質的改善：凛編 GOOD record回収直前（c1244→record回収 c1409 の直前）に、
// 記録を正しさの証拠・証明にしたい気持ちと「忘れませんよ」の記憶の言葉で
// 済ませる逃げ（時刻を数える楽さ）へのすれ違いと、残す／消すの選び直し
// c1747-c1773 を挿入する
// 診断（2026-12-17 01:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加すること。残候補例：凛編 GOOD c1409／c1422、凛編 NORMAL
// c1354、優奈編 NORMAL d1615／d1628、桜編 GOOD a1024／a1054」に対応し、
// 凛編 GOOD の record 回収 c1409 を照合した。判定ゲート c228-c229
// （stand 1以上かつ join 1以上）で GOOD に入り、数週間後の深夜の
// 研究室で照合表の分担をめぐる衝突（c1210-c1231、「頼るのは、甘えよ」
// 「分担です、二人の」「半分、ください」「終わったら、二人で最終電車に
// 乗るの」）と guard 回収 c1422（「今は二人で、守れるの」）を経て、
// 一年後の研究室で凛のポケットの秒針つき時計を見て悠太が「その時計、
// まだ持ってるんですね」（c1234-c1236）、凛が「当然よ。私の相棒だもの」
// （c1237-c1238）、悠太が「最終電車まであと47分、でしたね」
// （c1239-c1241）、凛が「よく覚えてるわ あの夜のことも」
// （c1242-c1243）、悠太が「忘れませんよ」（c1244）と返した直後に
// record 回収 c1409 へ直行していた。回収は型により「あの夜のログは、
// 残してくれた。時刻まで、証拠になった。あの記録が、私たちを守ったの。」
// （c1410-c1415、record=1）／「あの夜、フォルダは消した。記録は、
// 残らなかった。でも、あの夜から、始まったの。」（c1416-c1421、
// record=0）であり、合流直後に凛の「ふふ、なら」（c1245）と「凛は時計を
// ポケットへ戻した。数えるための時計は、いつの間にか思い出すための
// 時計になっていた」（c1246）、「もう数えなくていいか、私たちには」
// （c263-c708）が続く。だが現在場面で悠太は47分を数えて「忘れませんよ」
// と言うだけで、記録を残すことも消すこともあの夜を正しさの証明にせず
// 記憶の言葉で済ませもせず彼女が自分の言葉で「守ったの」「始まったの」
// と言えるようあの夜を二人で受け取るための手だったと選び直した場面を
// 経ていないため、「あの記録が、私たちを守ったの」「あの夜から、
// 始まったの」という彼女自身の言葉の帰属と、合流後の「数えるための
// 時計は思い出すための時計になっていた」「もう数えなくていいか」の
// 根拠が薄かった。分担をめぐる衝突（c1210-c1231、頼ることを甘えと
// する軸）と告白直前の選び直し（c1716-c1746、彼女の言葉を結果の証明に
// せず助手の顔に隠れない軸）、序盤の聞く／消すの選び直し
// （c1556-c1580、彼女を一人にしない軸）とは別に、ここではあの夜を
// 受け取る側が証拠の証明にも時刻を数える楽さにも逃げない姿勢そのものを
// 軸にした。
// 対応：c1244 の直後・record 回収 c1409 の直前に同じ研究室の続きとして
// 挿入した。悠太は「証拠にしたいです。でも、記録を正しさの証明にしたい
// だけかもしれません」と証明にしたい気持ちを口にするが、凛は「あの夜を、
// 証明にしないで」と小さく衝突する。悠太は「数えるのは楽です。時刻で
// 済むからです」と逃げの正体を認め、凛は「残したのも、消したのもあの夜
// なの。証明にされたらあの夜が、遠くなるの」と本音を口にする。悠太は
// 「残すなら、証明にせず残します。消すなら、記憶の言葉で済ませず
// 受け取ります」と向き合い方を選び直し、凛は「残すか、消すか。どちらも、
// あの夜ね」と受けて、地の文「記録を残すことも、フォルダを消すことも、
// あの夜を正しさの証明にせず、「忘れませんよ」の記憶の言葉で済ませもせず、
// 彼女が自分の言葉で「守ったの」「始まったの」と言えるよう、あの夜を
// 二人で受け取るための手だった。凛は時計の秒針を見た」で record 回収
// c1409 へ接続した。二つの回収型が証拠の証明にしたい気持ちと時刻を
// 数える楽さを引っ込めた後の彼女自身の言葉として読めるようになり、
// 合流後の「数えるための時計は思い出すための時計になっていた」も
// 「もう数えなくていいか」も時刻の証明の結論ではなくあの夜を二人で
// 受け取った者同士の言葉として地続きになった。edit スクリプトの
// フラグ付き状態探索で挿入点 c1244 への全到達状態が GOOD 判定通過後
// （c230 通過・c270 未通過）のみであり、record が 0／1 の両型とも
// 到達可能であることを検証済み。判定条件・既存セーブ互換は不変、台詞は
// 9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1747', '', '「忘れませんよ」と言えば、あの夜は記憶に残る。だが記録を証拠として残せば、あの夜は二人の正しさの証明に変わる。時刻を数えるだけでは、彼女の言葉であの夜を受け取ることにはならなかった。', 'c1748'],
  ['c1748', '悠太', '証拠にしたいです', 'c1749'],
  ['c1749', '悠太', 'でも、記録を', 'c1750'],
  ['c1750', '悠太', '正しさの証明に', 'c1751'],
  ['c1751', '悠太', 'したいだけかも', 'c1752'],
  ['c1752', '悠太', 'しれません', 'c1753'],
  ['c1753', '凛', 'あの夜を、', 'c1754', { face: 'serious', char: true }],
  ['c1754', '凛', '証明にしないで', 'c1755', { face: 'serious', char: true }],
  ['c1755', '悠太', '数えるのは', 'c1756'],
  ['c1756', '悠太', '楽です。時刻で', 'c1757'],
  ['c1757', '悠太', '済むからです', 'c1758'],
  ['c1758', '凛', '残したのも、', 'c1759', { face: 'sad', char: true }],
  ['c1759', '凛', '消したのも', 'c1760', { face: 'sad', char: true }],
  ['c1760', '凛', 'あの夜なの', 'c1761', { face: 'sad', char: true }],
  ['c1761', '凛', '証明にされたら', 'c1762', { face: 'sad', char: true }],
  ['c1762', '凛', 'あの夜が、', 'c1763', { face: 'sad', char: true }],
  ['c1763', '凛', '遠くなるの', 'c1764', { face: 'sad', char: true }],
  ['c1764', '悠太', '残すなら、証明に', 'c1765'],
  ['c1765', '悠太', 'せず残します', 'c1766'],
  ['c1766', '悠太', '消すなら、記憶の', 'c1767'],
  ['c1767', '悠太', '言葉で済ませず', 'c1768'],
  ['c1768', '悠太', '受け取ります', 'c1769'],
  ['c1769', '凛', '残すか、消すか', 'c1770', { face: 'shy', char: true }],
  ['c1770', '凛', 'どちらも、', 'c1771', { face: 'shy', char: true }],
  ['c1771', '凛', 'あの夜ね', 'c1772', { face: 'shy', char: true }],
  ['c1772', '悠太', 'はい。証明にせず', 'c1773'],
  ['c1773', '', '記録を残すことも、フォルダを消すことも、あの夜を正しさの証明にせず、「忘れませんよ」の記憶の言葉で済ませもせず、彼女が自分の言葉で「守ったの」「始まったの」と言えるよう、あの夜を二人で受け取るための手だった。凛は時計の秒針を見た。', 'c1409'],
];

// 判定ゲート：stand 1以上→c229、join 1以上→GOOD c230、他は NORMAL c270
const gateChecks = [
  ['c228', { flag: 'stand', min: 1, then: 'c229', else: 'c270' }],
  ['c229', { flag: 'join', min: 1, then: 'c230', else: 'c270' }],
];
for (const [id, br] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// record 回収ゲート：c1409 record 1以上で c1410、他は c1416、二型とも c1245 へ合流
const sg = g.scenes.find(x => x.id === 'c1409');
if (!sg || JSON.stringify(sg.branch) !== JSON.stringify({ flag: 'record', min: 1, then: 'c1410', else: 'c1416' })) {
  throw new Error(`c1409 branch mismatch: ${JSON.stringify(sg && sg.branch)}`);
}
for (const tail of ['c1415', 'c1421']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c1245') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：c1244（悠太「忘れませんよ」→c1409）、c1409 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'c1244');
if (!anchor || anchor.jump !== 'c1409' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '忘れませんよ') {
  throw new Error(`c1244 mismatch: ${JSON.stringify(anchor)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('c1409').join(',') !== 'c1244') {
  throw new Error(`c1409 predecessors mismatch: ${JSON.stringify(predsOf('c1409'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['c1210', '数週間後、深夜の研究室。'], ['c1220', '頼るのは、甘えよ。'],
  ['c1222', '分担です、二人の。'], ['c1231', 'はい、一緒に。'],
  ['c1431', '守れるの。'], ['c1232', '一人で抱える夜は、もう終わっていた。'],
  ['c1237', '当然よ。'], ['c1238', '私の相棒だもの'],
  ['c1240', 'あと47分、'], ['c1242', 'よく覚えてるわ'],
  ['c1243', 'あの夜のことも'], ['c1244', '忘れませんよ'],
  ['c1410', 'あの夜のログは、'], ['c1413', '証拠になった。'],
  ['c1415', '私たちを守ったの。'], ['c1417', 'フォルダは消した。'],
  ['c1419', '残らなかった。'], ['c1421', '始まったの。'],
  ['c1245', 'ふふ、なら'], ['c1246', '思い出すための時計になっていた。'],
  ['c431', 'もう数えなくて'], ['c1481', '今も続くの。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：record の設定箇所は c18 のみで肯定=1／否定=0
const c18 = g.scenes.find(x => x.id === 'c18');
if (!c18 || !c18.choice || c18.choice[0].set.record !== 1 || c18.choice[1].set.record !== 0) {
  throw new Error(`c18 set mismatch: ${JSON.stringify(c18 && c18.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'record' in c.set && n.id !== 'c18') throw new Error(`unexpected record setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['記憶に残る', '証明に変わる', '時刻を数えるだけでは', '受け取ることにはならなかった', '証拠にしたいです', '正しさの証明に', '証明にしないで', '数えるのは', '楽です。時刻で', '済むからです', '残したのも、', '消したのも', 'あの夜なの', '証明にされたら', '遠くなるの', '残すなら、証明に', 'せず残します', '消すなら、記憶の', '言葉で済ませず', '残すか、消すか', 'あの夜ね', 'はい。証明にせず', '受け取るための手だった', '時計の秒針を見た']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1244 への
// 全到達状態が GOOD 判定通過後（c230 通過・c270 未通過）のみであり、
// record が 0／1 の両型とも到達可能であること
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
const recordSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1244') {
    hits++;
    recordSeen.add(f.record || 0);
    if (!isGood || isNormal) throw new Error(`c1244 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: c1244');
if (!recordSeen.has(0) || !recordSeen.has(1)) throw new Error(`record variants unreachable at c1244: ${[...recordSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1244').jump = 'c1747';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1244 -> c1747..c1773 -> c1409 (${SCENE.length} new nodes, anchor hits ${hits}, record ${[...recordSeen].sort().join('/')})`);
