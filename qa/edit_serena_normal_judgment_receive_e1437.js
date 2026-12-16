// W2 質的改善：セレナ編 NORMAL後段（e457「……はずです。」→accept回収
// e1053 の直前）に、保留を自分のせいにして奪いたい気持ちと
// 「誰のせいでもない」の後ろに隠れる黙りへのすれ違いと、
// 言う／受けるの選び直し e1437-e1470 を挿入する
// 診断（2026-12-16 15:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656（08:46）・凛編 NORMAL c1334（10:46）・美咲編
// NORMAL b1636（11:46）・優奈編 NORMAL d1598（12:46）・桜編 a931
// （13:46）・セレナ編 GOOD e1129（14:46）は対応済み。次に薄かった
// のはセレナ編 NORMAL の判定直後回収 e1053 だった。満了日の応接間
// e270 でセレナが「判定は……保留、ですわ。ごめんなさい。」
// （e271-e456）と告げ、グレゴリー e272-e394「保留は、不合格と同義
// です。遺言の定めで。」、アラン e273-e798「残念だな、二人とも。」、
// ベルタ e274-e457「判定、誰のせいでもない。……はずです。」と
// 周囲が言葉を重ねた直後に accept 回収 e1053 へ直行していた。
// 回収は型により「あの日、やりましょうと言ってくださった。生徒の
// ピンチだからと。演技の婚約は、最後まで演技のままでしたわ。」
// （e1054-e1062、accept=1）／「あの日、最初は断られましたわ。
// 教師の立場では無理だと。一回だけと、引き受けてくださった。
// その一回が、一年になりました。最後の言葉は、ありませんでした。」
// （e1063-e1073、accept=0）であり、合流直後に悠太の内心 e275
// 「（違う。俺のせいだ。分かっている）」が始まる。だが判定の現在
// 場面で悠太は一言も発しておらず、俺のせいだと言うことも
// 誰のせいでもないと黙ることも彼女の保留を自分の話にせず言い訳にも
// せず彼女が自分の言葉で一年を振り返れるよう隣で受けるための手
// だったと選び直した場面を経ていないため、「演技のままだった」
// 「最後の言葉は、ありませんでした」という一年の帰属と、直後の内心
// 「俺のせいだ」の根拠が薄かった（「私の保留を」「あなたのせいに」
// 「俺の話にしたい」「慰める側に」「言い訳にせず」
// 「私の保留ですわね」「鍵から目を」「黙るのは、楽です」
// 「私の、保留ですわ」「ここにいます」「一年を振り返れる」
// 「自分の話にせず」は現行テキストに 0 件）。俺のせいだと言えば
// 彼女の保留が俺の罪の話になり彼女が慰める側に回ってしまうことと
// 紙一重であることも、ベルタの「誰のせいでもない」に黙って乗れば
// 言い訳の後ろに隠れて済む楽さと表裏であることも描かれていな
// かった。GOOD 判定直後の選び直し（e1404-e1436、判定を勝ち負けにも
// 賞品にもせず正面で受ける軸）とは別に、ここでは保留を受け取る側が
// 責任を奪う謝罪にも無責任な沈黙にも逃げない姿勢そのものを軸に
// した。対応：e457 の直後・accept 回収 e1053 の直前に同じ応接間の
// 続きとして挿入した。悠太は「俺の、せいだと言いたいです。でも、
// 保留を俺の話にしたいだけかもしれません」と自分の話にしたい気持ち
// を口にするが、セレナは「私の保留を、あなたのせいにしないで」と
// 小さく衝突する。悠太は「黙るのは、楽です。誰のせいでもない、で
// 済みます」と逃げの正体を認め、セレナは「保留は、私の、保留
// ですわ。でも、せいにされたら、慰める側になってしまうの」と本音を
// 口にする。悠太は「言うなら、せいにせず言います。保留は、そのまま、
// 受けます。黙るなら、言い訳にせずここにいます」と向き合い方を
// 選び直し、セレナは「言うか、黙るか。どちらも、私の保留ですわね」
// と受けて、地の文「俺のせいだと言うことも、誰のせいでもないと黙る
// ことも、彼女の保留を自分の話にせず言い訳にもせず、彼女が自分の
// 言葉で一年を振り返れるよう隣で受けるための手だった。だが、最後の
// 言葉は、まだ出なかった。セレナは鍵から目をそらさなかった」で
// accept 回収 e1053 へ接続した。最後の言葉はまだ出ていないため
// NORMAL の成立は変わらず、二つの回収型が保留を自分の話にしたい
// 気持ちと「誰のせいでもない」に隠れる黙りを引っ込めた後の一年の
// 振り返りとして読めるようになり、合流後の内心 e275「俺のせいだ」
// も彼女の保留を奪う言葉ではなく飲み込んだ本音として地続きに
// なった。edit スクリプトのフラグ付き状態探索で挿入点 e457 への
// 全到達状態が NORMAL 判定通過後（e270 通過・e236 未通過）のみで
// あり、accept が 0／1 の両型とも到達可能であることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1437', '', 'ベルタの言葉が、応接間に落ちた。俺のせいだと言えば、彼女の保留は俺の罪の話になる。黙ってうなずけば、誰のせいでもない、で済んでしまう。どちらも、そのままでは彼女の言葉を彼女のまま受けることにはならなかった。', 'e1438'],
  ['e1438', '悠太', '俺の、せいだと', 'e1439'],
  ['e1439', '悠太', '言いたいです', 'e1440'],
  ['e1440', '悠太', 'でも、保留を', 'e1441'],
  ['e1441', '悠太', '俺の話にしたい', 'e1442'],
  ['e1442', '悠太', 'だけかもしれません', 'e1443'],
  ['e1443', 'セレナ', '私の保留を、', 'e1444', { face: 'serious', char: true }],
  ['e1444', 'セレナ', 'あなたのせいに', 'e1445', { face: 'serious', char: true }],
  ['e1445', 'セレナ', 'しないで', 'e1446', { face: 'serious', char: true }],
  ['e1446', '悠太', '黙るのは、楽です', 'e1447'],
  ['e1447', '悠太', '誰のせいでも', 'e1448'],
  ['e1448', '悠太', 'ない、で済みます', 'e1449'],
  ['e1449', 'セレナ', '保留は、', 'e1450', { face: 'sad', char: true }],
  ['e1450', 'セレナ', '私の、保留ですわ', 'e1451', { face: 'sad', char: true }],
  ['e1451', 'セレナ', 'でも、せいに', 'e1452', { face: 'sad', char: true }],
  ['e1452', 'セレナ', 'されたら、', 'e1453', { face: 'sad', char: true }],
  ['e1453', 'セレナ', '慰める側に', 'e1454', { face: 'sad', char: true }],
  ['e1454', 'セレナ', 'なってしまうの', 'e1455', { face: 'sad', char: true }],
  ['e1455', '悠太', '言うなら、', 'e1456'],
  ['e1456', '悠太', 'せいにせず', 'e1457'],
  ['e1457', '悠太', '言います', 'e1458'],
  ['e1458', '悠太', '保留は、', 'e1459'],
  ['e1459', '悠太', 'そのまま、', 'e1460'],
  ['e1460', '悠太', '受けます', 'e1461'],
  ['e1461', '悠太', '黙るなら、', 'e1462'],
  ['e1462', '悠太', '言い訳にせず', 'e1463'],
  ['e1463', '悠太', 'ここにいます', 'e1464'],
  ['e1464', 'セレナ', '言うか、', 'e1465', { face: 'smile', char: true }],
  ['e1465', 'セレナ', '黙るか', 'e1466', { face: 'smile', char: true }],
  ['e1466', 'セレナ', 'どちらも、', 'e1467', { face: 'smile', char: true }],
  ['e1467', 'セレナ', '私の保留ですわね', 'e1468', { face: 'smile', char: true }],
  ['e1468', '悠太', 'はい。ここに', 'e1469'],
  ['e1469', '悠太', 'います', 'e1470'],
  ['e1470', '', '俺のせいだと言うことも、誰のせいでもないと黙ることも、彼女の保留を自分の話にせず言い訳にもせず、彼女が自分の言葉で一年を振り返れるよう隣で受けるための手だった。だが、最後の言葉は、まだ出なかった。セレナは鍵から目をそらさなかった。', 'e1053'],
];

