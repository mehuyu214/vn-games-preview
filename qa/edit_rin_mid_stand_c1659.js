// W2 質的改善：凛編 中盤（c1268/c1275→選択肢 c197 の直前）に、
// 英雄になりたい並び方と正しさに隠れる一歩下がりへのすれ違いと、
// 隣に立って一緒に頭を下げること／一歩下がって説明に徹することの
// 選び直し c1659-c1685 を挿入する
// 診断（2026-12-16 01:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは再実験と真壁の照合の筋に
// 置き換わっており、その中盤の山場候補としてリハーサルで凛の隣に
// 立つかを決める場面を再照合した（c160 の開示場面は c1632-c1658 で
// 対応済みのため c197 を対象）。真壁の問い（c177「訂正の理由は、
// 何だったのかな」）に小野寺が自分のミスだと名乗り出て（c181-c184）、
// 凛が再実験の全記録を示し（c186「これが全てです」）、高峰が
// 「よく言った。よく直した」（c190）と受けた後、悠太が内心で
// 「（負けじゃない。凛さん、これは勝ちだ、俺たちの立派な勝ちだ）」
// （c196）と置き、guard 回収 c1262-c1268「あの日、廊下で真壁先生を
// 追った。探りを、かわした。守る側に回った。だから今も、隣にいて
// ほしいの」／c1269-c1275「あの日、研究室に残ってくれた。コーヒーの
// 湯気。作業、支えてた。だから今も、隣にいてほしいの」を経た直後に、
// 選択肢 c197「凛の隣に立ち、一緒に頭を下げる／一歩下がり、データの
// 説明に徹する」へ直行していた。隣に立って一緒に頭を下げることが、
// 凛と小野寺の謝罪を悠太の見せ場に変え、英雄になりたい気持ちと
// 紙一重であることも、一歩下がって説明に徹することが、正しさの後ろに
// 隠れて責めの視線を彼女たちだけに受けさせる楽さと表裏であることも
// 描かれず、選択が忠誠か専門性かに見えた。回収 c1307-c1313「あの日、
// 隣に立って、一緒に頭を下げてくれた。だから今夜も、隣で聞いて
// ほしいの」／c1314-c1320「あの日、一歩下がって、データを守って
// くれた。でも今夜は、隣で聞いてほしいの」、NORMAL 側
// c1336-c1341／c1342-c1347／c1348-c1353、GOOD 側 c1475-c1481
// 「発表の日、隣に立ってくれた。一緒に、頭を下げた。あの隣が、今も
// 続くの」も、隣に立つことと一歩下がることがどちらも謝罪を奪わず
// 正しさに隠れず凛が自分の口で言えるよう隣に立つ手だと選び直した
// 場面を経ないため根拠が薄かった（「並びたいです」「英雄に」
// 「私の謝罪を」「奪わないで」「下がるのは楽です」「いられますから」
// 「責められるのは」「言わせて」「並ぶなら、」「凛さんの隣で」
// 「責めも一緒に」「下がるなら、」「一歩下がっても」「隣で支えます」
// 「隣か、説明か」「言葉の隣だね」は現行テキストに 0 件）。
// 対応：c1268・c1275 の直後・選択肢 c197 の直前に同じ講義室の続き
// として挿入する。悠太は「並びたいです。でも、英雄になりたいだけ
// かもしれません」と英雄になりたい気持ちを口にするが、凛は
// 「私の謝罪を、奪わないで」と小さく衝突する。悠太は「下がるのは
// 楽です。正しく、遠くにいられますから」と逃げの正体を認め、凛は
// 「責められるのは怖いよ。でも私の口で言わせて」と本音を口にする。
// 悠太は「並ぶなら、凛さんの隣で頭を下げます。責めも一緒に。
// 下がるなら、一歩下がっても数値は正確に、隣で支えます」と
// 向き合い方を選び直し、凛は「隣か、説明か。どちらも、言葉の隣
// だね」と受けて、地の文「隣に立ち一緒に頭を下げることも、一歩
// 下がりデータの説明に徹することも、謝罪を奪わず正しさに隠れず、
// 凛が自分の口で言えるよう隣に立つための手だった」で選択肢 c197 へ
// 接続する。二つの選択肢が英雄になりたい並び方と正しさに隠れる
// 一歩下がりを引っ込めた後の具体的な手として読めるようになり、
// stand=1 側 c198「俺も共犯です。助手として、隣に立たせてください」
// →c199「悠太、あなたは関係ないはず、なのに、どうして、そこまで」も
// stand=0 側 c203「再実験の手順を補足します。全工程、私が記録
// しましたから、正確に」→c205「悠太、ありがとう。……でも、今のは
// 少し遠かったわ、私には」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1659', '', '講義室の空気が少し緩んだ。真壁も教授も頷いていた。だが凛の隣に立つことは、彼女と小野寺の謝罪を俺の見せ場に変えることにもなりかねない。一歩下がってデータを説明することは、正しさの後ろに隠れて、責めの視線を彼女たちだけに受けさせることにもなりかねない。どちらも、そのままでは支えではなかった。', 'c1660'],
  ['c1660', '悠太', '並びたいです', 'c1661'],
  ['c1661', '悠太', 'でも、英雄に', 'c1662'],
  ['c1662', '悠太', 'なりたいだけ', 'c1663'],
  ['c1663', '悠太', 'かもしれません', 'c1664'],
  ['c1664', '凛', '私の謝罪を', 'c1665', { face: 'serious', char: true }],
  ['c1665', '凛', '奪わないで', 'c1666', { face: 'serious', char: true }],
  ['c1666', '悠太', '下がるのは楽です', 'c1667'],
  ['c1667', '悠太', '正しく、', 'c1668'],
  ['c1668', '悠太', '遠くに', 'c1669'],
  ['c1669', '悠太', 'いられますから', 'c1670'],
  ['c1670', '凛', '責められるのは', 'c1671', { face: 'serious', char: true }],
  ['c1671', '凛', '怖いよ。でも', 'c1672', { face: 'serious', char: true }],
  ['c1672', '凛', '私の口で', 'c1673', { face: 'serious', char: true }],
  ['c1673', '凛', '言わせて', 'c1674', { face: 'serious', char: true }],
  ['c1674', '悠太', '並ぶなら、', 'c1675'],
  ['c1675', '悠太', '凛さんの隣で', 'c1676'],
  ['c1676', '悠太', '頭を下げます', 'c1677'],
  ['c1677', '悠太', '責めも一緒に', 'c1678'],
  ['c1678', '悠太', '下がるなら、', 'c1679'],
  ['c1679', '悠太', '一歩下がっても', 'c1680'],
  ['c1680', '悠太', '数値は正確に', 'c1681'],
  ['c1681', '悠太', '隣で支えます', 'c1682'],
  ['c1682', '凛', '隣か、説明か', 'c1683', { face: 'smile', char: true }],
  ['c1683', '凛', 'どちらも、', 'c1684', { face: 'smile', char: true }],
  ['c1684', '凛', '言葉の隣だね', 'c1685', { face: 'smile', char: true }],
  ['c1685', '', '隣に立ち一緒に頭を下げることも、一歩下がりデータの説明に徹することも、謝罪を奪わず正しさに隠れず、凛が自分の口で言えるよう隣に立つための手だった。真壁と教授の視線が、静かにこちらを向いていた。', 'c197'],
];

