// W2 質的改善：優奈編 NORMAL ledger回収直前（d1212→ledger回収 d1641 の直前）に、
// 台帳の記録や園田さんの声を祖母の気持ちが届いた証明にしたい気持ちと
// 「立派な配達でした」の賞賛で済ませる逃げへのすれ違いと、調べる／聞くの
// 選び直し d2056-d2085 を挿入する
// 診断（2026-12-17 06:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1615（together）／d1641（ledger）、桜編 NORMAL の
// 回収群（a990 press 等）」に対応し、各候補の回収直前場面を照合した。
// 優奈編 d1615 は直前に悠太の「隣にいただけですよ」への優奈自身の訂正
// 「隣にいてくれて、助かりました。それは本当です。隣にいる、というのは
// 大きなことです」（d275c-d1253）があり、桜編 NORMAL a990 は直前場面の
// 前段 a1337-a1363 に平らな笑顔を合図にしない選び直しがある。次に
// 薄かったのは優奈編 NORMAL の ledger 回収 d1641 だった。判定ゲート
// d235（courage 3未満）で NORMAL に入り、判定直後の選び直し
// d1963-d1991（祖母の続きにしない軸）、組合せ回収 d1598、invite 回収
// d1660、together 回収 d1615 を経て、優奈が「……わたしは、直すことしか
// できません。届けるのは、祖母の言葉だけ」（d276-d1113）と漏らし、
// 悠太の「立派な配達でした」（d1197）への訂正「あれは、祖母の言葉
// です。わたしの言葉じゃ、ない」（d278-d1212）の直後に ledger 回収
// d1641 へ直行していた。回収は型により「あの時、台帳を調べたいって
// 言ってくれた。記録が、祖母の気持ちを教えてくれた。私の気持ちは、
// 記録のどこにもないの。」（d1642-d1650、ledger=1）／「あの時、
// 園田さんに聞きたいって言ってくれた。人の声が、祖母の気持ちを届けて
// くれた。私の声は、まだ届いていないの。」（d1651-d1659、ledger=0）
// であり、合流直後に「わたしの言葉は、まだ製本中なんです」
// （d392/d870）と handed 回収前の選び直し d2026-d2055 が続く。だが
// 現在場面で悠太は賞賛を訂正されたまま一言も発しておらず、台帳を
// 調べることも園田さんに聞くことも祖母の気持ちが届いた証明にせず
// 「立派な配達でした」の賞賛で済ませもせず彼女が自分の言葉で
// 「ないの」「いないの」と言えるよう届いていない声を受け取るための
// 手だったと選び直した場面を経ていないため、「記録が、祖母の気持ちを
// 教えてくれた」「人の声が、祖母の気持ちを届けてくれた」という彼女
// 自身の言葉の帰属が薄かった。判定直後の選び直し（d1963-d1991）と
// handed 回収前の選び直し（d2026-d2055、見返りにしない軸）とは別に、
// ここでは記録や声を受け取る側が証明の請求にも賞賛の締めにも逃げない
// 姿勢そのものを軸にした。
// 対応：d1212 の直後・ledger 回収 d1641 の直前に同じ書庫の修理台の
// 続きとして挿入した。悠太は「届いた、と言いたいです。でも、それは
// 記録や声で証明したいだけかもしれません」と証明にしたい気持ちを口に
// するが、優奈は「私の気持ちを、証明にしないで」と小さく衝突する。
// 悠太は「立派でした、と言えば楽です。賞賛で済みます」と逃げの正体を
// 認め、優奈は「調べたのも、聞いたのもあの日なの。でも証明にされたら
// 言えなくなるの」と本音を口にする。悠太は「調べるなら、証明にせず
// 調べます。聞くなら、届いたことにせず受け取ります」と向き合い方を
// 選び直し、優奈は「調べるか、聞くか。どちらも、あの日だね」と受けて、
// 地の文「台帳を調べることも、園田さんに聞くことも、祖母の気持ちが
// 届いた証明にせず、「立派な配達でした」の賞賛で済ませもせず、彼女が
// 自分の言葉で「ないの」「いないの」と言えるよう、届いていない声を
// 受け取るための手だった。優奈さんは閉じた頁にそっと手を置いた」で
// ledger 回収 d1641 へ接続した。彼女の気持ちはまだ記録にも声にも
// 届いていないため NORMAL の成立は変わらず、二つの回収型が証明に
// したい気持ちと賞賛で済ませる逃げを引っ込めた後の彼女自身の言葉と
// して読めるようになり、合流後の「まだ製本中なんです」も証明の結論
// ではなく届いていない声を受け取る者同士の言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 d1212 への全到達状態が
// NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、ledger が
// 0／1 の両型とも到達可能であることを検証済み。判定条件・既存セーブ
// 互換は不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2056', '', '「わたしの言葉じゃない」——その訂正の前で、賞賛は行き場を失った。だが台帳を調べたことも、園田さんに聞いたことも、祖母の気持ちが届いた証明にはならない。記録や声で届いたことにしてしまえば、まだ届いていない彼女の声を、俺の言葉で先に届いたことにしてしまう。', 'd2057'],
  ['d2057', '悠太', '届いた、と', 'd2058'],
  ['d2058', '悠太', '言いたいです', 'd2059'],
  ['d2059', '悠太', 'でも、それは', 'd2060'],
  ['d2060', '悠太', '記録や声で', 'd2061'],
  ['d2061', '悠太', '証明したい', 'd2062'],
  ['d2062', '悠太', 'だけかも', 'd2063'],
  ['d2063', '悠太', 'しれません', 'd2064'],
  ['d2064', '優奈', '私の気持ちを、', 'd2065', { face: 'serious', char: true }],
  ['d2065', '優奈', '証明にしないで', 'd2066', { face: 'serious', char: true }],
  ['d2066', '悠太', '立派でした、と', 'd2067'],
  ['d2067', '悠太', '言えば楽です', 'd2068'],
  ['d2068', '悠太', '賞賛で済みます', 'd2069'],
  ['d2069', '優奈', '調べたのも、', 'd2070', { face: 'sad', char: true }],
  ['d2070', '優奈', '聞いたのも', 'd2071', { face: 'sad', char: true }],
  ['d2071', '優奈', 'あの日なの', 'd2072', { face: 'sad', char: true }],
  ['d2072', '優奈', 'でも証明に', 'd2073', { face: 'sad', char: true }],
  ['d2073', '優奈', 'されたら', 'd2074', { face: 'sad', char: true }],
  ['d2074', '優奈', '言えなくなるの', 'd2075', { face: 'sad', char: true }],
  ['d2075', '悠太', '調べるなら、', 'd2076'],
  ['d2076', '悠太', '証明にせず', 'd2077'],
  ['d2077', '悠太', '調べます', 'd2078'],
  ['d2078', '悠太', '聞くなら、', 'd2079'],
  ['d2079', '悠太', '届いたことにせず', 'd2080'],
  ['d2080', '悠太', '受け取ります', 'd2081'],
  ['d2081', '優奈', '調べるか、聞くか', 'd2082', { face: 'smile', char: true }],
  ['d2082', '優奈', 'どちらも、', 'd2083', { face: 'smile', char: true }],
  ['d2083', '優奈', 'あの日だね', 'd2084', { face: 'smile', char: true }],
  ['d2084', '悠太', 'はい。', 'd2085'],
  ['d2085', '', '台帳を調べることも、園田さんに聞くことも、祖母の気持ちが届いた証明にせず、「立派な配達でした」の賞賛で済ませもせず、彼女が自分の言葉で「ないの」「いないの」と言えるよう、届いていない声を受け取るための手だった。優奈さんは閉じた頁にそっと手を置いた。', 'd1641'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// ledger 回収ゲート：d1641 ledger 1以上で d1642、他は d1651、二型とも d392 へ合流
const lg = g.scenes.find(x => x.id === 'd1641');
if (!lg || JSON.stringify(lg.branch) !== JSON.stringify({ flag: 'ledger', min: 1, then: 'd1642', else: 'd1651' })) {
  throw new Error(`d1641 branch mismatch: ${JSON.stringify(lg && lg.branch)}`);
}
for (const tail of ['d1650', 'd1659']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd392') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d1212（優奈「じゃ、ない。」→d1641）、d1641 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd1212');
if (!anchor || anchor.jump !== 'd1641' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '優奈' || anchor.text !== 'じゃ、ない。') {
  throw new Error(`d1212 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('d1641').join(',') !== 'd1212') {
  throw new Error(`d1641 predecessors mismatch: ${JSON.stringify(predsOf('d1641'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['d1113', '祖母の言葉だけ'], ['d1197', '立派な配達でした'], ['d1212', 'じゃ、ない。'],
  ['d1642', '台帳を'], ['d1647', '教えてくれた。'], ['d1650', 'ないの。'],
  ['d1651', '園田さんに'], ['d1656', '届けてくれた。'], ['d1659', 'いないの。'],
  ['d392', 'わたしの言葉は、'], ['d870', 'まだ製本中なんです'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：ledger の設定箇所は d122 のみで肯定=1／否定=0
const d122 = g.scenes.find(x => x.id === 'd122');
if (!d122 || !d122.choice || d122.choice[0].set.ledger !== 1 || d122.choice[1].set.ledger !== 0) {
  throw new Error(`d122 set mismatch: ${JSON.stringify(d122 && d122.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ledger' in c.set && n.id !== 'd122') throw new Error(`unexpected ledger setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['祖母の気持ちが届いた証明にはならない', '先に届いたことにしてしまう', '届いた、と', '記録や声で', '証明したい', '私の気持ちを、', '証明にしないで', '立派でした、と', '賞賛で済みます', '調べたのも、', 'でも証明に', '言えなくなるの', '証明にせず', '届いたことにせず', '調べるか、聞くか', 'あの日だね', '届いていない声を受け取るための手だった', '閉じた頁にそっと手を置いた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1212 への
// 全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、
// ledger が 0／1 の両型とも到達可能であること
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
const ledgerSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1212') {
    hits++;
    ledgerSeen.add(f.ledger || 0);
    if (!isNormal || isGood) throw new Error(`d1212 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d1212');
if (!ledgerSeen.has(0) || !ledgerSeen.has(1)) throw new Error(`ledger variants unreachable at d1212: ${[...ledgerSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1212').jump = 'd2056';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1212 -> d2056..d2085 -> d1641 (${SCENE.length} new nodes, anchor hits ${hits}, ledger ${[...ledgerSeen].sort().join('/')})`);
