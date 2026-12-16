// W2 質的改善：優奈編 NORMAL handed回収直前（d870→handed回収 d1628 の直前）に、
// 最初の日の本の受け渡しを彼女の言葉の見返りにしたい気持ちと「製本中」の
// 言葉で今日を閉じる逃げへのすれ違いと、渡す／聞くの選び直し d2026-d2055 を挿入する
// 診断（2026-12-17 04:46 ラン、現行テキスト照合）：前ラン候補
// 「優奈編 NORMAL d1615（together）／d1628（handed）、桜編 GOOD
// a1024（film最終）」に対応し、各候補の回収直前場面を照合した。優奈編
// d1615 は直前に「隣にいただけですよ」への「大きなことです」（d1253）と
// いう小さな訂正があり、桜編 a1024 はフィルムの扱い自体に a1277-a1305 と
// a1364-a1392 の選び直しが既にある。次に薄かったのは優奈編 NORMAL の
// handed 回収 d1628 だった。判定ゲート d235（courage 3未満）で NORMAL に
// 入り、組合せ回収 d1598 の選び直し d1963-d1991（祖母の続きにしない軸）と
// invite 回収 d1660 を経て、優奈が「わたしは、直すことしかできません。
// 届けるのは、祖母の言葉だけ」（d276-d1113）と漏らし、悠太の「立派な
// 配達でした」（d1197）への訂正「あれは、祖母の言葉です。わたしの言葉
// じゃ、ない」（d278-d1212）と ledger 回収 d1641 を経て、優奈の「わたしの
// 言葉は、まだ製本中なんです」（d392/d870）の直後に handed 回収 d1628 へ
// 直行していた。回収は型により「最初の日、理由も聞かずに本を渡してくれた
// のに。私の言葉は、まだ渡せないの。」（d1629-d1634、handed=1）／「最初の
// 日、理由を聞いてくれたのに。あの真っ直ぐさに、私の言葉は、まだ渡せない
// の。」（d1635-d1640、handed=0）であり、合流直後に作戦回収 d1745 と、
// 頁を開いたままにする選び直し d1782-d1808 が続く。だが現在場面で悠太は
// 賞賛を訂正されたまま一言も発しておらず、理由も聞かずに本を渡すことも
// 理由を聞くことも彼女の言葉を見返りにせず「製本中」の言葉で今日を閉じも
// せず彼女が自分の言葉で「まだ渡せないの」と言えるよう渡せる日まで受け
// 取るための手だったと選び直した場面を経ていないため、「渡してくれた
// のに」「聞いてくれたのに」という彼女自身の言葉の帰属が薄かった。判定
// 直後の選び直し（d1963-d1991、彼女の言葉を祖母の続きにしない軸）と作戦
// 回収後の選び直し（d1782-d1808、頁を閉じずに開いたまま待つ軸）とは別に、
// ここでは最初の日の受け渡しを受け取る側が見返りの請求にも「製本中」の
// 比喩での締めにも逃げない姿勢そのものを軸にした。
// 対応：d870 の直後・handed 回収 d1628 の直前に同じ書庫の修理台の続きと
// して挿入した。悠太は「渡してくれたら、と思います。でも、それは最初の
// 日の本を見返りにしたいだけかもしれません」と見返りにしたい気持ちを口に
// するが、優奈は「私の言葉を、見返りにしないで」と小さく衝突する。悠太は
// 「製本中、と言えば楽です。今日は閉じて済みますから」と逃げの正体を認め、
// 優奈は「渡したのも、聞いたのもあの日なの。でも見返りにされたら渡せなく
// なるの」と本音を口にする。悠太は「渡すなら、見返りを求めず渡します。
// 聞くなら、言葉を引き出さず受け取ります」と向き合い方を選び直し、優奈は
// 「渡すか、聞くか。どちらも、最初の日だね」と受けて、地の文「理由も聞かず
// に本を渡すことも、理由を聞くことも、彼女の言葉を見返りにせず、「製本中」
// の言葉で今日を閉じもせず、彼女が自分の言葉で「まだ渡せないの」と言える
// よう、渡せる日まで受け取るための手だった。優奈さんは修理台の本に手を
// 置いた」で handed 回収 d1628 へ接続した。言葉はまだ渡せていないため
// NORMAL の成立は変わらず、二つの回収型が見返りにしたい気持ちと「製本中」
// で閉じる逃げを引っ込めた後の彼女自身の言葉として読めるようになり、合流
// 後の作戦回収と d1782 の「閉じないで、私の頁を」も見返りへの謝罪ではなく
// 渡せる日まで受け取る者同士の言葉として地続きになった。edit スクリプトの
// フラグ付き状態探索で挿入点 d870 への全到達状態が NORMAL 判定通過後
// （d271 通過・d236 未通過）のみであり、handed が 0／1 の両型とも到達可能
// であることを検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2026', '', '「まだ製本中」——その言葉で今日を閉じれば楽だった。だが最初の日に本を渡したことも、理由を聞いたことも、彼女の言葉を見返りに変える理由にはならない。製本中の言葉を急いで綴じさせれば、彼女が自分の手で渡す日を奪う。', 'd2027'],
  ['d2027', '悠太', '渡してくれたら、', 'd2028'],
  ['d2028', '悠太', 'と思います', 'd2029'],
  ['d2029', '悠太', 'でも、それは', 'd2030'],
  ['d2030', '悠太', '最初の日の本を', 'd2031'],
  ['d2031', '悠太', '見返りにしたい', 'd2032'],
  ['d2032', '悠太', 'だけかも', 'd2033'],
  ['d2033', '悠太', 'しれません', 'd2034'],
  ['d2034', '優奈', '私の言葉を、', 'd2035', { face: 'serious', char: true }],
  ['d2035', '優奈', '見返りにしないで', 'd2036', { face: 'serious', char: true }],
  ['d2036', '悠太', '製本中、と', 'd2037'],
  ['d2037', '悠太', '言えば楽です', 'd2038'],
  ['d2038', '悠太', '今日は閉じて', 'd2039'],
  ['d2039', '悠太', '済みますから', 'd2040'],
  ['d2040', '優奈', '渡したのも、', 'd2041', { face: 'sad', char: true }],
  ['d2041', '優奈', '聞いたのも', 'd2042', { face: 'sad', char: true }],
  ['d2042', '優奈', 'あの日なの', 'd2043', { face: 'sad', char: true }],
  ['d2043', '優奈', 'でも見返りに', 'd2044', { face: 'sad', char: true }],
  ['d2044', '優奈', 'されたら', 'd2045', { face: 'sad', char: true }],
  ['d2045', '優奈', '渡せなくなるの', 'd2046', { face: 'sad', char: true }],
  ['d2046', '悠太', '渡すなら、', 'd2047'],
  ['d2047', '悠太', '見返りを求めず', 'd2048'],
  ['d2048', '悠太', '渡します', 'd2049'],
  ['d2049', '悠太', '聞くなら、', 'd2050'],
  ['d2050', '悠太', '言葉を引き出さず', 'd2051'],
  ['d2051', '悠太', '受け取ります', 'd2052'],
  ['d2052', '優奈', '渡すか、聞くか', 'd2053', { face: 'smile', char: true }],
  ['d2053', '優奈', 'どちらも、', 'd2054', { face: 'smile', char: true }],
  ['d2054', '優奈', '最初の日だね', 'd2055', { face: 'smile', char: true }],
  ['d2055', '', '理由も聞かずに本を渡すことも、理由を聞くことも、彼女の言葉を見返りにせず、「製本中」の言葉で今日を閉じもせず、彼女が自分の言葉で「まだ渡せないの」と言えるよう、渡せる日まで受け取るための手だった。優奈さんは修理台の本に手を置いた。', 'd1628'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// handed 回収ゲート：d1628 handed 1以上で d1629、他は d1635、二型とも d1745 へ合流
const hg = g.scenes.find(x => x.id === 'd1628');
if (!hg || JSON.stringify(hg.branch) !== JSON.stringify({ flag: 'handed', min: 1, then: 'd1629', else: 'd1635' })) {
  throw new Error(`d1628 branch mismatch: ${JSON.stringify(hg && hg.branch)}`);
}
for (const tail of ['d1634', 'd1640']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd1745') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d870（優奈「まだ製本中なんです」→d1628）、d1628 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd870');
if (!anchor || anchor.jump !== 'd1628' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '優奈' || anchor.text !== 'まだ製本中なんです') {
  throw new Error(`d870 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('d1628').join(',') !== 'd870') {
  throw new Error(`d1628 predecessors mismatch: ${JSON.stringify(predsOf('d1628'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['d1197', '立派な配達でした'], ['d1212', 'じゃ、ない。'],
  ['d392', 'わたしの言葉は、'], ['d870', 'まだ製本中なんです'],
  ['d1630', '理由も聞かずに'], ['d1634', 'まだ渡せないの。'],
  ['d1636', '理由を聞いて'], ['d1640', 'まだ渡せないの。'],
  ['d1745', 'あの日、'], ['d1788', '私の頁を'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：handed の設定箇所は d29 のみで肯定=1／否定=0
const d29 = g.scenes.find(x => x.id === 'd29');
if (!d29 || !d29.choice || d29.choice[0].set.handed !== 1 || d29.choice[1].set.handed !== 0) {
  throw new Error(`d29 set mismatch: ${JSON.stringify(d29 && d29.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'handed' in c.set && n.id !== 'd29') throw new Error(`unexpected handed setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['見返りに変える理由にはならない', '急いで綴じさせれば', '渡してくれたら、', '最初の日の本を', '見返りにしたい', '見返りにしないで', '製本中、と', '今日は閉じて', '渡したのも、', 'あの日なの', 'でも見返りに', '渡せなくなるの', '見返りを求めず', '言葉を引き出さず', '渡すか、聞くか', '最初の日だね', '渡せる日まで受け取るための手だった', '修理台の本に手を置いた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d870 への
// 全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、
// handed が 0／1 の両型とも到達可能であること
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
const handedSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd870') {
    hits++;
    handedSeen.add(f.handed || 0);
    if (!isNormal || isGood) throw new Error(`d870 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d870');
if (!handedSeen.has(0) || !handedSeen.has(1)) throw new Error(`handed variants unreachable at d870: ${[...handedSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd870').jump = 'd2026';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d870 -> d2026..d2055 -> d1628 (${SCENE.length} new nodes, anchor hits ${hits}, handed ${[...handedSeen].sort().join('/')})`);
