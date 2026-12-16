// W2 質的改善：美咲編 GOOD seek回収直前（b1528→seek回収 b1739 の直前）に、
// 「二人で待とう」を彼女の五年が今につながった正解の証明にしたい気持ちと、
// 未来の言葉で綺麗に閉じる逃げへのすれ違いと、探す／待つの選び直し
// b2085-b2111 を挿入する
// 診断（2026-12-17 00:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加すること。残候補例：美咲編 GOOD b1739（seek）、凛編 GOOD
// c1409／c1422、凛編 NORMAL c1354、優奈編 NORMAL d1615／d1628、
// 桜編 GOOD a1024／a1054」に対応し、美咲編 GOOD の seek 回収 b1739
// を照合した。判定ゲート b213-b217（s1/s2/s3 のうち2つ以上）で GOOD
// に入り、数週間後の美咲の部屋で店の計画書をめぐる先走りの衝突
// （b1484-b1505、「私、聞いてない」「少し、寂しい」「選ぶって決めたの。
// 私の店なのに」）を経て計画書の余白に『朝ごはんの店』と書いた後、
// 「真夜中のコンビニから朝の店へ、か」（b1519-b1521）、「帰り道の先に
// 朝ごはんがある」（b1522-b1523）、「今度は私が誰かを待つ番だね」
// （b1524-b1525）、悠太の「二人で、ですよ」（b1526）、美咲の「そうだね、
// 二人で待って、迎えよう」（b1527-b1528）の直後に seek 回収 b1739 へ
// 直行していた。回収は型により「あの時、連絡先を聞こうとしたの。
// 探そうとしたけど、待つしかなかった。その時間が、今につながった。」
// （b1740-b1745、seek=1）／「あの時、雨を待つって決めた。店長を信じて、
// 五年を信じて。待つ強さが、今につながった。」（b1746-b1751、seek=0）
// であり、合流直後に悠太の「帰る場所を、一緒に作りましょう」
// （b1529-b1530）と「真夜中の先にある朝を、二人の字で書き始めた」
// （b1531）が続く。だが現在場面で悠太は「二人で」と相づちを打つだけで、
// 探すことも待つことも彼女の五年を今につながる正解の証明にせず未来の
// 言葉で綺麗に閉じる言い訳にもせず彼女が自分の言葉で「今につながった」
// と言えるよう二人で迎えるための手だったと選び直した場面を経ていない
// ため、「その時間が、今につながった」「待つ強さが、今につながった」と
// いう彼女自身の言葉の帰属と、合流後の「帰る場所を、一緒に作りましょう」
// の根拠が薄かった。計画書をめぐる先走りの衝突（b1484-b1505、彼女の
// 選ぶ店を一人で決めてしまう軸）と ask 回収直前の選び直し
// （b2058-b2084、選ぶ言葉を安心の証明にしたい気持ちと重いと言って避ける
// 逃げの軸）とは別に、ここでは五年を受け取る側が正解の証明にも未来の
// 言葉での締めにも逃げない姿勢そのものを軸にした。
// 対応：b1528 の直後・seek 回収 b1739 の直前に同じ部屋の続きとして
// 挿入した。悠太は「正解にしたいです。でも、五年を今の証明にしたいだけ
// かもしれません」と証明にしたい気持ちを口にするが、美咲は「私の五年を、
// 正解にしないでね」と小さく衝突する。悠太は「二人で、と言えば楽です。
// 未来で済みますから」と逃げの正体を認め、美咲は「探したのも、待った
// のも私の時間なの。正解にされたらあの夜の私が置いていかれるの」と
// 本音を口にする。悠太は「探すなら、正解にせず探します。待つなら、
// 二人で迎えられるよう待てます」と向き合い方を選び直し、美咲は「探すか、
// 待つか。どちらも、五年の時間だね」と受けて、地の文「探そうとすることも、
// 雨を待つことも、彼女の五年を今につながる正解にせず、未来の言葉で
// 綺麗に閉じる言い訳にもせず、彼女が自分の言葉で「今につながった」と
// 言えるよう二人で迎えるための手だった。美咲は計画書の余白を見た」で
// seek 回収 b1739 へ接続した。二つの回収型が正解の証明にしたい気持ちと
// 未来の言葉で閉じる逃げを引っ込めた後の彼女自身の言葉として読める
// ようになり、合流後の「帰る場所を、一緒に作りましょう」も五年の正解の
// 結論ではなく何もできなかった夜の彼女も含めて二人で迎える約束として
// 地続きになった。edit スクリプトのフラグ付き状態探索で挿入点 b1528
// への全到達状態が GOOD 判定通過後（b218 通過・b245 未通過）のみであり、
// seek が 0／1 の両型とも到達可能であることを検証済み。判定条件・
// 既存セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2085', '', '「二人で待とう」と言えば、五年は今につながる正解になる。だが探した時間も待った時間も正解の証拠に変えれば、何もできなかった夜の彼女を置いていくことになる。未来の言葉で綺麗に閉じるだけでは、彼女の時間を迎えることにはならなかった。', 'b2086'],
  ['b2086', '悠太', '正解にしたいです', 'b2087'],
  ['b2087', '悠太', 'でも、五年を', 'b2088'],
  ['b2088', '悠太', '今の証明にしたい', 'b2089'],
  ['b2089', '悠太', 'だけかもしれません', 'b2090'],
  ['b2090', '美咲', '私の五年を、', 'b2091', { face: 'serious', char: true }],
  ['b2091', '美咲', '正解にしないでね', 'b2092', { face: 'serious', char: true }],
  ['b2092', '悠太', '二人で、と言えば', 'b2093'],
  ['b2093', '悠太', '楽です。未来で', 'b2094'],
  ['b2094', '悠太', '済みますから', 'b2095'],
  ['b2095', '美咲', '探したのも、', 'b2096', { face: 'sad', char: true }],
  ['b2096', '美咲', '待ったのも', 'b2097', { face: 'sad', char: true }],
  ['b2097', '美咲', '私の時間なの', 'b2098', { face: 'sad', char: true }],
  ['b2098', '美咲', '正解にされたら', 'b2099', { face: 'sad', char: true }],
  ['b2099', '美咲', 'あの夜の私が', 'b2100', { face: 'sad', char: true }],
  ['b2100', '美咲', '置いていかれるの', 'b2101', { face: 'sad', char: true }],
  ['b2101', '悠太', '探すなら、正解に', 'b2102'],
  ['b2102', '悠太', 'せず探します', 'b2103'],
  ['b2103', '悠太', '待つなら、二人で', 'b2104'],
  ['b2104', '悠太', '迎えられるよう', 'b2105'],
  ['b2105', '悠太', '待てます', 'b2106'],
  ['b2106', '美咲', '探すか、待つか', 'b2107', { face: 'shy', char: true }],
  ['b2107', '美咲', 'どちらも、', 'b2108', { face: 'shy', char: true }],
  ['b2108', '美咲', '五年の時間だね', 'b2109', { face: 'shy', char: true }],
  ['b2109', '悠太', 'はい。正解にせず', 'b2110'],
  ['b2110', '悠太', '迎えます', 'b2111'],
  ['b2111', '', '探そうとすることも、雨を待つことも、彼女の五年を今につながる正解にせず、未来の言葉で綺麗に閉じる言い訳にもせず、彼女が自分の言葉で「今につながった」と言えるよう二人で迎えるための手だった。美咲は計画書の余白を見た。', 'b1739'],
];

