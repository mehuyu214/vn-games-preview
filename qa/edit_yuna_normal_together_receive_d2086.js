// W2 質的改善：優奈編 NORMAL together回収直前（d1253→together回収
// d1615 の直前）に、隣にいたことを彼女の言葉が届いた証明にしたい
// 気持ちと「いただけですよ」の謙遜で済ませる逃げへのすれ違いと、
// 一緒に届ける／任せるの選び直し d2086-d2115 を挿入する
// 診断（2026-12-17 09:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1615（together）」に対応し、回収直前場面を
// 照合した。判定ゲート d235（courage 3未満）で NORMAL に入り、
// 判定直後の選び直し d1963-d1991（祖母の続きにしない軸）、
// courage 回収 d1598、invite 回収 d1660 を経て、悠太の
// 「隣にいただけですよ」（d275b-d1185）に優奈が「隣にいてくれて、
// 助かりました。それは本当です。隣にいる、というのは大きな
// ことです」（d275c-d1253）と訂正した直後に together 回収 d1615 へ
// 直行していた。回収は型により「一緒に届けようと言ってくれた日。
// 隣にいる、と言えたのに。私の言葉だけ、届かないの。」
// （d1616-d1621、together=1）／「判断に任せると言ってくれた日。
// 自分で決めて、届けられたのに。私の言葉だけ、届かないの。」
// （d1622-d1627、together=0）であり、合流直後に「……わたしは、
// 直すことしかできません。届けるのは、祖母の言葉だけ」
// （d276-d1113）が続く。だが現在場面で悠太は謙遜を訂正された
// まま一言も発しておらず、一緒に届けようと言うことも判断を
// 任せることも隣にいたことを彼女の言葉が届いた証明にせず
// 「いただけですよ」の謙遜で今日を閉じもせず彼女が自分の言葉で
// 「届かないの」と言えるよう届かない言葉を受け取るための手
// だったと選び直した場面を経ていないため、「隣にいる、と言えた
// のに」「自分で決めて、届けられたのに」という彼女自身の言葉の
// 帰属が薄かった。判定直後の選び直し（d1963-d1991、祖母の続きに
// しない軸）と ledger 回収前の選び直し（d2056-d2085、記録や声を
// 証明にしない軸）とは別に、ここでは隣にいること自体を受け取る
// 側が届いた証明の請求にも謙遜の締めにも逃げない姿勢そのものを
// 軸にした。
// 対応：d1253 の直後・together 回収 d1615 の直前に同じ書庫の
// 続きとして挿入した。悠太は「隣にいたのだから届いた、と思いたい
// です。でも、それは隣を証明にしたいだけかもしれません」と
// 証明にしたい気持ちを口にするが、優奈は「私の言葉を、隣の
// 証明にしないで」と小さく衝突する。悠太は「いただけ、と言えば
// 楽です。謙遜で済みます」と逃げの正体を認め、優奈は
// 「一緒に、と言ったのも任せたのもあの日なの。でも証明にされたら
// 隣が遠くなるの」と本音を口にする。悠太は「一緒に届ける
// なら、届いたふりをせず隣にいます。任せるなら、離れず判断を
// 受け取ります」と向き合い方を選び直し、優奈は「一緒に届けるか、
// 任せるか。どちらも、隣だね」と受けて、地の文「一緒に届けようと
// 言うことも、判断を任せることも、隣にいたことを彼女の言葉が
// 届いた証明にせず、「いただけですよ」の謙遜で今日を閉じもせず、
// 彼女が自分の言葉で「届かないの」と言えるよう、届かない言葉を
// 受け取るための手だった。優奈さんは本の背をそっと撫でた」で
// together 回収 d1615 へ接続した。彼女の言葉はまだ届いていない
// ため NORMAL の成立は変わらず、二つの回収型が証明にしたい
// 気持ちと謙遜で済ませる逃げを引っ込めた後の彼女自身の言葉として
// 読めるようになり、合流後の「届けるのは、祖母の言葉だけ」も
// 隣への感謝の結論ではなく届かない言葉を受け取る者同士の言葉
// として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 d1253 への全到達
// 状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、
// together が 0／1 の両型とも到達可能であることを検証済み。判定
// 条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2086', '', '「大きなことです」——その訂正の前で、謙遜は行き場を失った。だが隣にいたことは、彼女の言葉が届いた証明ではない。隣にいたのだから届いたはずだと思えば、一緒に届けようと言ったことも任せたことも、届かない言葉を否定する証明になってしまう。', 'd2087'],
  ['d2087', '悠太', '隣にいたのだから', 'd2088'],
  ['d2088', '悠太', '届いた、と', 'd2089'],
  ['d2089', '悠太', '思いたいです', 'd2090'],
  ['d2090', '悠太', 'でも、それは', 'd2091'],
  ['d2091', '悠太', '隣を証明に', 'd2092'],
  ['d2092', '悠太', 'したいだけかも', 'd2093'],
  ['d2093', '悠太', 'しれません', 'd2094'],
  ['d2094', '優奈', '私の言葉を、', 'd2095', { face: 'serious', char: true }],
  ['d2095', '優奈', '隣の証明に', 'd2096', { face: 'serious', char: true }],
  ['d2096', '優奈', 'しないで', 'd2097', { face: 'serious', char: true }],
  ['d2097', '悠太', 'いただけ、と', 'd2098'],
  ['d2098', '悠太', '言えば楽です', 'd2099'],
  ['d2099', '悠太', '謙遜で済みます', 'd2100'],
  ['d2100', '優奈', '一緒に、と', 'd2101', { face: 'sad', char: true }],
  ['d2101', '優奈', '言ったのも', 'd2102', { face: 'sad', char: true }],
  ['d2102', '優奈', '任せたのも', 'd2103', { face: 'sad', char: true }],
  ['d2103', '優奈', 'あの日なの', 'd2104', { face: 'sad', char: true }],
  ['d2104', '優奈', 'でも証明に', 'd2105', { face: 'sad', char: true }],
  ['d2105', '優奈', 'されたら', 'd2106', { face: 'sad', char: true }],
  ['d2106', '優奈', '隣が遠くなるの', 'd2107', { face: 'sad', char: true }],
  ['d2107', '悠太', '一緒に届けるなら、', 'd2108'],
  ['d2108', '悠太', '届いたふりをせず', 'd2109'],
  ['d2109', '悠太', '隣にいます', 'd2110'],
  ['d2110', '悠太', '任せるなら、', 'd2111'],
  ['d2111', '悠太', '離れず判断を', 'd2112'],
  ['d2112', '悠太', '受け取ります', 'd2113'],
  ['d2113', '優奈', '一緒に届けるか、', 'd2114', { face: 'smile', char: true }],
  ['d2114', '優奈', '任せるか', 'd2115', { face: 'smile', char: true }],
  ['d2115', '', '一緒に届けようと言うことも、判断を任せることも、隣にいたことを彼女の言葉が届いた証明にせず、「いただけですよ」の謙遜で今日を閉じもせず、彼女が自分の言葉で「届かないの」と言えるよう、届かない言葉を受け取るための手だった。優奈さんは本の背をそっと撫でた。', 'd1615'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// together 回収ゲート：d1615 together 1以上で d1616、他は d1622、二型とも d276 へ合流
const pg = g.scenes.find(x => x.id === 'd1615');
if (!pg || JSON.stringify(pg.branch) !== JSON.stringify({ flag: 'together', min: 1, then: 'd1616', else: 'd1622' })) {
  throw new Error(`d1615 branch mismatch: ${JSON.stringify(pg && pg.branch)}`);
}
for (const tail of ['d1621', 'd1627']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd276') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d1253（優奈「大きなことです」→d1615）、d1615 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd1253');
if (!anchor || anchor.jump !== 'd1615' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '優奈' || anchor.text !== '大きなことです') {
  throw new Error(`d1253 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('d1615').join(',') !== 'd1253') {
  throw new Error(`d1615 predecessors mismatch: ${JSON.stringify(predsOf('d1615'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['d1185', '隣にいただけですよ'], ['d275c', '隣にいてくれて、'], ['d640', 'それは本当です。'],
  ['d1253', '大きなことです'],
  ['d1616', '一緒に届けようと'], ['d1619', 'と言えたのに。'], ['d1621', '届かないの。'],
  ['d1622', '判断に任せると'], ['d1625', '届けられたのに。'], ['d1627', '届かないの。'],
  ['d1113', '祖母の言葉だけ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：together の設定箇所は d60 のみで肯定=1／否定=0
const d60 = g.scenes.find(x => x.id === 'd60');
if (!d60 || !d60.choice || d60.choice[0].set.together !== 1 || d60.choice[1].set.together !== 0) {
  throw new Error(`d60 set mismatch: ${JSON.stringify(d60 && d60.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'together' in c.set && n.id !== 'd60') throw new Error(`unexpected together setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['彼女の言葉が届いた証明ではない', '届かない言葉を否定する証明になってしまう', '隣にいたのだから', '隣を証明に', 'したいだけかも', '隣の証明に', 'いただけ、と', '謙遜で済みます', '任せたのも', '隣が遠くなるの', '一緒に届けるなら、', '届いたふりをせず', '離れず判断を', '一緒に届けるか、', '隣にいたことを彼女の言葉が届いた証明にせず', '届かない言葉を受け取るための手だった', '本の背をそっと撫でた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1253 への
// 全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、
// together が 0／1 の両型とも到達可能であること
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
const togetherSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1253') {
    hits++;
    togetherSeen.add(f.together || 0);
    if (!isNormal || isGood) throw new Error(`d1253 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d1253');
if (!togetherSeen.has(0) || !togetherSeen.has(1)) throw new Error(`together variants unreachable at d1253: ${[...togetherSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1253').jump = 'd2086';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1253 -> d2086..d2115 -> d1615 (${SCENE.length} new nodes, anchor hits ${hits}, together ${[...togetherSeen].sort().join('/')})`);
