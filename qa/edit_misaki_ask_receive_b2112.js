// W2 質的改善：美咲編 ask回収直前（b380→ask回収 b1560 の直前）に、
// あの夜の聞き方を今夜言える証明にしたい気持ちと
// 「今夜、返しましょう」で今夜を閉じる逃げへのすれ違いと、
// 聞く／聞かないの選び直し b2112-b2142 を挿入する
// 診断（2026-12-17 13:46 ラン、現行テキスト照合）：前ラン候補
// 「凛編 c1396（record）、セレナ編 e1088（honest）、美咲編 b1560（ask）」
// に対応し、各候補の回収直前場面を照合した。凛編 c1396 は直前に
// 「俺のことは、どうなるの」への過去形の返答という小さな衝突があり、
// セレナ編 e1088 は直前に confess 回収直前の選び直し e1471-e1499
// （運命の証明にしない軸）が近接するため、次に薄かった美咲編の
// ask 回収 b1560 を対象にした。最後の雨の夜、美咲が「……来るかな。
// 本当に、来てくれるかな。最後の雨に。」（b205-b465）と不安を口にし、
// 悠太が「来ますよ。……俺が保証します」（b206-b1096）と保証し、
// 美咲の「ここまで一緒にいてくれて。台帳も、手紙も、全部」
// （b561-b208）に悠太が「礼は、傘を返せてから、ですよ。店長の
// 受け売りですけど。今夜、返しましょう」（b208-b380）と受け流した
// 直後に ask 回収 b1560 へ直行していた。回収は型により「あの雨の夜、
// 傘のこと聞いてくれたよね。あの時、話せなくてごめんね。でも、
// 聞いてくれたから、今言える。」（b1561-b1567、ask=1）／「あの雨の夜、
// 何も聞かずにいてくれたね。沈黙を、守ってくれたから。だから今、
// 自分の言葉で言える。」（b1568-b1574、ask=0）であり、合流直後に
// 午前2時の自動ドアのチャイムと相沢の来訪 b209 が続く。だが現在場面で
// 悠太は美咲の感謝を受け流したままで、傘のことを聞くことも何も聞かずに
// いることもあの夜の聞き方を今夜言える証明にせず「今夜、返しましょう」
// で今夜を閉じもせず彼女が自分の言葉で「今言える」「自分の言葉で
// 言える」と言えるよう相沢さんへの言葉も話せなかった謝罪も手柄に
// しないための手だったと選び直した場面を経ていないため、「今言える」
// 「自分の言葉で言える」という彼女自身の言葉の帰属が薄かった。
// 序盤の選び直し（b1855-b1883、知りたい気持ちを同情や好奇心にせず
// 沈黙を守る軸）と GOOD／NORMAL の ask 回収直前の選び直し
// （b2058／b2002）とは別に、ここでは最後の雨の夜に受け取る側が
// あの夜の聞き方を今夜言える証明の請求にも傘を返す締めにも逃げない
// 姿勢そのものを軸にした。
// 対応：b380 の直後・ask 回収 b1560 の直前に同じレジ前の続きとして
// 挿入した。悠太は「聞いたから言える、と思いたいです。でも、それは
// あの夜の聞き方を証明にしたいだけかもしれません」と証明にしたい
// 気持ちを口にするが、美咲は「私の言葉を、聞き方の証明にしないで」
// と小さく衝突する。悠太は「返しましょう、と言えば楽です。今夜は
// 閉じます」と逃げの正体を認め、美咲は「聞いたのも、聞かなかったのも
// あの夜なの。でも証明にされたら、相沢さんへの言葉が手柄になるの」
// と本音を口にする。悠太は「聞くなら、答えを求めず聞きます。
// 聞かないなら、沈黙を貸さず隣にいます」と向き合い方を選び直し、
// 美咲は「聞くか、聞かないか。どちらもあの夜だね」と受けて、地の文
// 「傘のことを聞くことも、何も聞かずにいることも、あの夜の聞き方を
// 今夜言える証明にせず、「今夜、返しましょう」で今夜を閉じもせず、
// 彼女が自分の言葉で「今言える」「自分の言葉で言える」と言えるよう、
// 相沢さんへの言葉も話せなかった謝罪も手柄にしないための手だった。
// 美咲さんは傘と手紙を抱え直し、入口の方をまっすぐ見た」で ask 回収
// b1560 へ接続した。相沢はまだ来ておらず判定ゲート b213 の前であるため
// GOOD／NORMAL の成立は変わらず、二つの回収型が証明にしたい気持ちと
// 傘を返して閉じる逃げを引っ込めた後の彼女自身の言葉として読めるように
// なり、合流後の午前2時のチャイムも保証が当たった確認ではなく
// 相沢さんへの言葉を手柄にしない者同士の前で鳴る音として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 b380 への全到達状態が
// 判定ゲート b213 通過前のみであり、ask が 0／1 の両型とも到達可能で
// あることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2112', '', '「今夜、返しましょう」——傘を返せば、今夜はきれいに閉じそうだった。だがあの雨の夜に傘のことを聞くことも、何も聞かずにいることも、今夜彼女が言えることの証明にはならない。聞き方を証明にすれば、相沢さんへの言葉は、あの夜の聞き方の正しさとして測られてしまう。', 'b2113'],
  ['b2113', '悠太', '聞いたから', 'b2114'],
  ['b2114', '悠太', '言える、と', 'b2115'],
  ['b2115', '悠太', '思いたいです', 'b2116'],
  ['b2116', '悠太', 'でも、それは', 'b2117'],
  ['b2117', '悠太', 'あの夜の聞き方を', 'b2118'],
  ['b2118', '悠太', '証明にしたい', 'b2119'],
  ['b2119', '悠太', 'だけかもしれません', 'b2120'],
  ['b2120', '美咲', '私の言葉を、', 'b2121', { face: 'serious', char: true }],
  ['b2121', '美咲', '聞き方の証明に', 'b2122', { face: 'serious', char: true }],
  ['b2122', '美咲', 'しないで', 'b2123', { face: 'serious', char: true }],
  ['b2123', '悠太', '返しましょう、と', 'b2124'],
  ['b2124', '悠太', '言えば楽です', 'b2125'],
  ['b2125', '悠太', '今夜は閉じます', 'b2126'],
  ['b2126', '美咲', '聞いたのも、', 'b2127', { face: 'sad', char: true }],
  ['b2127', '美咲', '聞かなかったのも', 'b2128', { face: 'sad', char: true }],
  ['b2128', '美咲', 'あの夜なの。でも', 'b2129', { face: 'sad', char: true }],
  ['b2129', '美咲', '証明にされたら、', 'b2130', { face: 'sad', char: true }],
  ['b2130', '美咲', '相沢さんへの', 'b2131', { face: 'sad', char: true }],
  ['b2131', '美咲', '言葉が手柄に', 'b2132', { face: 'sad', char: true }],
  ['b2132', '美咲', 'なるの', 'b2133', { face: 'sad', char: true }],
  ['b2133', '悠太', '聞くなら、', 'b2134'],
  ['b2134', '悠太', '答えを求めず', 'b2135'],
  ['b2135', '悠太', '聞きます', 'b2136'],
  ['b2136', '悠太', '聞かないなら、', 'b2137'],
  ['b2137', '悠太', '沈黙を貸さず', 'b2138'],
  ['b2138', '悠太', '隣にいます', 'b2139'],
  ['b2139', '美咲', '聞くか、聞かないか', 'b2140', { face: 'shy', char: true }],
  ['b2140', '美咲', 'どちらもあの夜だね', 'b2141', { face: 'shy', char: true }],
  ['b2141', '悠太', 'はい。受け取ります', 'b2142'],
  ['b2142', '', '傘のことを聞くことも、何も聞かずにいることも、あの夜の聞き方を今夜言える証明にせず、「今夜、返しましょう」で今夜を閉じもせず、彼女が自分の言葉で「今言える」「自分の言葉で言える」と言えるよう、相沢さんへの言葉も話せなかった謝罪も手柄にしないための手だった。美咲さんは傘と手紙を抱え直し、入口の方をまっすぐ見た。', 'b1560'],
];

