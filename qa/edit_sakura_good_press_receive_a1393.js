// W2 質的改善：桜編 GOOD press回収直前（a243→press回収 a1054 の直前）に、
// 個展の成功を自分の手柄の証明にしたい気持ちと「みんなのおかげ」に
// 隠れる逃げへのすれ違いと、追う／提案するの選び直し a1393-a1420 を挿入する
// 診断（2026-12-17 03:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1615（together）／d1628（handed）、桜編 GOOD
// a1024（film最終）／a1054（press）」に対応し、各候補の回収直前場面を
// 照合した。優奈編 d1615 は直前に「隣にいただけですよ」への「大きな
// ことです」という小さな訂正があり、桜編 a1024 はフィルムの扱い自体に
// a1277-a1305 の選び直しと a1364-a1392 の告白の選び直しが既にある。
// 次に薄かったのは桜編 GOOD の press 回収 a1054 だった。判定ゲート
// a207（trust 2以上）で GOOD に入り、フィルム選択 a232 の選び直し
// a1277-a1305 を経て個展が開かれ（a241）、ミキの「大盛況っしょ！
// さくら、すごいよ」（a242-a468）にさくらが「みんなのおかげ。」
// （a243）と返した直後に press 回収 a1054 へ直行していた。回収は型に
// より「あの時、中止の理由追ってくれたね。平らな声の嘘を見逃さなかった。
// 個展は、開けたよ。今夜、本当のことを言えるの。」（a1055-a1061、
// press=1）／「あの時、小さな展示提案してくれたね。店の壁から、今日の
// 個展だよ。居場所を、くれた。今夜、本当のことを言えるの。」
// （a1062-a1068、press=0）であり、合流直後にさくらの「……ねえ悠太。
// 夜、時間ある？　大事な話」（a521-a678）が続く。だが現在場面で悠太は
// 一言も発しておらず、中止の理由を追うことも小さな展示を提案することも
// 個展を自分の手柄の証明にせず「みんなのおかげ」に隠れもせず彼女が
// 自分の言葉で「今夜、本当のことを言えるの」と言えるよう彼女の場所を
// 受け取るための手だったと選び直した場面を経ていないため、「個展は、
// 開けたよ」「居場所を、くれた」という彼女自身の言葉の帰属と、合流後の
// 大事な話の切り出しの根拠が薄かった。フィルム選択直前の選び直し
// （a1277-a1305、宝を軽くせず抱え込まず託す軸）と告白直前の選び直し
// （a1364-a1392、フィルムの結果の証明にせず冗談に隠れない軸）とは別に、
// ここでは個展を受け取る側が手柄の証明にも「みんな」の言葉にも逃げない
// 姿勢そのものを軸にした。
// 対応：a243 の直後・press 回収 a1054 の直前に同じ個展会場の続きとして
// 挿入した。悠太は「俺が開かせた、と言いたいです。でも、それは個展を
// 手柄の証明にしたいだけかもしれません」と証明にしたい気持ちを口に
// するが、さくらは「私の場所を、手柄にしないで」と小さく衝突する。
// 悠太は「みんなの、と言えば楽です。隠れて済みます」と逃げの正体を
// 認め、さくらは「追ってくれたのも、提案してくれたのも本当なの。でも、
// 手柄にされたら今夜言えなくなるの」と本音を口にする。悠太は「追う
// なら、嘘を見逃さず追います。提案するなら、場所を奪わず隣で支えます」
// と向き合い方を選び直し、さくらは「追うか、提案するか。どちらも、
// 私の場所だね」と受けて、地の文「中止の理由を追うことも、小さな展示を
// 提案することも、この個展を俺の手柄の証明にせず、「みんなのおかげ」に
// 隠れもせず、彼女が自分の言葉で「今夜、本当のことを言えるの」と言える
// よう、彼女の場所を受け取るための手だった。さくらはメインの壁の写真を
// 見た」で press 回収 a1054 へ接続した。二つの回収型が手柄の証明に
// したい気持ちと「みんなのおかげ」に隠れる逃げを引っ込めた後の彼女
// 自身の言葉として読めるようになり、合流後の「……ねえ悠太。夜、時間
// ある？」も手柄への見返りではなく彼女が自分の場所から切り出す言葉
// として地続きになった。edit スクリプトのフラグ付き状態探索で挿入点
// a243 への全到達状態が GOOD 判定通過後（a208 通過・a277 未通過）のみ
// であり、press が 0／1 の両型とも到達可能であることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1393', '', '「みんなのおかげ」と言えば、この個展は誰の手柄でもなくなる。だが中止の理由を追ったことも、小さな展示を提案したことも、俺の言葉だった。手柄にすれば彼女の場所を奪い、みんなの言葉に隠れれば、彼女が今夜言おうとする言葉の受け手になれない。', 'a1394'],
  ['a1394', '悠太', '俺が開かせた、と', 'a1395'],
  ['a1395', '悠太', '言いたいです', 'a1396'],
  ['a1396', '悠太', 'でも、それは', 'a1397'],
  ['a1397', '悠太', '個展を手柄の', 'a1398'],
  ['a1398', '悠太', '証明にしたい', 'a1399'],
  ['a1399', '悠太', 'だけかも', 'a1400'],
  ['a1400', '悠太', 'しれません', 'a1401'],
  ['a1401', 'さくら', '私の場所を、', 'a1402', { face: 'serious', char: true }],
  ['a1402', 'さくら', '手柄にしないで', 'a1403', { face: 'serious', char: true }],
  ['a1403', '悠太', 'みんなの、と', 'a1404'],
  ['a1404', '悠太', '言えば楽です', 'a1405'],
  ['a1405', '悠太', '隠れて済みます', 'a1406'],
  ['a1406', 'さくら', '追ってくれたのも、', 'a1407', { face: 'shy', char: true }],
  ['a1407', 'さくら', '提案してくれた', 'a1408', { face: 'shy', char: true }],
  ['a1408', 'さくら', 'のも本当なの', 'a1409', { face: 'shy', char: true }],
  ['a1409', 'さくら', 'でも、手柄に', 'a1410', { face: 'shy', char: true }],
  ['a1410', 'さくら', 'されたら', 'a1411', { face: 'shy', char: true }],
  ['a1411', 'さくら', '今夜言えなくなるの', 'a1412', { face: 'shy', char: true }],
  ['a1412', '悠太', '追うなら、嘘を', 'a1413'],
  ['a1413', '悠太', '見逃さず追います', 'a1414'],
  ['a1414', '悠太', '提案するなら、', 'a1415'],
  ['a1415', '悠太', '場所を奪わず', 'a1416'],
  ['a1416', '悠太', '隣で支えます', 'a1417'],
  ['a1417', 'さくら', '追うか、提案するか', 'a1418', { face: 'smile', char: true }],
  ['a1418', 'さくら', 'どちらも、', 'a1419', { face: 'smile', char: true }],
  ['a1419', 'さくら', '私の場所だね', 'a1420', { face: 'smile', char: true }],
  ['a1420', '', '中止の理由を追うことも、小さな展示を提案することも、この個展を俺の手柄の証明にせず、「みんなのおかげ」に隠れもせず、彼女が自分の言葉で「今夜、本当のことを言えるの」と言えるよう、彼女の場所を受け取るための手だった。さくらはメインの壁の写真を見た。', 'a1054'],
];

