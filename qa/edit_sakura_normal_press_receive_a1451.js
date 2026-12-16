// W2 質的改善：桜編 NORMAL press回収直前（a440→press回収 a990 の直前）に、
// 開けた個展を真実の見返りにしたい気持ちと「嬉しいよ」の平らな声で
// 今日を閉じる逃げへのすれ違いと、追う／提案するの選び直し
// a1451-a1480 を挿入する
// 診断（2026-12-17 07:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1615（together）、桜編 NORMAL の回収群（a990 press
// 等）」に対応し、各候補の回収直前場面を照合した。優奈編 d1615 は
// 直前に悠太の「隣にいただけですよ」への優奈自身の訂正「隣にいて
// くれて、助かりました。それは本当です。隣にいる、というのは大きな
// ことです」（d275c-d1253）があり、桜編 NORMAL a990 は前段
// a1337-a1363 に平らな笑顔を助けを求める合図にしない選び直しがある
// が、それは缶を藤堂へ渡す場面の軸であり、個展が開けた後の
// press 回収そのものの軸ではなかった。判定ゲート a207（trust 2未満）
// で NORMAL に入り、a1337-a1363 の選び直し、saw 回収 a1007、film
// 回収を経て個展が開かれ（a282）、ミキの「盛況だね。……でもさくら、
// 時々。遠く見てるよね。最近ずっと」（a283-a644）にさくらが
// 「そんなことないよ。嬉しいよ」（a284-a636）と返し、悠太の内心
// 「（嬉しい、の声も平らなままだった）」（a285-a440）の直後に
// press 回収 a990 へ直行していた。回収は型により「中止の理由、
// 追ってくれたね。平らな声を、見逃さなかった。個展は、開けたよ。
// でも本当のことは、まだ言えないの。ごめんね、悠太。」
// （a991-a998、press=1）／「小さな展示を、提案してくれたね。店の
// 壁から、今日の個展だよ。居場所を、くれたのに。本当のことは、
// まだ言えないの。」（a999-a1006、press=0）であり、合流直後に
// 藤堂の来訪 a286 が続く。だが現在場面で悠太は内心で平らな声に
// 気づくだけで、中止の理由を追うことも小さな展示を提案することも
// 開けた個展を真実の見返りにせず「嬉しいよ」の平らな声で今日を
// 閉じもせず彼女が自分の言葉で「まだ言えないの」と言えるよう
// 言えないことも含めて受け取るための手だったと選び直した場面を
// 経ていないため、「個展は、開けたよ」「居場所を、くれたのに」と
// いう彼女自身の言葉の帰属と、「ごめんね、悠太」という謝罪の
// 受け手の根拠が薄かった。缶を渡す場面の選び直し
// （a1337-a1363、平らな笑顔を合図にしない軸）と GOOD press 回収
// 直前の選び直し（a1393-a1420、個展を手柄の証明にしない軸）とは
// 別に、ここでは個展が開けた後で受け取る側が開けたことを真実を
// 言えるはずだという請求にも、平らな「嬉しいよ」での締めにも
// 逃げない姿勢そのものを軸にした。
// 対応：a440 の直後・press 回収 a990 の直前に同じ個展会場の続き
// として挿入した。悠太は「開けたのだから言えるはず、と思いたい
// です。でも、それは個展を真実の見返りにしたいだけかもしれません」
// と見返りにしたい気持ちを口にするが、さくらは「私の居場所を、
// 借りにしないで」と小さく衝突する。悠太は「嬉しいよ、と受ければ
// 楽です。今日は閉じます」と逃げの正体を認め、さくらは
// 「理由を追ったのも、提案したのも本当なの。でも借りにされたら
// 声が止まるの」と本音を口にする。悠太は「追うなら、真実を
// 求めず追います。提案するなら、場所を貸さず隣で支えます」と
// 向き合い方を選び直し、さくらは「追うか、提案か。どちらも私の
// 場所」と受けて、地の文「中止の理由を追うことも、小さな展示を
// 提案することも、開けた個展を真実の見返りにせず、「嬉しいよ」の
// 平らな声で今日を閉じもせず、彼女が自分の言葉で「まだ言えない
// の」と言えるよう、言えないことも含めて受け取るための手だった。
// さくらは壁の写真から目を離さなかった」で press 回収 a990 へ
// 接続した。本当のことはまだ言えていないため NORMAL の成立は
// 変わらず、二つの回収型が見返りにしたい気持ちと平らな声で閉じる
// 逃げを引っ込めた後の彼女自身の言葉として読めるようになり、
// 合流後の藤堂の「おかげで、家も静かになりました」も、丸く
// 収まった今日の確認ではなく、言えないことを抱えたまま受け取る
// 者同士の前で交わされる言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 a440 への全到達
// 状態が NORMAL 判定通過後（a277 通過・a208 未通過）のみであり、
// press が 0／1 の両型とも到達可能であることを検証済み。判定
// 条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1451', '', '「嬉しいよ」——平らな声のままだった。個展は開けた。だが開けたことは、本当のことを言えるようになった証明ではない。開けたのだから言えるはずだと思えば、追ったことも提案したことも、真実を引き出す借りになってしまう。', 'a1452'],
  ['a1452', '悠太', '開けたのだから', 'a1453'],
  ['a1453', '悠太', '言えるはず、と', 'a1454'],
  ['a1454', '悠太', '思いたいです', 'a1455'],
  ['a1455', '悠太', 'でも、それは', 'a1456'],
  ['a1456', '悠太', '個展を真実の', 'a1457'],
  ['a1457', '悠太', '見返りにしたい', 'a1458'],
  ['a1458', '悠太', 'だけかも', 'a1459'],
  ['a1459', '悠太', 'しれません', 'a1460'],
  ['a1460', 'さくら', '私の居場所を、', 'a1461', { face: 'serious', char: true }],
  ['a1461', 'さくら', '借りにしないで', 'a1462', { face: 'serious', char: true }],
  ['a1462', '悠太', '嬉しいよ、と', 'a1463'],
  ['a1463', '悠太', '受ければ楽です', 'a1464'],
  ['a1464', '悠太', '今日は閉じます', 'a1465'],
  ['a1465', 'さくら', '理由を追ったのも、', 'a1466', { face: 'sad', char: true }],
  ['a1466', 'さくら', '提案したのも', 'a1467', { face: 'sad', char: true }],
  ['a1467', 'さくら', '本当なの', 'a1468', { face: 'sad', char: true }],
  ['a1468', 'さくら', 'でも借りに', 'a1469', { face: 'sad', char: true }],
  ['a1469', 'さくら', 'されたら', 'a1470', { face: 'sad', char: true }],
  ['a1470', 'さくら', '声が止まるの', 'a1471', { face: 'sad', char: true }],
  ['a1471', '悠太', '追うなら、', 'a1472'],
  ['a1472', '悠太', '真実を求めず', 'a1473'],
  ['a1473', '悠太', '追います', 'a1474'],
  ['a1474', '悠太', '提案するなら、', 'a1475'],
  ['a1475', '悠太', '場所を貸さず', 'a1476'],
  ['a1476', '悠太', '隣で支えます', 'a1477'],
  ['a1477', 'さくら', '追うか、提案か', 'a1478', { face: 'smile', char: true }],
  ['a1478', 'さくら', 'どちらも私の場所', 'a1479', { face: 'smile', char: true }],
  ['a1479', '悠太', 'はい。', 'a1480'],
  ['a1480', '', '中止の理由を追うことも、小さな展示を提案することも、開けた個展を真実の見返りにせず、「嬉しいよ」の平らな声で今日を閉じもせず、彼女が自分の言葉で「まだ言えないの」と言えるよう、言えないことも含めて受け取るための手だった。さくらは壁の写真から目を離さなかった。', 'a990'],
];

