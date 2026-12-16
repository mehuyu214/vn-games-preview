// W2 質的改善：桜編 GOOD告白直前（a245→film回収 a901 の直前）に、
// フィルムの結果（返した／二人で守る）を「言える理由」の証明にしたい
// 気持ちと「心臓がうるさい」の冗談に隠れて受け身で待つ逃げへの
// すれ違いと、言う／聞くの選び直し a1364-a1392 を挿入する
// 診断（2026-12-16 21:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053・優奈編 GOOD d1702・凛編 GOOD c234・
// 桜編 NORMAL a1007・美咲編 NORMAL b1684・セレナ編 GOOD e1145 は
// 対応済み。次に薄かったのは桜編 GOOD の告白直前回収 a901 だった。
// 判定ゲート a207（trust 2以上）で GOOD に入り、フィルム選択 a232 の
// 前には選び直し a1277-a1305 があるが、個展の夜にさくらが「……ねえ
// 悠太。夜、時間ある？　大事な話」（a521-a678）と切り出し、悠太が
// 内心で「（大事な話。心臓がうるさい）」（a244-a576）と思うだけで、
// 閉館後のギャラリー a245「さくらはあの夏の写真の前に立ち、まっすぐ
// 俺を見た。嘘のない、まっすぐな目だった」の直後に film 回収 a901 へ
// 直行していた。回収は型により「フィルム、返してよかったね。藤堂さん
// の家で大事にされる。おじいちゃんもきっと喜ぶ。だから言える」
// （a902-a908、film=1）／「フィルム、ここで守っていこう。金庫の鍵は
// 二人で持とう。おじいちゃんもきっと喜ぶ。だから言える」
// （a909-a915、film=0）であり、続く doubt 回収 a959 を経て告白
// a246「悠太。わたし、嘘つかないから。今から言うのは、全部ほんと。
// 好きです。ずっと、好きだった。」と悠太の返答 a247「さくら。俺もだ。」
// が始まる。だが告白の現在場面で悠太は心臓の音を冗談にするだけで、
// 俺もだと言うことも黙って見つめることも彼女の言葉をフィルムの結果
// にもおじいちゃんの喜びにもせず心臓の音の冗談に隠れず彼女が自分の
// 言葉で気持ちを言えるよう正面で受けるための手だったと選び直した
// 場面を経ていないため、「だから言える」という彼女自身の言葉の帰属と、
// 合流後の告白・返答の根拠が薄かった。フィルム選択直前の選び直し
// （a1277-a1305、宝を軽くせず抱え込まず託す軸）とは別に、ここでは
// 告白を受け取る側が結果の証明にも冗談にも逃げない姿勢そのものを
// 軸にした。
// 対応：a245 の直後・film 回収 a901 の直前に同じギャラリーの続きとして
// 挿入した。悠太は「結果にしたいです。でも、フィルムの証明にしたい
// だけかもしれません」と証明にしたい気持ちを口にするが、さくらは
// 「私の言葉を、フィルムの結果にしないで」と小さく衝突する。悠太は
// 「心臓が、と言えば楽です。冗談で済みます」と逃げの正体を認め、
// さくらは「気持ちは、私の気持ちなの。でも、結果にされたら怖いの」と
// 本音を口にする。悠太は「言うなら、結果にせず言います。気持ちは、
// 俺の言葉です。聞くなら、正面で聞きます」と向き合い方を選び直し、
// さくらは「言うか、聞くか。どちらも、私の言葉だね」と受けて、地の文
// 「俺もだと言うことも、黙って見つめることも、彼女の言葉をフィルムの
// 結果にもおじいちゃんの喜びにもせず、心臓の音の冗談に隠れず、彼女が
// 自分の言葉で気持ちを言えるよう正面で受けるための手だった。さくらは
// あの夏の写真の前で、まっすぐ俺を見た」で film 回収 a901 へ接続した。
// 二つの回収型が結果の証明にしたい気持ちと冗談に隠れる逃げを引っ込
// めた後の彼女自身の言葉として読めるようになり、合流後の告白 a246 も
// フィルムの結果の結論ではなく彼女自身の気持ちの言葉として、返答
// a247「さくら。俺もだ。」も結果への相づちではなく俺の言葉で言う
// 気持ちとして地続きになった。edit スクリプトのフラグ付き状態探索で
// 挿入点 a245 への全到達状態が GOOD 判定通過後（a208 通過・a277
// 未通過）のみであり、film が 0／1 の両型とも到達可能であることを
// 検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1364', '', 'まっすぐな目の前で、俺は言葉を選べずにいた。フィルムの結果のせいにすれば、彼女の言葉を「だから言える」の証明にしてしまう。心臓の音の冗談に隠れれば、大事な話を受け身で待つだけになってしまう。どちらも、そのままでは彼女の言葉を受けることにはならなかった。', 'a1365'],
  ['a1365', '悠太', '結果にしたいです', 'a1366'],
  ['a1366', '悠太', 'でも、フィルムの', 'a1367'],
  ['a1367', '悠太', '証明にしたい', 'a1368'],
  ['a1368', '悠太', 'だけかも', 'a1369'],
  ['a1369', '悠太', 'しれません', 'a1370'],
  ['a1370', 'さくら', '私の言葉を、', 'a1371', { face: 'serious', char: true }],
  ['a1371', 'さくら', 'フィルムの結果に', 'a1372', { face: 'serious', char: true }],
  ['a1372', 'さくら', 'しないで', 'a1373', { face: 'serious', char: true }],
  ['a1373', '悠太', '心臓が、と', 'a1374'],
  ['a1374', '悠太', '言えば楽です', 'a1375'],
  ['a1375', '悠太', '冗談で済みます', 'a1376'],
  ['a1376', 'さくら', '気持ちは、私の', 'a1377', { face: 'shy', char: true }],
  ['a1377', 'さくら', '気持ちなの', 'a1378', { face: 'shy', char: true }],
  ['a1378', 'さくら', 'でも、結果に', 'a1379', { face: 'shy', char: true }],
  ['a1379', 'さくら', 'されたら怖いの', 'a1380', { face: 'shy', char: true }],
  ['a1380', '悠太', '言うなら、', 'a1381'],
  ['a1381', '悠太', '結果にせず', 'a1382'],
  ['a1382', '悠太', '言います', 'a1383'],
  ['a1383', '悠太', '気持ちは、', 'a1384'],
  ['a1384', '悠太', '俺の言葉です', 'a1385'],
  ['a1385', '悠太', '聞くなら、', 'a1386'],
  ['a1386', '悠太', '正面で聞きます', 'a1387'],
  ['a1387', 'さくら', '言うか、聞くか', 'a1388', { face: 'love', char: true }],
  ['a1388', 'さくら', 'どちらも、', 'a1389', { face: 'love', char: true }],
  ['a1389', 'さくら', '私の言葉だね', 'a1390', { face: 'love', char: true }],
  ['a1390', '悠太', 'はい。正面で', 'a1391'],
  ['a1391', '悠太', '聞きます', 'a1392'],
  ['a1392', '', '俺もだと言うことも、黙って見つめることも、彼女の言葉をフィルムの結果にもおじいちゃんの喜びにもせず、心臓の音の冗談に隠れず、彼女が自分の言葉で気持ちを言えるよう正面で受けるための手だった。さくらはあの夏の写真の前で、まっすぐ俺を見た。', 'a901'],
];

