// W2 質的改善：凛編 GOOD後段（c988「全部聞きます。」→c234「あの夜、
// 消してと言った私を、あなたは止めてくれたわ」の直前）に、彼女の話を
// 自分の気持ちの証明（再現の結果）にしたい気持ちと助手の顔に隠れて
// 言わずに済ませる聞き方へのすれ違いと、聞く／言うの選び直し
// c1716-c1746 を挿入する
// 診断（2026-12-16 17:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053・優奈編 GOOD d1702 は対応済み。次に薄かった
// のは凛編 GOOD の告白場面だった。判定ゲート c228（stand）・c229
// （join）で GOOD に入り、打ち上げ後の悠太の部屋 c230-c231 で凛が
// 「悠太、今日の話。データの話じゃないの、本当に違うの、今日はね。」
// （c232-c981）と切り出し、悠太が「はい、聞きます。何でも言って
// ください、凛さん、全部聞きます。」（c233-c988）と受けた直後に
// 凛の回想「あの夜、消してと言った私を、あなたは止めてくれたわ、
// 悠太は。」（c234-c738）へ直行し、悠太の告白「俺は、凛さんが好き
// だからです、それだけです、本当に。」（c235-c1038）と凛の返答
// 「……先に言われた。誤差ゼロで言われたわ、悠太に、完璧な精度で。」
// （c236-c986）・「私もよ、悠太。私も、あなたが好き。」（c237-c427）
// が続く。だが告白の現在場面で悠太は「全部聞きます」と受けるだけで、
// 全部聞くことも気持ちを言うことも彼女の言葉を再現の結果にも助手の
// 仕事にもせず彼女が自分の言葉で話せるよう隣で受けるための手だった
// と選び直した場面を経ていないため、「データの話じゃない」という
// 彼女自身の線引きの帰属と、直後の告白「好きだからです」と彼女の
// 「誤差ゼロで」「完璧な精度で」という精度の言葉で気持ちを返す
// 根拠が薄かった（「結果にしないで」「助手の顔」「私の話を」
// 「私の言葉よ」「俺の言葉です」「隣で受けるため」「彼女の話として」
// 「再現の結果」「私の話ね」「言わずに済みます」「助手の仕事にも
// せず」は現行テキストに 0 件）。聞きたいと言えば彼女の言葉を自分の
// 気持ちが届いた証明として消費してしまうことと紙一重であることも、
// 助手の顔で黙って聞けば気持ちを言わずに済む楽さと表裏であることも
// 描かれていなかった。NORMAL 後段の選び直し（c1686-c1715、引き
// 止めたい気持ちと距離を言い訳にする受け止めの軸）とは別に、ここでは
// 告白を受け取る側が結果にも助手の役割にも逃げない姿勢そのものを
// 軸にした。対応：c988 の直後・c234 の直前に同じ部屋の続きとして
// 挿入した。悠太は「聞きたいです、でも、証明にしたいだけかもしれ
// ません」と証明にしたい気持ちを口にするが、凛は「私の話を、結果に
// しないで」と小さく衝突する。悠太は「助手の顔で聞くのは楽です。
// 言わずに済みます」と逃げの正体を認め、凛は「言葉は、私の言葉よ。
// でも、証明にされたら、怖いの」と本音を口にする。悠太は「聞くなら、
// 結果にせず聞きます。言うなら、気持ちは、俺の言葉です。助手の
// 顔に隠れず、隣で聞きます」と向き合い方を選び直し、凛は「聞くか、
// 言うか。どちらも、私の話ね」と受けて、地の文「全部聞くことも、
// 気持ちを言うことも、彼女の言葉を再現の結果にも助手の仕事にもせず、
// 彼女が自分の言葉で話せるよう隣で受けるための手だった。凛は缶
// コーヒーを置いた」で c234 へ接続した。彼女の回想が結果にしたい
// 気持ちと助手の顔に隠れる聞き方を引っ込めた後の自分の言葉の話と
// して読めるようになり、合流後の告白 c235-c1038 も彼女の話を証明に
// する結論ではなく俺の言葉で言う気持ちとして、彼女の「誤差ゼロで
// 言われたわ」「完璧な精度で」もデータの精度ではなく気持ちの言葉を
// 自分の言葉で取り戻す返答として地続きになった。edit スクリプトの
// フラグ付き状態探索で挿入点 c988 への全到達状態が GOOD 判定通過後
// （c230 通過・c270 未通過、stand=1・join=1）のみであることを
// 検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1716', '', '「全部聞きます。」部屋の静けさの中で、その言葉が残った。聞きたいと言えば、彼女の言葉を自分の気持ちの証明にしてしまう。助手の顔で黙って聞けば、気持ちを言わずに済む。どちらも、そのままでは彼女の話を彼女の話として受けることにはならなかった。', 'c1717'],
  ['c1717', '悠太', '聞きたいです、', 'c1718'],
  ['c1718', '悠太', 'でも、証明に', 'c1719'],
  ['c1719', '悠太', 'したいだけかも', 'c1720'],
  ['c1720', '悠太', 'しれません', 'c1721'],
  ['c1721', '凛', '私の話を、', 'c1722', { face: 'serious', char: true }],
  ['c1722', '凛', '結果にしないで', 'c1723', { face: 'serious', char: true }],
  ['c1723', '悠太', '助手の顔で', 'c1724'],
  ['c1724', '悠太', '聞くのは楽です', 'c1725'],
  ['c1725', '悠太', '言わずに済みます', 'c1726'],
  ['c1726', '凛', '言葉は、', 'c1727', { face: 'shy', char: true }],
  ['c1727', '凛', '私の言葉よ', 'c1728', { face: 'shy', char: true }],
  ['c1728', '凛', 'でも、証明に', 'c1729', { face: 'shy', char: true }],
  ['c1729', '凛', 'されたら、', 'c1730', { face: 'shy', char: true }],
  ['c1730', '凛', '怖いの', 'c1731', { face: 'shy', char: true }],
  ['c1731', '悠太', '聞くなら、', 'c1732'],
  ['c1732', '悠太', '結果にせず', 'c1733'],
  ['c1733', '悠太', '聞きます', 'c1734'],
  ['c1734', '悠太', '言うなら、', 'c1735'],
  ['c1735', '悠太', '気持ちは、', 'c1736'],
  ['c1736', '悠太', '俺の言葉です', 'c1737'],
  ['c1737', '悠太', '助手の顔に', 'c1738'],
  ['c1738', '悠太', '隠れず、隣で', 'c1739'],
  ['c1739', '悠太', '聞きます', 'c1740'],
  ['c1740', '凛', '聞くか、', 'c1741', { face: 'smile', char: true }],
  ['c1741', '凛', '言うか', 'c1742', { face: 'smile', char: true }],
  ['c1742', '凛', 'どちらも、', 'c1743', { face: 'smile', char: true }],
  ['c1743', '凛', '私の話ね', 'c1744', { face: 'smile', char: true }],
  ['c1744', '悠太', 'はい。隣で', 'c1745'],
  ['c1745', '悠太', '聞きます', 'c1746'],
  ['c1746', '', '全部聞くことも、気持ちを言うことも、彼女の言葉を再現の結果にも助手の仕事にもせず、彼女が自分の言葉で話せるよう隣で受けるための手だった。凛は缶コーヒーを置いた。', 'c234'],
];

