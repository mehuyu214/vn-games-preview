// W2 質的改善：桜編 NORMAL後段（a635「一番平らだ）」→a1007 saw回収の
// 直前）に、平らな笑顔を助けを求める合図にして止めたい気持ちと
// 約束の後ろに隠れて見送る黙りへのすれ違いと、止める／見送るの
// 選び直し a1337-a1363 を挿入する
// 診断（2026-12-16 18:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053・優奈編 GOOD d1702・凛編 GOOD c234 は
// 対応済み。桜編は判定直前の組合せ回収 a931（a1306-a1336）と
// GOOD のフィルム選択直前（a1277-a1305）に選び直しがあるが、
// NORMAL 後段にはまだ無かった。次に薄かったのは桜編 NORMAL の
// saw 回収 a1007 だった。判定ゲート a207（trust 2未満）で NORMAL に
// 入り、缶は開けられなかった夜 a277 でさくらが「明日、藤堂さんに
// 渡すね」（a278-a720）、悠太が「……本当に、いいのか」（a279-a766）、
// さくらが「うん。約束は、おじいちゃんとの約束」（a280-a782）と
// 答え、悠太の内心「（その笑顔が、一番平らだ）」（a281-a635）の
// 直後に saw 回収 a1007 へ直行していた。回収は型により「あの夜、
// 声をかけてくれたよね。缶のことも、聞いてくれた。明日、缶は返す。
// でも本当のことは、まだ言えないの。」（a1008-a1015、saw=1）／
// 「あの夜、裏口の影、気づいてたよ。見なかったふりで、待って
// くれた。明日、缶は返す。でも本当のことは、まだ言えないの。」
// （a1016-a1023、saw=0）であり、合流直後に翌日の地の文 a282 が
// 始まる。だが渡す前夜の現在場面で悠太は「いいのか」と聞いて
// 内心で平らさを思うだけで、止めることも黙って見送ることも彼女の
// 平らな笑顔を助けを求める合図にせず約束を言い訳にもせず彼女が
// 自分の言葉で明日を言えるよう隣で受け取るための手だったと
// 選び直した場面を経ていないため、「明日、缶は返す。でも本当の
// ことは、まだ言えないの」という彼女自身の言葉の帰属と、平らな
// 笑顔のまま渡す NORMAL の成立の根拠が薄かった。判定直前の
// 選び直し（a1306-a1336、決断の帰属そのもの）と時計台の場面
// （a1128-a1152、分からないままの穏当さと待つ時間の軸）とは別に、
// ここでは渡す前夜に平らな笑顔を受け取る側の姿勢そのものを軸に
// した。対応：a635 の直後・saw 回収 a1007 の直前に同じ夜の続き
// として挿入した。悠太は「止めたい、です。でも、合図にしたいだけ
// かもしれません」と合図にしたい気持ちを口にするが、さくらは
// 「私の笑顔を、合図にしないで」と小さく衝突する。悠太は「黙るのは
// 楽です。約束の後ろで済みます」と逃げの正体を認め、さくらは
// 「渡すのは私。でも、平らなのは本当なの。そばに、いて」と本音を
// 口にする。悠太は「止めるなら、合図にせず言います。黙るなら、
// 約束に隠れず隣で見送ります」と向き合い方を選び直し、さくらは
// 「止めるか、見送るか。どちらも、私の明日だね」と受けて、地の文
// 「止めることも、黙って見送ることも、彼女の平らな笑顔を助けを
// 求める合図にせず、約束を言い訳にもせず、彼女が自分の言葉で
// 明日を言えるよう隣で受け取るための手だった。だが本当のことは、
// まだ言葉にならなかった。さくらは缶の置かれた棚を見た」で
// saw 回収 a1007 へ接続した。本当のことはまだ言葉になっていない
// ため NORMAL の成立は変わらず、二つの回収型が平らな笑顔を合図に
// したい気持ちと約束の後ろに隠れる黙りを引っ込めた後の彼女自身の
// 言葉として読めるようになり、合流後の翌日の地の文 a282 も
// 「丸く収まったはずだった」という重さの帰属として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 a635 への全到達状態が
// NORMAL 判定通過後（a277 通過・a208 未通過、trust=1）のみであり、
// saw が 0／1 の両型とも到達可能であることを検証済み。判定条件・
// 既存セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1337', '', '「一番平らだ」その笑顔の前で、俺は言葉を選べずにいた。止めれば、平らな笑顔を助けを求める合図にしてしまう。黙って見送れば、約束の後ろに隠れて、重さを彼女一人に預けてしまう。どちらも、そのままでは彼女の「渡すね」を受けることにはならなかった。', 'a1338'],
  ['a1338', '悠太', '止めたい、です', 'a1339'],
  ['a1339', '悠太', 'でも、合図に', 'a1340'],
  ['a1340', '悠太', 'したいだけかも', 'a1341'],
  ['a1341', '悠太', 'しれません', 'a1342'],
  ['a1342', 'さくら', '私の笑顔を、', 'a1343', { face: 'serious', char: true }],
  ['a1343', 'さくら', '合図にしないで', 'a1344', { face: 'serious', char: true }],
  ['a1344', '悠太', '黙るのは楽です', 'a1345'],
  ['a1345', '悠太', '約束の後ろで', 'a1346'],
  ['a1346', '悠太', '済みます', 'a1347'],
  ['a1347', 'さくら', '渡すのは私。', 'a1348', { face: 'sad', char: true }],
  ['a1348', 'さくら', 'でも、平らなのは', 'a1349', { face: 'sad', char: true }],
  ['a1349', 'さくら', '本当なの。', 'a1350', { face: 'sad', char: true }],
  ['a1350', 'さくら', 'そばに、いて', 'a1351', { face: 'sad', char: true }],
  ['a1351', '悠太', '止めるなら、', 'a1352'],
  ['a1352', '悠太', '合図にせず', 'a1353'],
  ['a1353', '悠太', '言います', 'a1354'],
  ['a1354', '悠太', '黙るなら、', 'a1355'],
  ['a1355', '悠太', '約束に隠れず', 'a1356'],
  ['a1356', '悠太', '隣で見送ります', 'a1357'],
  ['a1357', 'さくら', '止めるか、', 'a1358', { face: 'smile', char: true }],
  ['a1358', 'さくら', '見送るか', 'a1359', { face: 'smile', char: true }],
  ['a1359', 'さくら', 'どちらも、', 'a1360', { face: 'smile', char: true }],
  ['a1360', 'さくら', '私の明日だね', 'a1361', { face: 'smile', char: true }],
  ['a1361', '悠太', 'はい。隣で', 'a1362'],
  ['a1362', '悠太', '見送ります', 'a1363'],
  ['a1363', '', '止めることも、黙って見送ることも、彼女の平らな笑顔を助けを求める合図にせず、約束を言い訳にもせず、彼女が自分の言葉で明日を言えるよう隣で受け取るための手だった。だが本当のことは、まだ言葉にならなかった。さくらは缶の置かれた棚を見た。', 'a1007'],
];