// 判定ゲート：c228 stand>=1 で c229、c229 join>=1 で GOOD c230 / NORMAL c270
const gate1 = g.scenes.find(x => x.id === 'c228');
if (!gate1 || !gate1.branch || gate1.branch.flag !== 'stand' || gate1.branch.min !== 1 ||
    gate1.branch.then !== 'c229' || gate1.branch.else !== 'c270') {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate1)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || !gate2.branch || gate2.branch.flag !== 'join' || gate2.branch.min !== 1 ||
    gate2.branch.then !== 'c230' || gate2.branch.else !== 'c270') {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2)}`);
}
// 挿入点：c1268・c1275（ともに凛「ほしいの」→c197）、
// c197 の前任はこの2件のみ
for (const anchor of ['c1268', 'c1275']) {
  const p = g.scenes.find(x => x.id === anchor);
  if (!p || p.jump !== 'c197' || p.choice || p.branch || p.end ||
      p.name !== '凛' || !(p.text || '').includes('ほしいの')) {
    throw new Error(`${anchor} mismatch: ${JSON.stringify(p)}`);
  }
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'c197') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'c197') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'c197' || n.branch.else === 'c197')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'c197') preds.push(n.id);
});
if (preds.sort().join(',') !== 'c1268,c1275') {
  throw new Error(`c197 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c197');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c198' || m1.choice[1].jump !== 'c203' ||
    !m1.choice[0].set || m1.choice[0].set.stand !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.stand !== 0) {
  throw new Error(`c197 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：真壁の問い c177、名乗り出る小野寺 c181、凛の提示 c186、
// 高峰 c190、内心 c196、guard 回収 c1262/c1269、隣にいて c1267/c1274、
// stand=1 側 c198/c199、stand=0 側 c203/c205、
// 回収 c1307/c1314/c1336/c1342/c1475
const checks = [
  ['c177', '一つだけ聞かせて'], ['c181', 'ち、違います'],
  ['c186', '真壁先生、教授'], ['c190', '凛くん、'],
  ['c196', '（負けじゃない'], ['c1262', 'あの日、廊下で'],
  ['c1269', 'あの日、研究室に'], ['c1267', '隣にいて'],
  ['c1274', '隣にいて'], ['c198', '俺も共犯です'],
  ['c199', '悠太、あなたは関係'], ['c203', '再実験の手順を'],
  ['c205', '悠太、ありがとう'], ['c1307', 'あの日、隣に'],
  ['c1314', 'あの日、一歩'], ['c1336', 'あの日、隣に'],
  ['c1342', 'あの夜、手伝って'], ['c1475', '発表の日、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['並びたいです', '英雄に', '私の謝罪を', '奪わないで', '下がるのは楽です', 'いられますから', '責められるのは', '言わせて', '並ぶなら、', '凛さんの隣で', '頭を下げます', '責めも一緒に', '下がるなら、', '一歩下がっても', '数値は正確に', '隣で支えます', '隣か、説明か', '言葉の隣だね', '謝罪を奪わず', '正しさに隠れず']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1268・c1275 への
// 全到達状態が判定ゲートの前（c230・c270 とも未通過）であること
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
const hits = { c1268: 0, c1275: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1268' || id === 'c1275') {
    hits[id]++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits.c1268 || !hits.c1275) throw new Error(`anchor reachability: ${JSON.stringify(hits)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1268').jump = 'c1659';
g.scenes.find(x => x.id === 'c1275').jump = 'c1659';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1268/c1275 -> c1659..c1685 -> c197 (${SCENE.length} new nodes, anchor hits ${JSON.stringify(hits)})`);