// 判定ゲート：c228 stand 1以上で c229、他は NORMAL c270。c229 join 1以上で GOOD c230、他は c270
const gate1 = g.scenes.find(x => x.id === 'c228');
if (!gate1 || JSON.stringify(gate1.branch) !== JSON.stringify({ flag: 'stand', min: 1, then: 'c229', else: 'c270' })) {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate1 && gate1.branch)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || JSON.stringify(gate2.branch) !== JSON.stringify({ flag: 'join', min: 1, then: 'c230', else: 'c270' })) {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2 && gate2.branch)}`);
}
// 挿入点：c988（悠太「全部聞きます。」、jump c234）、c234 の前任は c988 のみ、c988 の前任は c575 のみ
const anchor = g.scenes.find(x => x.id === 'c988');
if (!anchor || anchor.jump !== 'c234' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '全部聞きます。') {
  throw new Error(`c988 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('c234').join(',') !== 'c988') {
  throw new Error(`c234 predecessors mismatch: ${JSON.stringify(predsOf('c234'))}`);
}
if (predsOf('c988').join(',') !== 'c575') {
  throw new Error(`c988 predecessors mismatch: ${JSON.stringify(predsOf('c988'))}`);
}
// 前提：告白場面 c230-c1038、返答 c236-c986 の文面
const checks = [
  ['c230', 'その夜、打ち上げの後。'], ['c231', '部屋の明かりを少し落とした。'],
  ['c232', '悠太、今日の話。'], ['c425', 'データの話'],
  ['c1029', 'じゃないの、'], ['c981', '今日はね。'],
  ['c233', 'はい、聞きます。'], ['c575', '、凛さん、'],
  ['c234', 'あの夜、消して'], ['c968', '止めてくれたわ、'],
  ['c738', '悠太は。'], ['c626', 'が好きだからです、'],
  ['c1038', '本当に。'], ['c236', '……先に言われた。'],
  ['c426', '誤差ゼロで'], ['c986', '完璧な精度で。'],
  ['c237', '私もよ、悠太。私も'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：stand／join の設定箇所は c197／c49 のみ（1／0 の代入仕様）
const c197 = g.scenes.find(x => x.id === 'c197');
if (!c197 || !c197.choice || c197.choice[0].set.stand !== 1 || c197.choice[1].set.stand !== 0) {
  throw new Error(`c197 set mismatch: ${JSON.stringify(c197 && c197.choice)}`);
}
const c49 = g.scenes.find(x => x.id === 'c49');
if (!c49 || !c49.choice || c49.choice[0].set.join !== 1 || c49.choice[1].set.join !== 0) {
  throw new Error(`c49 set mismatch: ${JSON.stringify(c49 && c49.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'stand' in c.set && n.id !== 'c197') throw new Error(`unexpected stand setter: ${n.id}`);
    if (c.set && 'join' in c.set && n.id !== 'c49') throw new Error(`unexpected join setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['結果にしないで', '助手の顔', '私の話を', '私の言葉よ', '俺の言葉です', '隣で受けるため', '彼女の話として', '再現の結果', '私の話ね', '言わずに済みます', '助手の仕事にもせず', '自分の気持ちの証明', '結果にせず']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c988 への
// 全到達状態が GOOD 判定通過後（c230 通過・c270 未通過、stand=1・join=1）のみであること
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
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c988') {
    hits++;
    if (!isGood || isNormal) throw new Error(`c988 reached outside GOOD: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
    if ((f.stand || 0) !== 1 || (f.join || 0) !== 1) throw new Error(`c988 reached with stand/join mismatch: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: c988');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c988').jump = 'c1716';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c988 -> c1716..c1746 -> c234 (${SCENE.length} new nodes, anchor hits ${hits})`);