// 判定ゲート：trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// press 回収ゲート：a990 press 1以上で a991、他は a999、二型とも a286 へ合流
const pg = g.scenes.find(x => x.id === 'a990');
if (!pg || JSON.stringify(pg.branch) !== JSON.stringify({ flag: 'press', min: 1, then: 'a991', else: 'a999' })) {
  throw new Error(`a990 branch mismatch: ${JSON.stringify(pg && pg.branch)}`);
}
for (const tail of ['a998', 'a1006']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a286') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：a440（悠太「平らなままだった）」→a990）、a990 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'a440');
if (!anchor || anchor.jump !== 'a990' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '平らなままだった）') {
  throw new Error(`a440 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('a990').join(',') !== 'a440') {
  throw new Error(`a990 predecessors mismatch: ${JSON.stringify(predsOf('a990'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['a283', '盛況だね'], ['a284', 'そんなことないよ'], ['a636', '嬉しいよ'],
  ['a285', '嬉しい、の声も'], ['a440', '平らなままだった）'],
  ['a991', '中止の理由、'], ['a995', '個展は、開けたよ。'], ['a997', 'まだ言えないの。'],
  ['a998', 'ごめんね、悠太。'], ['a999', '小さな展示を、'], ['a1002', '今日の個展だよ。'],
  ['a1004', 'くれたのに。'], ['a1006', 'まだ言えないの。'],
  ['a541', '静かになりました'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：press の設定箇所は a115 のみで肯定=1／否定=0
const a115 = g.scenes.find(x => x.id === 'a115');
if (!a115 || !a115.choice || a115.choice[0].set.press !== 1 || a115.choice[1].set.press !== 0) {
  throw new Error(`a115 set mismatch: ${JSON.stringify(a115 && a115.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'press' in c.set && n.id !== 'a115') throw new Error(`unexpected press setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['言えるようになった証明ではない', '真実を引き出す借りになってしまう', '開けたのだから', '言えるはず、と', '個展を真実の', '見返りにしたい', '私の居場所を、', '借りにしないで', '嬉しいよ、と', '受ければ楽です', '今日は閉じます', '理由を追ったのも、', '提案したのも', 'でも借りに', '声が止まるの', '真実を求めず', '場所を貸さず', '追うか、提案か', 'どちらも私の場所', '開けた個展を真実の見返りにせず', '言えないことも含めて受け取るための手だった', '壁の写真から目を離さなかった']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a440 への
// 全到達状態が NORMAL 判定通過後（a277 通過・a208 未通過）のみであり、
// press が 0／1 の両型とも到達可能であること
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
const pressSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a440') {
    hits++;
    pressSeen.add(f.press || 0);
    if (!isNormal || isGood) throw new Error(`a440 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a440');
if (!pressSeen.has(0) || !pressSeen.has(1)) throw new Error(`press variants unreachable at a440: ${[...pressSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a440').jump = 'a1451';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a440 -> a1451..a1480 -> a990 (${SCENE.length} new nodes, anchor hits ${hits}, press ${[...pressSeen].sort().join('/')})`);
