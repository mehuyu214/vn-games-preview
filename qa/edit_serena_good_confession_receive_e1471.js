// W2 質的改善：セレナ編 GOOD告白直後（e695→confess回収 e1145 の直前）に、
// 告白を運命の証明（手紙の正しさ）にしたい気持ちと「改めて言います」の
// 儀式の形に隠れて気持ちを形で済ませる逃げへのすれ違いと、言う／受けるの
// 選び直し e1471-e1499 を挿入する
// 診断（2026-12-16 20:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053・優奈編 GOOD d1702・凛編 GOOD c234・
// 桜編 NORMAL a1007・美咲編 NORMAL b1684 は対応済み。次に薄かったのは
// セレナ編 GOOD の告白直後回収 e1145 だった。判定ゲート e235
// （love 4以上）で GOOD に入り、書斎の手紙 e246 で恩師の試しが明かされ、
// セレナが「運命、って言葉は嫌いですわ。安っぽくて。でも、これは
// 運命ですわね。認めますわ。」（e249-e450）と告げた直後に、悠太が
// 「セレナ。改めて言います。好きです、愛してます。」（e251-e695）と
// 告白して confess 回収 e1145 へ直行していた。回収は型により
// 「あの日も、好きですと言ってくれた。あの言葉、ずっと胸に
// ありましたわ。改めて、ありがとう。」（e1146-e1153、confess=1）／
// 「あの日は、寒くなってきたと言えなかった。今日は、言えましたわね。
// ずっと、待ってましたわ。」（e1154-e1160、confess=0）であり、合流直後に
// セレナの返答「わたしもですわ。審査抜きで、心から。」（e252-e795）が
// 続く。だが告白の現在場面で悠太は「改めて言います」と形を整えて
// 言うだけで、好きですと言うことも黙って見つめることも彼女の
// 「認めますわ」を運命の証明にも手紙の正しさにもせず改めて言った形に
// 隠れず彼女が自分の言葉で気持ちを返せるよう正面で受けるための
// 手だったと選び直した場面を経ていないため、「あの言葉、ずっと胸に
// ありましたわ」「今日は、言えましたわね」という彼女自身の言葉の帰属と、
// 合流後の返答「わたしもですわ。審査抜きで、心から」の根拠が薄かった。
// 判定直後の選び直し（e1404-e1436、判定を勝ち負けにも賞品にもせず
// 正面で受ける軸）とは別に、ここでは告白を受け取る側が運命の証明にも
// 儀式の形にも逃げない姿勢そのものを軸にした。
// 対応：e695 の直後・confess 回収 e1145 の直前に同じ書斎の続きとして
// 挿入した。悠太は「証明にしたいです。でも、運命の正しさにしたい
// だけかもしれません」と証明にしたい気持ちを口にするが、セレナは
// 「私の言葉を、運命の証明にしないで」と小さく衝突する。悠太は
// 「改めて、と言えば楽です。儀式で済みます」と逃げの正体を認め、
// セレナは「気持ちは、私の気持ちですわ。でも、証明にされたら怖いの」と
// 本音を口にする。悠太は「言うなら、運命にせず言います。気持ちは、
// 今の俺の言葉です」と向き合い方を選び直し、セレナは「言うか、
// 受けるか。どちらも、私の気持ちですわね」と受けて、地の文
// 「好きですと言うことも、黙って見つめることも、彼女の『認めますわ』を
// 運命の証明にも手紙の正しさにもせず、改めて言った形に隠れず、彼女が
// 自分の言葉で気持ちを返せるよう正面で受けるための手だった。セレナは
// 月明かりの中で、まっすぐ俺を見た」で confess 回収 e1145 へ接続した。
// 二つの回収型が運命の証明にしたい気持ちと儀式の形に隠れる逃げを
// 引っ込めた後の彼女自身の言葉として読めるようになり、合流後の返答
// e252「わたしもですわ。審査抜きで、心から」も運命の結論ではなく
// 彼女自身の気持ちの返答として地続きになった。edit スクリプトの
// フラグ付き状態探索で挿入点 e695 への全到達状態が GOOD 判定通過後
// （e236 通過・e270 未通過）のみであり、confess が 0／1 の両型とも
// 到達可能であることを検証済み。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1471', '', '言った言葉が、書斎の静けさに残った。運命の証明にすれば、彼女の「認めますわ」を手紙の正しさにしてしまう。改めて言った形に隠れれば、気持ちを儀式の言葉にしてしまう。どちらも、そのままでは彼女へ届く言葉にはならなかった。', 'e1472'],
  ['e1472', '悠太', '証明にしたいです', 'e1473'],
  ['e1473', '悠太', 'でも、運命の', 'e1474'],
  ['e1474', '悠太', '正しさにしたい', 'e1475'],
  ['e1475', '悠太', 'だけかも', 'e1476'],
  ['e1476', '悠太', 'しれません', 'e1477'],
  ['e1477', 'セレナ', '私の言葉を、', 'e1478', { face: 'serious', char: true }],
  ['e1478', 'セレナ', '運命の証明に', 'e1479', { face: 'serious', char: true }],
  ['e1479', 'セレナ', 'しないで', 'e1480', { face: 'serious', char: true }],
  ['e1480', '悠太', '改めて、と', 'e1481'],
  ['e1481', '悠太', '言えば楽です', 'e1482'],
  ['e1482', '悠太', '儀式で済みます', 'e1483'],
  ['e1483', 'セレナ', '気持ちは、私の', 'e1484', { face: 'shy', char: true }],
  ['e1484', 'セレナ', '気持ちですわ', 'e1485', { face: 'shy', char: true }],
  ['e1485', 'セレナ', 'でも、証明に', 'e1486', { face: 'shy', char: true }],
  ['e1486', 'セレナ', 'されたら怖いの', 'e1487', { face: 'shy', char: true }],
  ['e1487', '悠太', '言うなら、', 'e1488'],
  ['e1488', '悠太', '運命にせず', 'e1489'],
  ['e1489', '悠太', '言います', 'e1490'],
  ['e1490', '悠太', '気持ちは、', 'e1491'],
  ['e1491', '悠太', '今の俺の', 'e1492'],
  ['e1492', '悠太', '言葉です', 'e1493'],
  ['e1493', 'セレナ', '言うか、受けるか', 'e1494', { face: 'love', char: true }],
  ['e1494', 'セレナ', 'どちらも、', 'e1495', { face: 'love', char: true }],
  ['e1495', 'セレナ', '私の気持ち', 'e1496', { face: 'love', char: true }],
  ['e1496', 'セレナ', 'ですわね', 'e1497', { face: 'love', char: true }],
  ['e1497', '悠太', 'はい。正面で', 'e1498'],
  ['e1498', '悠太', '受けます', 'e1499'],
  ['e1499', '', '好きですと言うことも、黙って見つめることも、彼女の「認めますわ」を運命の証明にも手紙の正しさにもせず、改めて言った形に隠れず、彼女が自分の言葉で気持ちを返せるよう正面で受けるための手だった。セレナは月明かりの中で、まっすぐ俺を見た。', 'e1145'],
];

