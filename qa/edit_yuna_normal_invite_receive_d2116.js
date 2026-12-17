// W2 質的改善：優奈編 NORMAL invite回収直前（d1362→invite回収
// d1660 の直前）に、三人で届けられたことや明日を決められたことを
// 彼女の言葉が届く保証にしたい気持ちと「一人では届けられません
// でした」の感謝で今日を閉じる逃げへのすれ違いと、誘う／決めるの
// 選び直し d2116-d2145 を挿入する
// 診断（2026-12-17 10:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1660（invite、直前は感謝のみで選び直しなし）
// ／d1598（courage）」に対応し、各候補の回収直前場面を照合した。
// d1598 は判定直後の選び直し d1963-d1991（背中を押す／急かさず
// 見守る軸）と帰り道の地の文 d274 の直後であり、courage 回収
// そのものの軸で既に選び直しがあるため、次に薄かった invite
// 回収 d1660 を対象にした。判定ゲート d235（courage 3未満）で
// NORMAL に入り、d1963-d1991、courage 回収 d1598 を経て、優奈の
// 「悠太さん、今日はありがとう。助かりました。一人では、きっと
// 届けられませんでした。」（d275-d1362）の直後に invite 回収
// d1660 へ直行していた。回収は型により「あの日、榊さんも
// 誘ってくれた。三人で、届けられた。祖母の言葉は、届いたのに。
// 私の言葉は、三人でも、届かないの。」（d1661-d1669、invite=1）／
// 「あの日、明日届けようと言ってくれた。決められたから、
// 届けられたのに。私の言葉は、明日を決められないの。」
// （d1670-d1677、invite=0）であり、合流直後に悠太の「俺は、
// 隣にいただけですよ」（d275b-d1185）と together 回収前の
// 選び直し d2086-d2115 が続く。だが現在場面で悠太は感謝を
// 受けたまま一言も発しておらず、榊さんも誘うことも明日を
// 決めることも三人で届けられたことや明日を決められたことを
// 彼女の言葉が届く保証にせず「一人では届けられませんでした」の
// 感謝で今日を閉じもせず彼女が自分の言葉で「届かないの」
// 「決められないの」と言えるよう人数にも日付にも縛られない
// 言葉を受け取るための手だったと選び直した場面を経ていない
// ため、「三人でも」「明日を決められないの」という彼女自身の
// 言葉の帰属が薄かった。判定直後の選び直し（d1963-d1991、
// 祖母の続きにしない軸）と together 回収前の選び直し
// （d2086-d2115、隣を証明にしない軸）とは別に、ここでは
// 人数や日付を受け取る側が保証の請求にも感謝の締めにも
// 逃げない姿勢そのものを軸にした。
// 対応：d1362 の直後・invite 回収 d1660 の直前に同じ書庫の
// 続きとして挿入した。悠太は「三人で届いた、明日も決めたと
// 言いたいです。でも、それは人数や日付で決めたいだけかも
// しれません」と保証にしたい気持ちを口にするが、優奈は
// 「私の言葉を、人数や日付で決めないで」と小さく衝突する。
// 悠太は「助かりました、と受ければ楽です。感謝で閉じます」と
// 逃げの正体を認め、優奈は「誘ったのも、明日を決めたのも
// あの日なの。でも保証にされたら期限みたいに言葉が止まるの」と
// 本音を口にする。悠太は「誘うときは、保証にせず三人で支えます。
// 決めるなら、期限にせず明日を待ちます」と向き合い方を
// 選び直し、優奈は「誘うか、決めるか。どちらもあの日」と受けて、
// 地の文「榊さんも誘うことも、明日届けようと決めることも、
// 三人で届けられたことや明日を決められたことを彼女の言葉が
// 届く保証にせず、「一人では届けられませんでした」の感謝で
// 今日を閉じもせず、彼女が自分の言葉で「届かないの」
// 「決められないの」と言えるよう、人数にも日付にも縛られない
// 言葉を受け取るための手だった。優奈さんは棚の本へそっと手を
// 伸ばした」で invite 回収 d1660 へ接続した。彼女の言葉は
// まだ届いていないため NORMAL の成立は変わらず、二つの回収型が
// 保証にしたい気持ちと感謝で閉じる逃げを引っ込めた後の彼女
// 自身の言葉として読めるようになり、合流後の「隣にいただけ
// ですよ」も感謝への謙遜ではなく人数にも日付にも縛られない
// 言葉を受け取る者同士の言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 d1362 への
// 全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみで
// あり、invite が 0／1 の両型とも到達可能であることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2116', '', '「届けられませんでした」——その感謝の前で、今日は閉じられそうだった。だが三人で届けられたことも、明日を決められたことも、彼女の言葉が届く保証ではない。祖母の言葉が届いたから彼女の言葉も届くはずだと思えば、誘ったことも決めたことも、まだ届かない言葉への期限になってしまう。', 'd2117'],
  ['d2117', '悠太', '三人で届いた、', 'd2118'],
  ['d2118', '悠太', '明日も決めたと', 'd2119'],
  ['d2119', '悠太', '言いたいです', 'd2120'],
  ['d2120', '悠太', 'でも、それは', 'd2121'],
  ['d2121', '悠太', '人数や日付で', 'd2122'],
  ['d2122', '悠太', '決めたいだけかも', 'd2123'],
  ['d2123', '悠太', 'しれません', 'd2124'],
  ['d2124', '優奈', '私の言葉を、', 'd2125', { face: 'serious', char: true }],
  ['d2125', '優奈', '人数や日付で', 'd2126', { face: 'serious', char: true }],
  ['d2126', '優奈', '決めないで', 'd2127', { face: 'serious', char: true }],
  ['d2127', '悠太', '助かりました、と', 'd2128'],
  ['d2128', '悠太', '受ければ楽です', 'd2129'],
  ['d2129', '悠太', '感謝で閉じます', 'd2130'],
  ['d2130', '優奈', '誘ったのも、', 'd2131', { face: 'sad', char: true }],
  ['d2131', '優奈', '明日を決めたのも', 'd2132', { face: 'sad', char: true }],
  ['d2132', '優奈', 'あの日なの', 'd2133', { face: 'sad', char: true }],
  ['d2133', '優奈', 'でも保証に', 'd2134', { face: 'sad', char: true }],
  ['d2134', '優奈', 'されたら', 'd2135', { face: 'sad', char: true }],
  ['d2135', '優奈', '期限みたいに', 'd2136', { face: 'sad', char: true }],
  ['d2136', '優奈', '言葉が止まるの', 'd2137', { face: 'sad', char: true }],
  ['d2137', '悠太', '誘うときは、', 'd2138'],
  ['d2138', '悠太', '保証にせず', 'd2139'],
  ['d2139', '悠太', '三人で支えます', 'd2140'],
  ['d2140', '悠太', '決めるなら、', 'd2141'],
  ['d2141', '悠太', '期限にせず', 'd2142'],
  ['d2142', '悠太', '明日を待ちます', 'd2143'],
  ['d2143', '優奈', '誘うか、決めるか', 'd2144', { face: 'smile', char: true }],
  ['d2144', '優奈', 'どちらもあの日', 'd2145', { face: 'smile', char: true }],
  ['d2145', '', '榊さんも誘うことも、明日届けようと決めることも、三人で届けられたことや明日を決められたことを彼女の言葉が届く保証にせず、「一人では届けられませんでした」の感謝で今日を閉じもせず、彼女が自分の言葉で「届かないの」「決められないの」と言えるよう、人数にも日付にも縛られない言葉を受け取るための手だった。優奈さんは棚の本へそっと手を伸ばした。', 'd1660'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// invite 回収ゲート：d1660 invite 1以上で d1661、他は d1670、二型とも d275b へ合流
const pg = g.scenes.find(x => x.id === 'd1660');
if (!pg || JSON.stringify(pg.branch) !== JSON.stringify({ flag: 'invite', min: 1, then: 'd1661', else: 'd1670' })) {
  throw new Error(`d1660 branch mismatch: ${JSON.stringify(pg && pg.branch)}`);
}
for (const tail of ['d1669', 'd1677']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd275b') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d1362（優奈「ませんでした。」→d1660）、d1660 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd1362');
if (!anchor || anchor.jump !== 'd1660' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '優奈' || anchor.text !== 'ませんでした。') {
  throw new Error(`d1362 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('d1660').join(',') !== 'd1362') {
  throw new Error(`d1660 predecessors mismatch: ${JSON.stringify(predsOf('d1660'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['d1025', '今日はありがとう。'], ['d716', '助かりました。'], ['d1362', 'ませんでした。'],
  ['d1661', 'あの日、榊さんも'], ['d1664', '届けられた。'], ['d1669', '届かないの。'],
  ['d1671', '明日届けようと'], ['d1674', '届けられたのに。'], ['d1677', '決められないの。'],
  ['d1185', '隣にいただけですよ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：invite の設定箇所は d158 のみで榊さん誘い=1／明日決め=0
const d158 = g.scenes.find(x => x.id === 'd158');
if (!d158 || !d158.choice || d158.choice[0].set.invite !== 0 || d158.choice[1].set.invite !== 1) {
  throw new Error(`d158 set mismatch: ${JSON.stringify(d158 && d158.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'invite' in c.set && n.id !== 'd158') throw new Error(`unexpected invite setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['彼女の言葉が届く保証ではない', 'まだ届かない言葉への期限になってしまう', '三人で届いた、', '明日も決めたと', '人数や日付で', '決めたいだけかも', '助かりました、と', '感謝で閉じます', '明日を決めたのも', 'でも保証に', '期限みたいに', '言葉が止まるの', '誘うときは、', '保証にせず', '三人で支えます', '決めるなら、', '期限にせず', '明日を待ちます', '誘うか、決めるか', 'どちらもあの日', '彼女の言葉が届く保証にせず', '人数にも日付にも縛られない言葉を受け取るための手だった', '棚の本へそっと手を伸ばした']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1362 への
// 全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、
// invite が 0／1 の両型とも到達可能であること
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
const inviteSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1362') {
    hits++;
    inviteSeen.add(f.invite || 0);
    if (!isNormal || isGood) throw new Error(`d1362 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d1362');
if (!inviteSeen.has(0) || !inviteSeen.has(1)) throw new Error(`invite variants unreachable at d1362: ${[...inviteSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1362').jump = 'd2116';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1362 -> d2116..d2145 -> d1660 (${SCENE.length} new nodes, anchor hits ${hits}, invite ${[...inviteSeen].sort().join('/')})`);