// 判定ゲート：trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// film 回収ゲート：a901 film 1以上で a902、他は a909、二型とも a959 へ合流
const fg = g.scenes.find(x => x.id === 'a901');
if (!fg || JSON.stringify(fg.branch) !== JSON.stringify({ flag: 'film', min: 1, then: 'a902', else: 'a909' })) {
  throw new Error(`a901 branch mismatch: ${JSON.stringify(fg && fg.branch)}`);
}
for (const tail of ['a908', 'a915']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a959') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// doubt 回収ゲート：a959 doubt 1以上で a960、他は a966、二型とも a246 へ合流
const dg = g.scenes.find(x => x.id === 'a959');
if (!dg || JSON.stringify(dg.branch) !== JSON.stringify({ flag: 'doubt', min: 1, then: 'a960', else: 'a966' })) {
  throw new Error(`a959 branch mismatch: ${JSON.stringify(dg && dg.branch)}`);
}
for (const tail of ['a965', 'a972']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a246') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：a245（閉館後のギャラリー地の文→a901）、a901 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'a245');
if (!anchor || anchor.jump !== 'a901' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '' || !(anchor.text || '').includes('閉館後のギャラリー') ||
    !(anchor.text || '').includes('まっすぐ俺を見た')) {
  throw new Error(`a245 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('a901').join(',') !== 'a245') {
  throw new Error(`a901 predecessors mismatch: ${JSON.stringify(predsOf('a901'))}`);
}
// 前提：告白前後の台詞、回収二型、合流後の告白と返答
const checks = [
  ['a521', '……ねえ悠太。'], ['a678', '大事な話'],
  ['a244', '（大事な話。'], ['a576', '心臓がうるさい'],
  ['a902', 'フィルム、返して'], ['a905', '大事にされる'],
  ['a908', 'だから言える'], ['a909', 'フィルム、ここで'],
  ['a912', '二人で持とう'], ['a915', 'だから言える'],
  ['a960', '嘘を聞かれた日、'], ['a965', 'だから言えるの。'],
  ['a966', '聞かずに待たれた'], ['a972', '言えるの。'],
  ['a246', '悠太。わたし、'], ['a308', '好きです。ずっと、'],
  ['a247', 'さくら。俺もだ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：film の設定箇所は a232 のみで肯定=1／否定=0
const a232 = g.scenes.find(x => x.id === 'a232');
if (!a232 || !a232.choice || a232.choice[0].set.film !== 1 || a232.choice[1].set.film !== 0) {
  throw new Error(`a232 set mismatch: ${JSON.stringify(a232 && a232.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'film' in c.set && n.id !== 'a232') throw new Error(`unexpected film setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['まっすぐな目の前で、俺は言葉を選べず', '結果にしたいです', 'フィルムの結果に', '証明にしたい', '心臓が、と', '言えば楽です', '冗談で済みます', '気持ちは、私の', '気持ちなの', '結果にされたら', '結果にせず', '俺の言葉です', '正面で聞きます', '言うか、聞くか', '私の言葉だね', '俺もだと言うことも', '黙って見つめることも', 'おじいちゃんの喜びにもせず', '心臓の音の冗談に隠れず', 'あの夏の写真の前で、まっすぐ']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a245 への
// 全到達状態が GOOD 判定通過後（a208 通過・a277 未通過）のみであり、
// film が 0／1 の両型とも到達可能であること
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
const filmSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a245') {
    hits++;
    filmSeen.add(f.film || 0);
    if (!isGood || isNormal) throw new Error(`a245 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a245');
if (!filmSeen.has(0) || !filmSeen.has(1)) throw new Error(`film variants unreachable at a245: ${[...filmSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a245').jump = 'a1364';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a245 -> a1364..a1392 -> a901 (${SCENE.length} new nodes, anchor hits ${hits}, film ${[...filmSeen].sort().join('/')})`);