// 判定ゲート：love 4以上で GOOD e236、他は NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'love', min: 4, then: 'e236', else: 'e270' })) {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// accept 回収：e1053 accept 1以上で e1054、他は e1063、二型とも e275 へ合流
const combo = g.scenes.find(x => x.id === 'e1053');
if (!combo || JSON.stringify(combo.branch) !== JSON.stringify({ flag: 'accept', min: 1, then: 'e1054', else: 'e1063' })) {
  throw new Error(`e1053 branch mismatch: ${JSON.stringify(combo && combo.branch)}`);
}
for (const tail of ['e1062', 'e1073']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'e275') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：e457（ベルタ「……はずです。」、jump e1053）、e1053 の前任は
// e457 のみ、e457 の前任は e649 のみ
const anchor = g.scenes.find(x => x.id === 'e457');
if (!anchor || anchor.jump !== 'e1053' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== 'ベルタ' || anchor.text !== '……はずです。') {
  throw new Error(`e457 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('e1053').join(',') !== 'e457') {
  throw new Error(`e1053 predecessors mismatch: ${JSON.stringify(predsOf('e1053'))}`);
}
if (predsOf('e457').join(',') !== 'e649') {
  throw new Error(`e457 predecessors mismatch: ${JSON.stringify(predsOf('e457'))}`);
}
// 前提：判定場面 e270-e457、回収二型、合流後 e275 の文面
const checks = [
  ['e270', '満了日、正午。'], ['e270', '鍵を握りしめ'],
  ['e271', '判定は……'], ['e648', '保留、ですわ。'],
  ['e456', 'ごめんなさい。'],
  ['e613', '不合格と同義です。'], ['e394', '遺言の定めで。'],
  ['e798', '二人とも。'],
  ['e649', '誰のせいでもない。'],
  ['e1056', '言ってくださった。'], ['e1061', '演技のまま'],
  ['e1062', 'でしたわ。'],
  ['e1064', '断られましたわ。'], ['e1071', '一年になりました。'],
  ['e1073', 'ありませんでした。'],
  ['e275', '（違う。'], ['e766', '俺のせいだ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：accept の設定箇所は e115 のみ（1／0 の代入仕様）
const c115 = g.scenes.find(x => x.id === 'e115');
if (!c115 || !c115.choice || c115.choice[0].set.accept !== 1 || c115.choice[1].set.accept !== 0) {
  throw new Error(`e115 set mismatch: ${JSON.stringify(c115 && c115.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'accept' in c.set && n.id !== 'e115') {
      throw new Error(`unexpected accept setter: ${n.id}`);
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の保留を', 'あなたのせいに', '俺の話にしたい', '慰める側に', '言い訳にせず', '私の保留ですわね', '鍵から目を', '黙るのは、楽です', '私の、保留ですわ', 'ここにいます', '一年を振り返れる', '自分の話にせず', '俺の罪の話', '彼女のまま受ける', '言い訳にもせず', '隣で受けるため']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e457 への
// 全到達状態が NORMAL 判定通過後（e270 通過・e236 未通過）のみであり、
// accept が 0／1 の両型とも到達可能であること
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
const acceptAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e457') {
    hits++;
    if (!isNormal || isGood) throw new Error(`e457 reached outside NORMAL: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
    if ((f.love || 0) >= 4) throw new Error(`e457 reached with love>=4: ${JSON.stringify(f)}`);
    acceptAtAnchor.add(f.accept || 0);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: e457');
const avals = [...acceptAtAnchor].sort((a, b) => a - b);
if (avals.join(',') !== '0,1') throw new Error(`accept at anchor mismatch: ${JSON.stringify(avals)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e457').jump = 'e1437';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e457 -> e1437..e1470 -> e1053 (${SCENE.length} new nodes, anchor hits ${hits}, accept ${avals.join('/')})`);
