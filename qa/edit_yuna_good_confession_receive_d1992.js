// W2 質的改善：優奈編 GOOD後段（d878「やっと、言えました」→ledger回収
// d1702 の直前）に、告白を半世紀の物語の結末にしたい気持ちと
// 彼女の勇気の後ろに隠れる黙りへのすれ違いと、
// 答える／聞くの選び直し d1992-d2025 を挿入する
// 診断（2026-12-16 16:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053 は対応済み。次に薄かったのは優奈編 GOOD の
// 告白直後回収 d1702 だった。閉館後の書庫 d236 で優奈さんが
// 「わたしの言葉で。祖母の言葉じゃなく、わたしの言葉で」
// （d710・d877）と宣言し、悠太の内心 d241「（来た。逃げるな、俺も
// 絶対に逃げるな。この瞬間を、半世紀待った人たちがいる）」を経て
// 「わたしと、付き合ってください。……言えました。やっと、
// 言えました」（d242-d878）と告白した直後に ledger 回収 d1702 へ
// 直行していた。回収は型により「あの時、台帳を調べたいって
// 言ってくれた。記録が、祖母の気持ちを教えてくれたの。私の気持ちは、
// 今、言葉にできたの。」（d1703-d1711、ledger=1）／「あの時、
// 園田さんに聞きたいって言ってくれた。人の声が、祖母の気持ちを
// 届けてくれたの。私の声は、今、届いたの。」（d1712-d1719、
// ledger=0）であり、合流直後に悠太の返答 d243「……はい。喜んで。」
// が始まる。だが告白の現在場面で悠太は内心で「半世紀待った人たち」
// を思うだけで、喜んでと言うことも黙って見つめることも彼女の言葉を
// 半世紀の物語の結末にせず修理の礼にせず彼女が自分の言葉で告白の
// 理由を言えるよう正面で受けるための手だったと選び直した場面を
// 経ていないため、「私の気持ちは、今、言葉にできたの」「私の声は、
// 今、届いたの」という彼女自身の言葉の帰属と、直後の返答「喜んで」
// の根拠が薄かった（「半世紀の話に」「修理の礼に」「勇気の後ろに」
// 「私の告白を」「答えるなら」「私の、言葉です」「ここで聞きます」
// 「告白の理由を」「結末にせず」「正面で受けるため」は現行テキストに
// 0 件）。すぐ答えれば祖母の物語を見届けた結末として彼女の告白を
// 消費してしまうことと紙一重であることも、黙って見つめれば彼女の
// 勇気と修理を手伝った礼の後ろに隠れて済む楽さと表裏であることも
// 描かれていなかった。NORMAL 後段の選び直し（d1963-d1991、言葉を
// 祖母の続きにせず自分の歩幅で直し終える軸）とは別に、ここでは
// 告白を受け取る側が物語の結末にも修理の礼にも逃げない姿勢そのもの
// を軸にした。対応：d878 の直後・ledger 回収 d1702 の直前に同じ
// 書庫の続きとして挿入した。悠太は「喜んで、と言いたいです。でも、
// 半世紀の話にしたいだけかもしれません」と結末にしたい気持ちを
// 口にするが、優奈さんは「私の告白を、半世紀の話にしないで」と
// 小さく衝突する。悠太は「黙るのは楽です。勇気の後ろに隠れて
// 済みます」と逃げの正体を認め、優奈さんは「言葉は、私の、言葉
// です。でも、物語にされたら、結末になってしまうの」と本音を
// 口にする。悠太は「答えるなら、理由は俺の言葉で言います。告白は、
// そのまま、受けます。黙るなら、修理の礼にせずここで聞きます」と
// 向き合い方を選び直し、優奈さんは「答えるか、聞くか。どちらも、
// 私の告白だね」と受けて、地の文「喜んでと言うことも、黙って
// 見つめることも、彼女の言葉を半世紀の物語の結末にせず修理の礼に
// せず、彼女が自分の言葉で告白の理由を言えるよう正面で受けるための
// 手だった。優奈さんは小さく息をついた」で ledger 回収 d1702 へ
// 接続した。二つの回収型が半世紀の話にしたい気持ちと勇気の後ろに
// 隠れる黙りを引っ込めた後の告白の理由の説明として読めるようになり、
// 合流後の返答 d243「……はい。喜んで。」も物語の結末ではなく彼女
// 自身の言葉を受ける返答として地続きになった。edit スクリプトの
// フラグ付き状態探索で挿入点 d878 への全到達状態が GOOD 判定通過後
// （d236 通過・d271 未通過）のみであり、ledger が 0／1 の両型とも
// 到達可能であることを検証済み。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1992', '', '「やっと、言えました。」書庫の静けさの中で、その言葉が残った。すぐ喜んでと言えば、半世紀の物語の結末にしてしまう。黙って見つめれば、彼女の勇気の後ろに隠れて済む。どちらも、そのままでは彼女の言葉を彼女のまま受けることにはならなかった。', 'd1993'],
  ['d1993', '悠太', '喜んで、と', 'd1994'],
  ['d1994', '悠太', '言いたいです', 'd1995'],
  ['d1995', '悠太', 'でも、半世紀の', 'd1996'],
  ['d1996', '悠太', '話にしたいだけ', 'd1997'],
  ['d1997', '悠太', 'かもしれません', 'd1998'],
  ['d1998', '優奈', '私の告白を、', 'd1999', { face: 'serious', char: true }],
  ['d1999', '優奈', '半世紀の話に', 'd2000', { face: 'serious', char: true }],
  ['d2000', '優奈', 'しないで', 'd2001', { face: 'serious', char: true }],
  ['d2001', '悠太', '黙るのは楽です', 'd2002'],
  ['d2002', '悠太', '勇気の後ろに', 'd2003'],
  ['d2003', '悠太', '隠れて済みます', 'd2004'],
  ['d2004', '優奈', '言葉は、', 'd2005', { face: 'shy', char: true }],
  ['d2005', '優奈', '私の、言葉です', 'd2006', { face: 'shy', char: true }],
  ['d2006', '優奈', 'でも、物語に', 'd2007', { face: 'shy', char: true }],
  ['d2007', '優奈', 'されたら、', 'd2008', { face: 'shy', char: true }],
  ['d2008', '優奈', '結末に', 'd2009', { face: 'shy', char: true }],
  ['d2009', '優奈', 'なってしまうの', 'd2010', { face: 'shy', char: true }],
  ['d2010', '悠太', '答えるなら、', 'd2011'],
  ['d2011', '悠太', '理由は俺の', 'd2012'],
  ['d2012', '悠太', '言葉で言います', 'd2013'],
  ['d2013', '悠太', '告白は、', 'd2014'],
  ['d2014', '悠太', 'そのまま、', 'd2015'],
  ['d2015', '悠太', '受けます', 'd2016'],
  ['d2016', '悠太', '黙るなら、', 'd2017'],
  ['d2017', '悠太', '修理の礼にせず', 'd2018'],
  ['d2018', '悠太', 'ここで聞きます', 'd2019'],
  ['d2019', '優奈', '答えるか、', 'd2020', { face: 'smile', char: true }],
  ['d2020', '優奈', '聞くか', 'd2021', { face: 'smile', char: true }],
  ['d2021', '優奈', 'どちらも、', 'd2022', { face: 'smile', char: true }],
  ['d2022', '優奈', '私の告白だね', 'd2023', { face: 'smile', char: true }],
  ['d2023', '悠太', 'はい。ここで', 'd2024'],
  ['d2024', '悠太', '聞きます', 'd2025'],
  ['d2025', '', '喜んでと言うことも、黙って見つめることも、彼女の言葉を半世紀の物語の結末にせず修理の礼にせず、彼女が自分の言葉で告白の理由を言えるよう正面で受けるための手だった。優奈さんは小さく息をついた。', 'd1702'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// ledger 回収：d1702 ledger 1以上で d1703、他は d1712、二型とも d243 へ合流
const combo = g.scenes.find(x => x.id === 'd1702');
if (!combo || JSON.stringify(combo.branch) !== JSON.stringify({ flag: 'ledger', min: 1, then: 'd1703', else: 'd1712' })) {
  throw new Error(`d1702 branch mismatch: ${JSON.stringify(combo && combo.branch)}`);
}
for (const tail of ['d1711', 'd1719']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd243') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d878（優奈「やっと、言えました」、jump d1702）、d1702 の前任は
// d878 のみ、d878 の前任は d460 のみ
const anchor = g.scenes.find(x => x.id === 'd878');
if (!anchor || anchor.jump !== 'd1702' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '優奈' || anchor.text !== 'やっと、言えました') {
  throw new Error(`d878 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('d1702').join(',') !== 'd878') {
  throw new Error(`d1702 predecessors mismatch: ${JSON.stringify(predsOf('d1702'))}`);
}
if (predsOf('d878').join(',') !== 'd460') {
  throw new Error(`d878 predecessors mismatch: ${JSON.stringify(predsOf('d878'))}`);
}
// 前提：告白場面 d236-d878、回収二型、合流後 d243 の文面
const checks = [
  ['d236', '閉館後。'], ['d237', '祖母の物語を見届けた'],
  ['d710', 'わたしの言葉で。'], ['d441', '祖母の言葉'],
  ['d877', 'わたしの言葉で'],
  ['d241', '（来た。逃げるな、'], ['d1154', 'たちがいる）'],
  ['d991', '付き合って'], ['d460', '……言えました。'],
  ['d1705', '言ってくれた。'], ['d1711', 'できたの。'],
  ['d1714', '言ってくれた。'], ['d1719', '届いたの。'],
  ['d243', '……はい。喜んで。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：ledger の設定箇所は d122 のみ（1／0 の代入仕様）
const c122 = g.scenes.find(x => x.id === 'd122');
if (!c122 || !c122.choice || c122.choice[0].set.ledger !== 1 || c122.choice[1].set.ledger !== 0) {
  throw new Error(`d122 set mismatch: ${JSON.stringify(c122 && c122.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ledger' in c.set && n.id !== 'd122') {
      throw new Error(`unexpected ledger setter: ${n.id}`);
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['半世紀の話に', '修理の礼に', '勇気の後ろに', '私の告白を', '答えるなら', '私の、言葉です', 'ここで聞きます', '告白の理由を', '結末にせず', '正面で受けるため', '彼女のまま受ける', '半世紀の物語の結末', '私の告白だね', '理由は俺の']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d878 への
// 全到達状態が GOOD 判定通過後（d236 通過・d271 未通過）のみであり、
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
const ledgerAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd878') {
    hits++;
    if (!isGood || isNormal) throw new Error(`d878 reached outside GOOD: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
    if ((f.courage || 0) < 3) throw new Error(`d878 reached with courage<3: ${JSON.stringify(f)}`);
    ledgerAtAnchor.add(f.ledger || 0);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d878');
const lvals = [...ledgerAtAnchor].sort((a, b) => a - b);
if (lvals.join(',') !== '0,1') throw new Error(`ledger at anchor mismatch: ${JSON.stringify(lvals)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd878').jump = 'd1992';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d878 -> d1992..d2025 -> d1702 (${SCENE.length} new nodes, anchor hits ${hits}, ledger ${lvals.join('/')})`);
