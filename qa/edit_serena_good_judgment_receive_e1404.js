// W2 質的改善：セレナ編 GOOD後段（e659「合格、ですわ。」→truth回収
// e1129 の直前）に、判定を勝ち負け／賞品として受け取りたい気持ちと
// 礼の後ろに隠れる黙りへのすれ違いと、言う／受けるの選び直し
// e1404-e1436 を挿入する
// 診断（2026-12-16 14:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656（08:46）・凛編 NORMAL c1334（10:46）・美咲編
// NORMAL b1636（11:46）・優奈編 NORMAL d1598（12:46）・桜編 a931
// （13:46）は対応済み。次に薄かったのはセレナ編 GOOD の判定場面
// だった。満了日の応接間 e236（セレナは小さな鍵を両手で握り
// 「審査の結果を言います」）から e237「判定、ですわ。」→e448
// 「先生は――」→e659「合格、ですわ。」の直後に truth 回収 e1129 へ
// 直行していた。回収は型により「あの日、認められたいと言って
// くださいました。今日、認めましたわ。その言葉が、今日の判定に
// なりましたわ。」（e1130-e1138、truth=1）／「あの日は、教師の
// 顔でした。でも、今日は違いますわ。本音のあなたを認めましたわ。」
// （e1139-e1144、truth=0）であり、合流直後にアラン e238「妥当だ。」
// から serious 回収 e1119、love 回収 e1006、promise 回収 e982 と
// 回収が続き、e240 で鍵が渡される。だが判定の現在場面で悠太は
// e241「一緒に、開けましょう」まで一言も発しておらず、ありがとうと
// 言うことも黙って頭を下げることも彼女の判定を勝ち負けにも賞品にも
// せず彼女が自分の言葉で判定の理由を言えるよう正面で受けるための
// 手だったと選び直した場面を経ていないため、「今日、認めましたわ」
// 「本音のあなたを認めましたわ」という判定の帰属と、続く回収群・
// 鍵の授受の根拠が薄かった（「勝ち負け」「賞品」「勝った顔」
// 「言葉のまま」「正面で受けます」「礼の後ろ」「私の判定ですわね」
// 「鍵を握り直した」「黙るのは楽です」「合格を、もらう」
// 「だけで済みます」「私の言葉ですわ」「感謝は俺の」「勝ちにせず」
// 「受けるか、」「正面で受ける」「判定の理由を」は現行テキストに
// 0 件）。合格を勝った顔で受け取ることが一年の審査を賞品に変え
// 彼女の言葉を勝敗の結果にすることと紙一重であることも、黙って
// 頭を下げることが礼の後ろに隠れて言葉をもらうだけで済む楽さと
// 表裏であることも描かれていなかった。選択肢 e173 直前の選び直し
// （e1347-e1376、判定をご褒美にせず教師の顔に隠れない軸）とは別に、
// ここでは判定を受け取る側の姿勢そのものを軸にした。対応：e659 の
// 直後・truth 回収 e1129 の直前に同じ応接間の続きとして挿入した。
// 悠太は「ありがとう、と言いたいです。でも、勝った顔をしたいだけ
// かもしれません」と勝った顔をしたい気持ちを口にするが、セレナは
// 「私の判定を、勝ち負けにしないで」と小さく衝突する。悠太は
// 「黙るのは楽です。合格を、もらうだけで済みます」と逃げの正体を
// 認め、セレナは「判定は、私の言葉ですわ。でも、賞品にされたら、
// 怖いの」と本音を口にする。悠太は「言うなら、感謝は俺の言葉で
// 言います。勝ちにせず、言葉のまま。黙るなら、礼の後ろに隠れず、
// 正面で受けます」と向き合い方を選び直し、セレナは「受けるか、
// 黙るか。どちらも、私の判定ですわね」と受けて、地の文「ありがとう
// と言うことも、黙って頭を下げることも、彼女の判定を勝ち負けにも
// 賞品にもせず、彼女が自分の言葉で判定の理由を言えるよう正面で
// 受けるための手だった。セレナは小さな鍵を握り直した」で truth
// 回収 e1129 へ接続した。二つの回収型が判定を勝ち負けにしたい
// 気持ちと礼の後ろに隠れる黙りを引っ込めた後の判定理由の説明として
// 読めるようになり、合流後のアラン e238「妥当だ。」も鍵の授受
// e240 も勝敗の結果ではなく彼女自身の言葉を受ける場面として
// 地続きになった。edit スクリプトのフラグ付き状態探索で挿入点
// e659 への全到達状態が GOOD 判定通過後（e236 通過・e270 未通過）
// のみであり、truth が 0／1 の両型とも到達可能であることを
// 検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1404', '', '「合格、ですわ。」応接間の空気が止まった。勝ったと言えば、一年の審査を賞品に変えてしまう。黙って頭を下げれば、彼女の言葉をもらうだけで済む。どちらも、そのままでは彼女の判定を正面で受けることにはならなかった。', 'e1405'],
  ['e1405', '悠太', 'ありがとう、と', 'e1406'],
  ['e1406', '悠太', '言いたいです', 'e1407'],
  ['e1407', '悠太', 'でも、勝った顔を', 'e1408'],
  ['e1408', '悠太', 'したいだけかも', 'e1409'],
  ['e1409', '悠太', 'しれません', 'e1410'],
  ['e1410', 'セレナ', '私の判定を、', 'e1411', { face: 'serious', char: true }],
  ['e1411', 'セレナ', '勝ち負けに', 'e1412', { face: 'serious', char: true }],
  ['e1412', 'セレナ', 'しないで', 'e1413', { face: 'serious', char: true }],
  ['e1413', '悠太', '黙るのは楽です', 'e1414'],
  ['e1414', '悠太', '合格を、もらう', 'e1415'],
  ['e1415', '悠太', 'だけで済みます', 'e1416'],
  ['e1416', 'セレナ', '判定は、', 'e1417', { face: 'sad', char: true }],
  ['e1417', 'セレナ', '私の言葉ですわ', 'e1418', { face: 'sad', char: true }],
  ['e1418', 'セレナ', 'でも、賞品に', 'e1419', { face: 'sad', char: true }],
  ['e1419', 'セレナ', 'されたら、', 'e1420', { face: 'sad', char: true }],
  ['e1420', 'セレナ', '怖いの', 'e1421', { face: 'sad', char: true }],
  ['e1421', '悠太', '言うなら、', 'e1422'],
  ['e1422', '悠太', '感謝は俺の', 'e1423'],
  ['e1423', '悠太', '言葉で言います', 'e1424'],
  ['e1424', '悠太', '勝ちにせず、', 'e1425'],
  ['e1425', '悠太', '言葉のまま', 'e1426'],
  ['e1426', '悠太', '黙るなら、', 'e1427'],
  ['e1427', '悠太', '礼の後ろに', 'e1428'],
  ['e1428', '悠太', '隠れず、', 'e1429'],
  ['e1429', '悠太', '正面で受けます', 'e1430'],
  ['e1430', 'セレナ', '受けるか、', 'e1431', { face: 'smile', char: true }],
  ['e1431', 'セレナ', '黙るか', 'e1432', { face: 'smile', char: true }],
  ['e1432', 'セレナ', 'どちらも、', 'e1433', { face: 'smile', char: true }],
  ['e1433', 'セレナ', '私の判定ですわね', 'e1434', { face: 'smile', char: true }],
  ['e1434', '悠太', 'はい。正面で', 'e1435'],
  ['e1435', '悠太', '受けます', 'e1436'],
  ['e1436', '', 'ありがとうと言うことも、黙って頭を下げることも、彼女の判定を勝ち負けにも賞品にもせず、彼女が自分の言葉で判定の理由を言えるよう正面で受けるための手だった。セレナは小さな鍵を握り直した。', 'e1129'],
];