// 判定ゲート：love 4以上で GOOD e236、他は NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'love', min: 4, then: 'e236', else: 'e270' })) {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// confess 回収ゲート：e1145 confess 1以上で e1146、他は e1154、二型とも e252 へ合流
const cg = g.scenes.find(x => x.id === 'e1145');
if (!cg || JSON.stringify(cg.branch) !== JSON.stringify({ flag: 'confess', min: 1, then: 'e1146', else: 'e1154' })) {
  throw new Error(`e1145 branch mismatch: ${JSON.stringify(cg && cg.branch)}`);
}
for (const tail of ['e1153', 'e1160']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'e252') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：e695（悠太「愛してます。」→e1145）、e1145 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'e695');
if (!anchor || anchor.jump !== 'e1145' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '愛してます。') {
  throw new Error(`e695 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('e1145').join(',') !== 'e695') {
  throw new Error(`e1145 predecessors mismatch: ${JSON.stringify(predsOf('e1145'))}`);
}
// 前提：告白前後の台詞、回収二型、合流後の返答
const checks = [
  ['e611', '運命ですわね。'], ['e450', '認めますわ。'],
  ['e645', '改めて言います。'], ['e297', '好きです、'],
  ['e1146', 'あの日も、'], ['e1150', 'ずっと胸に'],
  ['e1153', 'ありがとう。'], ['e1154', 'あの日は、'],
  ['e1158', '言えましたわね。'], ['e1160', '待ってましたわ。'],
  ['e252', 'わたしもですわ。'], ['e501', '審査抜きで'],
  ['e795', '、心から。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：confess の設定箇所は e204 のみで肯定=1／否定=0
const e204 = g.scenes.find(x => x.id === 'e204');
if (!e204 || !e204.choice || e204.choice[0].set.confess !== 1 || e204.choice[1].set.confess !== 0) {
  throw new Error(`e204 set mismatch: ${JSON.stringify(e204 && e204.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'confess' in c.set && n.id !== 'e204') throw new Error(`unexpected confess setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['言った言葉が、書斎の静けさ', '証明にしたいです', '運命の証明に', '正しさにしたい', '改めて、と', '言えば楽です', '儀式で済みます', '気持ちは、私の', '証明にされたら', '運命にせず', '今の俺の', '言うか、受けるか', '私の気持ち', '好きですと言うことも', '黙って見つめることも', '手紙の正しさにもせず', '改めて言った形に隠れず', '月明かりの中で、まっすぐ']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e695 への
// 全到達状態が GOOD 判定通過後（e236 通過・e270 未通過）のみであり、
// confess が 0／1 の両型とも到達可能であること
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
const confessSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e695') {
    hits++;
    confessSeen.add(f.confess || 0);
    if (!isGood || isNormal) throw new Error(`e695 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: e695');
if (!confessSeen.has(0) || !confessSeen.has(1)) throw new Error(`confess variants unreachable at e695: ${[...confessSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e695').jump = 'e1471';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e695 -> e1471..e1499 -> e1145 (${SCENE.length} new nodes, anchor hits ${hits}, confess ${[...confessSeen].sort().join('/')})`);