// 判定ゲート：a207 trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// saw 回収ゲート：a1007 saw 1以上で a1008、他は a1016
const sawGate = g.scenes.find(x => x.id === 'a1007');
if (!sawGate || JSON.stringify(sawGate.branch) !== JSON.stringify({ flag: 'saw', min: 1, then: 'a1008', else: 'a1016' })) {
  throw new Error(`a1007 branch mismatch: ${JSON.stringify(sawGate && sawGate.branch)}`);
}
// 挿入点：a635（悠太「一番平らだ）」、jump a1007）、a1007 の前任は a635 のみ、a635 の前任は a281 のみ
const anchor = g.scenes.find(x => x.id === 'a635');
if (!anchor || anchor.jump !== 'a1007' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '一番平らだ）') {
  throw new Error(`a635 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('a1007').join(',') !== 'a635') {
  throw new Error(`a1007 predecessors mismatch: ${JSON.stringify(predsOf('a1007'))}`);
}
if (predsOf('a635').join(',') !== 'a281') {
  throw new Error(`a635 predecessors mismatch: ${JSON.stringify(predsOf('a635'))}`);
}
// 前提：渡す前夜 a277-a782、回収 a1008-a1023、合流 a282 の文面
const checks = [
  ['a277', '缶は開けられなかった。約束は守られた。'],
  ['a278', '明日、藤堂'], ['a720', 'さんに渡すね'],
  ['a279', '……本当に'], ['a766', '、いいのか'],
  ['a280', 'うん。約束は、'], ['a782', 'との約束'],
  ['a281', '（その笑顔が、'],
  ['a1008', 'あの夜、'], ['a1013', '明日、缶は返す。'],
  ['a1015', 'まだ言えないの。'], ['a1016', 'あの夜、'],
  ['a1021', '明日、缶は返す。'], ['a1023', 'まだ言えないの。'],
  ['a282', '翌日、藤堂は深々と頭を下げ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：saw／trust の設定箇所は a135／a197 のみ
const a135 = g.scenes.find(x => x.id === 'a135');
if (!a135 || !a135.choice || a135.choice[0].set.saw !== 1 || a135.choice[1].set.saw !== 0) {
  throw new Error(`a135 set mismatch: ${JSON.stringify(a135 && a135.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || !a197.choice || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'saw' in c.set && n.id !== 'a135') throw new Error(`unexpected saw setter: ${n.id}`);
    if (c.set && 'trust' in c.set && n.id !== 'a197') throw new Error(`unexpected trust setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['助けを求める合図', '平らな笑顔を', '約束を言い訳', '止めたいだけ', '合図にしないで', '約束の後ろ', 'まだ言葉にならなかった', '棚を見た', '見送ることも', '止めることも', '私の明日だね', '私の笑顔を', '合図にせず', '隣で受け取るため']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a635 への
// 全到達状態が NORMAL 判定通過後（a277 通過・a208 未通過、trust=1）のみであり、
// saw が 0／1 の両型とも到達可能であること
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
const sawSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a635') {
    hits++;
    sawSeen.add(f.saw || 0);
    if (!isNormal || isGood) throw new Error(`a635 reached outside NORMAL: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
    if ((f.trust || 0) !== 1) throw new Error(`a635 reached with trust mismatch: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a635');
if (!sawSeen.has(0) || !sawSeen.has(1)) throw new Error(`saw variants unreachable at a635: ${[...sawSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a635').jump = 'a1337';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a635 -> a1337..a1363 -> a1007 (${SCENE.length} new nodes, anchor hits ${hits})`);