// 判定ゲート：s1 1以上→b214、他は b216（挿入点はこのゲート通過前）
const gate = g.scenes.find(x => x.id === 'b213');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 's1', min: 1, then: 'b214', else: 'b216' })) {
  throw new Error(`b213 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// ask 回収ゲート：b1560 ask 1以上で b1561、他は b1568、二型とも b209 へ合流
const ag = g.scenes.find(x => x.id === 'b1560');
if (!ag || JSON.stringify(ag.branch) !== JSON.stringify({ flag: 'ask', min: 1, then: 'b1561', else: 'b1568' })) {
  throw new Error(`b1560 branch mismatch: ${JSON.stringify(ag && ag.branch)}`);
}
for (const tail of ['b1567', 'b1574']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'b209') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：b380（悠太「今夜、返しましょう」→b1560）、b1560 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'b380');
if (!anchor || anchor.jump !== 'b1560' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '今夜、返しましょう') {
  throw new Error(`b380 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('b1560').join(',') !== 'b380') {
  throw new Error(`b1560 predecessors mismatch: ${JSON.stringify(predsOf('b1560'))}`);
}
// 前提：前後の台詞、回収二型、合流後の地の文
const checks = [
  ['b205', '来るかな'], ['b1096', '俺が保証します'], ['b350', '台帳も、'],
  ['b208', '礼は、傘を'], ['b380', '今夜、返しましょう'],
  ['b1561', 'あの雨の夜、'], ['b1562', '傘のこと聞いて'], ['b1567', 'から、今言える。'],
  ['b1569', '何も聞かずに'], ['b1574', '言葉で言える。'],
  ['b209', '午前2時'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：ask の設定箇所は b67 のみで聞く=1／聞かない=0
const b67 = g.scenes.find(x => x.id === 'b67');
if (!b67 || !b67.choice || b67.choice[0].set.ask !== 1 || b67.choice[1].set.ask !== 0) {
  throw new Error(`b67 set mismatch: ${JSON.stringify(b67 && b67.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ask' in c.set && n.id !== 'b67') throw new Error(`unexpected ask setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['きれいに閉じそうだった', '証明にはならない', '正しさとして測られて', '聞いたから', '言える、と', '思いたいです', 'あの夜の聞き方を', '聞き方の証明に', '返しましょう、と', '言えば楽です', '今夜は閉じます', '聞いたのも、', '聞かなかったのも', 'あの夜なの。でも', '証明にされたら、', '相沢さんへの', '言葉が手柄に', '答えを求めず', '聞かないなら、', '沈黙を貸さず', '聞くか、聞かないか', 'どちらもあの夜だね', 'はい。受け取ります', '今夜言える証明にせず', '手柄にしないための手だった', '抱え直し']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b380 への
// 全到達状態が判定ゲート b213 通過前のみであり、
// ask が 0／1 の両型とも到達可能であること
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
const q = [[g.scenes[0].id, {}, false]];
let hits = 0;
const askSeen = new Set();
while (q.length) {
  const [id, f, gatePassed] = q.shift();
  const isGate = gatePassed || id === 'b213' || id === 'b218' || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGate;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b380') {
    hits++;
    askSeen.add(f.ask || 0);
    if (isGate) throw new Error(`b380 reached after gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGate]);
}
if (!hits) throw new Error('anchor unreachable: b380');
if (!askSeen.has(0) || !askSeen.has(1)) throw new Error(`ask variants unreachable at b380: ${[...askSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b380').jump = 'b2112';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b380 -> b2112..b2142 -> b1560 (${SCENE.length} new nodes, anchor hits ${hits}, ask ${[...askSeen].sort().join('/')})`);