// 判定ゲート：s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245
const gateChecks = [
  ['b213', { flag: 's1', min: 1, then: 'b214', else: 'b216' }],
  ['b214', { flag: 's2', min: 1, then: 'b218', else: 'b215' }],
  ['b215', { flag: 's3', min: 1, then: 'b218', else: 'b245' }],
  ['b216', { flag: 's2', min: 1, then: 'b217', else: 'b245' }],
  ['b217', { flag: 's3', min: 1, then: 'b218', else: 'b245' }],
];
for (const [id, br] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// seek 回収ゲート：b1739 seek 1以上で b1740、他は b1746、二型とも b1529 へ合流
const sg = g.scenes.find(x => x.id === 'b1739');
if (!sg || JSON.stringify(sg.branch) !== JSON.stringify({ flag: 'seek', min: 1, then: 'b1740', else: 'b1746' })) {
  throw new Error(`b1739 branch mismatch: ${JSON.stringify(sg && sg.branch)}`);
}
for (const tail of ['b1745', 'b1751']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'b1529') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：b1528（美咲「待って、迎えよう」→b1739）、b1739 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'b1528');
if (!anchor || anchor.jump !== 'b1739' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '美咲' || anchor.text !== '待って、迎えよう') {
  throw new Error(`b1528 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('b1739').join(',') !== 'b1528') {
  throw new Error(`b1739 predecessors mismatch: ${JSON.stringify(predsOf('b1739'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['b1488', '私、聞いてない。'], ['b1491', '少し、寂しい。'],
  ['b1493', '選ぶって決めたの。'], ['b1505', '朝ごはんの店'],
  ['b1519', '真夜中の'], ['b1521', '朝の店へ、か。'],
  ['b1523', '朝ごはんがある。'], ['b1525', '誰かを待つ番だね'],
  ['b1526', '二人で、ですよ。'], ['b1528', '待って、迎えよう'],
  ['b1740', 'あの時、連絡先を'], ['b1743', '待つしかなかった。'],
  ['b1745', '今につながった。'], ['b1746', 'あの時、雨を'],
  ['b1749', '五年を信じて。'], ['b1751', '今につながった。'],
  ['b1529', '帰る場所を、'], ['b1531', '二人の字で書き始めた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：seek の設定箇所は b155 のみで肯定=1／否定=0
const b155 = g.scenes.find(x => x.id === 'b155');
if (!b155 || !b155.choice || b155.choice[0].set.seek !== 1 || b155.choice[1].set.seek !== 0) {
  throw new Error(`b155 set mismatch: ${JSON.stringify(b155 && b155.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'seek' in c.set && n.id !== 'b155') throw new Error(`unexpected seek setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['今につながる正解になる', '正解の証拠に変えれば', '置いていくことになる', '綺麗に閉じるだけでは', '正解にしたいです', '今の証明にしたい', '正解にしないでね', '二人で、と言えば', '楽です。未来で', '済みますから', '探したのも、', '私の時間なの', '正解にされたら', 'あの夜の私が', '置いていかれるの', '探すなら、正解に', 'せず探します', '待つなら、二人で', '迎えられるよう', '探すか、待つか', '五年の時間だね', 'はい。正解にせず', '正解にせず、未来の言葉で', '計画書の余白を見た']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1528 への
// 全到達状態が GOOD 判定通過後（b218 通過・b245 未通過）のみであり、
// seek が 0／1 の両型とも到達可能であること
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
const seekSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1528') {
    hits++;
    seekSeen.add(f.seek || 0);
    if (!isGood || isNormal) throw new Error(`b1528 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: b1528');
if (!seekSeen.has(0) || !seekSeen.has(1)) throw new Error(`seek variants unreachable at b1528: ${[...seekSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1528').jump = 'b2085';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1528 -> b2085..b2111 -> b1739 (${SCENE.length} new nodes, anchor hits ${hits}, seek ${[...seekSeen].sort().join('/')})`);