// 判定ゲート：trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// press 回収ゲート：a1054 press 1以上で a1055、他は a1062、二型とも a521 へ合流
const pg = g.scenes.find(x => x.id === 'a1054');
if (!pg || JSON.stringify(pg.branch) !== JSON.stringify({ flag: 'press', min: 1, then: 'a1055', else: 'a1062' })) {
  throw new Error(`a1054 branch mismatch: ${JSON.stringify(pg && pg.branch)}`);
}
for (const tail of ['a1061', 'a1068']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a521') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：a243（さくら「みんなのおかげ。」→a1054）、a1054 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'a243');
if (!anchor || anchor.jump !== 'a1054' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== 'さくら' || anchor.text !== 'みんなのおかげ。') {
  throw new Error(`a243 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('a1054').join(',') !== 'a243') {
  throw new Error(`a1054 predecessors mismatch: ${JSON.stringify(predsOf('a1054'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['a242', '大盛況っしょ！'], ['a468', 'さくら、すごいよ'],
  ['a243', 'みんなのおかげ。'],
  ['a1055', 'あの時、中止の理由'], ['a1058', '見逃さなかった。'],
  ['a1059', '個展は、開けたよ。'], ['a1061', '言えるの。'],
  ['a1062', 'あの時、小さな展示'], ['a1066', '居場所を、くれた。'],
  ['a1068', '言えるの。'],
  ['a521', '……ねえ悠太。'],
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
for (const ph of ['誰の手柄でもなくなる', '俺の言葉だった', '手柄にすれば彼女の場所を奪い', '受け手になれない', '俺が開かせた、と', '個展を手柄の', '私の場所を、', '手柄にしないで', 'みんなの、と', '隠れて済みます', '追ってくれたのも、', 'のも本当なの', 'でも、手柄に', '今夜言えなくなるの', '追うなら、嘘を', '見逃さず追います', '提案するなら、', '場所を奪わず', '隣で支えます', '追うか、提案するか', '私の場所だね', '彼女の場所を受け取るための手だった', 'メインの壁の写真を見た']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a243 への
// 全到達状態が GOOD 判定通過後（a208 通過・a277 未通過）のみであり、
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
  if (id === 'a243') {
    hits++;
    pressSeen.add(f.press || 0);
    if (!isGood || isNormal) throw new Error(`a243 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a243');
if (!pressSeen.has(0) || !pressSeen.has(1)) throw new Error(`press variants unreachable at a243: ${[...pressSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a243').jump = 'a1393';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a243 -> a1393..a1420 -> a1054 (${SCENE.length} new nodes, anchor hits ${hits}, press ${[...pressSeen].sort().join('/')})`);