// 判定ゲート：love 4以上で GOOD e236、他は NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'love', min: 4, then: 'e236', else: 'e270' })) {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// truth 回収：e1129 truth 1以上で e1130、他は e1139、二型とも e238 へ合流
const combo = g.scenes.find(x => x.id === 'e1129');
if (!combo || JSON.stringify(combo.branch) !== JSON.stringify({ flag: 'truth', min: 1, then: 'e1130', else: 'e1139' })) {
  throw new Error(`e1129 branch mismatch: ${JSON.stringify(combo && combo.branch)}`);
}
for (const tail of ['e1138', 'e1144']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'e238') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：e659（「合格、ですわ。」、jump e1129）、e1129 の前任は
// e659 のみ、e659 の前任は e448 のみ
const anchor = g.scenes.find(x => x.id === 'e659');
if (!anchor || anchor.jump !== 'e1129' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== 'セレナ' || anchor.text !== '合格、ですわ。') {
  throw new Error(`e659 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('e1129').join(',') !== 'e659') {
  throw new Error(`e1129 predecessors mismatch: ${JSON.stringify(predsOf('e1129'))}`);
}
if (predsOf('e659').join(',') !== 'e448') {
  throw new Error(`e659 predecessors mismatch: ${JSON.stringify(predsOf('e659'))}`);
}
// 前提：判定場面 e236/e237、回収二型、合流後 e238・鍵 e240 の文面
const checks = [
  ['e236', '審査の結果を言います'], ['e236', '小さな鍵を両手で握り'],
  ['e237', '判定、ですわ。'], ['e448', '先生は――'],
  ['e1131', '認められたいと'], ['e1135', '認めましたわ。'],
  ['e1138', 'なりましたわ。'],
  ['e1140', '教師の顔でした。'], ['e1143', '本音のあなたを'],
  ['e1144', '認めましたわ。'],
  ['e238', '妥当だ。'], ['e240', 'この鍵は、先生の'],
  ['e241', '一緒に、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：truth の設定箇所は e173 のみ（1／0 の代入仕様）
const c173 = g.scenes.find(x => x.id === 'e173');
if (!c173 || !c173.choice || c173.choice[0].set.truth !== 1 || c173.choice[1].set.truth !== 0) {
  throw new Error(`e173 set mismatch: ${JSON.stringify(c173 && c173.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'truth' in c.set && n.id !== 'e173') {
      throw new Error(`unexpected truth setter: ${n.id}`);
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['勝ち負け', '賞品', '勝った顔', '言葉のまま', '正面で受けます', '礼の後ろ', '私の判定ですわね', '鍵を握り直した', '黙るのは楽です', '合格を、もらう', 'だけで済みます', '私の言葉ですわ', '感謝は俺の', '勝ちにせず', '受けるか、', '正面で受ける', '判定の理由を']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e659 への
// 全到達状態が GOOD 判定通過後（e236 通過・e270 未通過）のみであり、
// truth が 0／1 の両型とも到達可能であること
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
const truthAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e659') {
    hits++;
    if (!isGood || isNormal) throw new Error(`e659 reached outside GOOD: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
    if ((f.love || 0) < 4) throw new Error(`e659 reached with love<4: ${JSON.stringify(f)}`);
    truthAtAnchor.add(f.truth || 0);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: e659');
const tvals = [...truthAtAnchor].sort((a, b) => a - b);
if (tvals.join(',') !== '0,1') throw new Error(`truth at anchor mismatch: ${JSON.stringify(tvals)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e659').jump = 'e1404';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e659 -> e1404..e1436 -> e1129 (${SCENE.length} new nodes, anchor hits ${hits}, truth ${tvals.join('/')})`);
