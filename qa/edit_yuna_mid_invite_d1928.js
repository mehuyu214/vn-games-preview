// W2 質的改善：優奈編 中盤（d1450→選択肢 d158 の直前）に、
// 背中を押したいだけの明日決定と盾としての誘いへのすれ違いと、
// 明日届ける／榊さんも誘うことの選び直し d1928-d1962 を挿入する
// 診断（2026-12-16 03:46 ラン、現行テキスト照合）：優奈編レビュー E1 は
// 「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは祖母の未返却本と手紙の筋に
// 置き換わっており、その中盤の山場候補として届ける日を決める場面を
// 再照合した。白鳥館長が祖母梓さんの「『届ける勇気が、半分
// 足りなかった』」（d155c-d860）と「残りの半分は、貴方が直し続けた
// その手が持っている」（d156-d1152）を明かし、「判子、押しておき
// ました」（d156c-d1176）「届ける許可は、館長が出します。あとは
// 貴方次第」（d350-d683）と置いた後、悠太の内心「（許可の判子。
// 館長なりの、背中の押し方だ。お茶と判子で、人の背中を押す人だ）」
// （d157-d1450）の直後に選択肢 d158「『明日、届けに行きましょう』と
// 言う／『榊さんも誘いましょう』と言う」へ直行していた。明日届ける
// ことが、優奈さんの明日を悠太が決め、半世紀を終わらせたいだけの
// 背中の押し方と紙一重であることも、榊さんを誘うことが、園田さんと
// 向き合う怖さを薄めるため身内を盾に置くことと表裏であることも
// 描かれず、選択が勇気か気遣いかに見えた。回収 d1558-d1564「あの日、
// 榊さんも誘ってくれたから、明日は三人で届けられるの。一人じゃ、
// 言えなかった」／d1565-d1571「あの日、明日届けようと言ってくれた
// から、わたし、決められたの。榊さんにも、向き合えるの」、NORMAL 側
// d1661-d1669／d1670-d1677、GOOD 側 d1721-d1725／d1726-d1731 も、
// 明日届けることと榊さんを誘うことがどちらも優奈さんの明日を奪わず
// 誰かを盾にせず彼女が自分の足で届けるための手だと選び直した場面を
// 経ないため根拠が薄かった（「明日を決める」「私の明日を」「決めないで」
// 「押したいだけ」「半世紀を」「終わらせたい」「三人なら」「盾にして」
// 「一人で向き合う」「決めるのは私」「隣で届けます」「榊さんにも」
// 「盾にせず」「二人か、三人か」「私の明日だね」は現行テキストに
// 0 件）。対応：d1450 の直後・選択肢 d158 の直前に同じ館長室の続き
// として挿入した。悠太は「明日、と言いたいです。でも、背中を押したい
// だけかもしれません。半世紀を、終わらせたいだけ」と背中を押したい
// だけの気持ちを口にするが、優奈は「私の明日を、決めないで」と
// 小さく衝突する。悠太は「誘うのは、楽なんです。三人なら、怖さが
// 薄まるから。榊さんを、盾にして」と逃げの正体を認め、優奈は「一人で
// 向き合うのが、怖いんです。でも、決めるのは私です」と本音を口に
// する。悠太は「明日なら、隣で届けます。決めるのは、優奈さんです。
// 誘うなら、榊さんにも聞きます。盾にせず、隣に立てるか」と向き合い方
// を選び直し、優奈は「二人か、三人か。どちらも、私の明日だね」と
// 受けて、地の文「明日届けることも、榊さんを誘うことも、優奈さんの
// 明日を奪わず、誰かを盾にせず、彼女が自分の足で届けるための
// 手だった」で選択肢 d158 へ接続した。二つの選択肢が背中を押したい
// だけの決定と盾としての誘いを引っ込めた後の具体的な手として読める
// ようになり、invite=0 側 d159「明日……はい」→d942「逃げません、
// もう」も invite=1 側 d161「僕も、ですか」→d162「三人で届けましょう」
// も地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1928', '', '判子の朱が、まだ乾いていなかった。明日届けることは、優奈さんの明日を俺が決めることにもなりかねない。榊さんを誘うことは、園田さんと向き合う彼女の隣に、もう一人を盾のように置くことにもなりかねない。どちらも、そのままでは届ける勇気ではなかった。', 'd1929'],
  ['d1929', '悠太', '明日、と', 'd1930'],
  ['d1930', '悠太', '言いたいです', 'd1931'],
  ['d1931', '悠太', 'でも、背中を', 'd1932'],
  ['d1932', '悠太', '押したいだけ', 'd1933'],
  ['d1933', '悠太', 'かもしれ', 'd1934'],
  ['d1934', '悠太', 'ません', 'd1935'],
  ['d1935', '悠太', '半世紀を、', 'd1936'],
  ['d1936', '悠太', '終わらせたい', 'd1937'],
  ['d1937', '優奈', '私の明日を、', 'd1938', { face: 'sad', char: true }],
  ['d1938', '優奈', '決めないで', 'd1939', { face: 'sad', char: true }],
  ['d1939', '悠太', '誘うのは、', 'd1940'],
  ['d1940', '悠太', '楽なんです', 'd1941'],
  ['d1941', '悠太', '三人なら、', 'd1942'],
  ['d1942', '悠太', '怖さが薄まる', 'd1943'],
  ['d1943', '悠太', 'から', 'd1944'],
  ['d1944', '悠太', '榊さんを、', 'd1945'],
  ['d1945', '悠太', '盾にして', 'd1946'],
  ['d1946', '優奈', '一人で向き合う', 'd1947', { face: 'serious', char: true }],
  ['d1947', '優奈', 'のが、怖いんです', 'd1948', { face: 'serious', char: true }],
  ['d1948', '優奈', 'でも、決める', 'd1949', { face: 'serious', char: true }],
  ['d1949', '優奈', 'のは私です', 'd1950', { face: 'serious', char: true }],
  ['d1950', '悠太', '明日なら、', 'd1951'],
  ['d1951', '悠太', '隣で届けます', 'd1952'],
  ['d1952', '悠太', '決めるのは、', 'd1953'],
  ['d1953', '悠太', '優奈さんです', 'd1954'],
  ['d1954', '悠太', '誘うなら、', 'd1955'],
  ['d1955', '悠太', '榊さんにも', 'd1956'],
  ['d1956', '悠太', '聞きます', 'd1957'],
  ['d1957', '悠太', '盾にせず、', 'd1958'],
  ['d1958', '悠太', '隣に立てるか', 'd1959'],
  ['d1959', '優奈', '二人か、三人か', 'd1960', { face: 'smile', char: true }],
  ['d1960', '優奈', 'どちらも、', 'd1961', { face: 'smile', char: true }],
  ['d1961', '優奈', '私の明日だね', 'd1962', { face: 'smile', char: true }],
  ['d1962', '', '明日届けることも、榊さんを誘うことも、優奈さんの明日を奪わず、誰かを盾にせず、彼女が自分の足で届けるための手だった。優奈さんは判子の朱を見つめ、まっすぐにこちらを見た。', 'd158'],
];

// 判定ゲート：d235 courage>=3 で GOOD d236 / NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：d1450（悠太「押す人だ）」→d158）、d158 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'd1450');
if (!anchor || anchor.jump !== 'd158' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || !(anchor.text || '').includes('押す人だ')) {
  throw new Error(`d1450 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'd158') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'd158') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'd158' || n.branch.else === 'd158')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'd158') preds.push(n.id);
});
if (preds.join(',') !== 'd1450') {
  throw new Error(`d158 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'd158');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'd159' || m1.choice[1].jump !== 'd161' ||
    !m1.choice[0].set || m1.choice[0].set.courage !== 2 || m1.choice[0].set.invite !== 0 ||
    !m1.choice[1].set || m1.choice[1].set.invite !== 1) {
  throw new Error(`d158 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：届ける勇気 d155c、残りの半分 d156、判子 d156c、あとは貴方次第 d683、
// invite=0 側 d159/d942、invite=1 側 d161/d162、
// 回収 d1558/d1565/d1661/d1670/d1721/d1726
const checks = [
  ['d155c', '『届ける勇気が、'], ['d156', '残りの半分は、'],
  ['d156b', 'わたしが……'], ['d156c', '判子、'],
  ['d683', 'あとは貴方次第'],
  ['d159', '明日……はい。'], ['d942', '逃げません、もう'],
  ['d161', '僕も、ですか。'], ['d162', '三人で'],
  ['d1558', 'あの日、'], ['d1565', 'あの日、'],
  ['d1661', 'あの日、榊さんも'], ['d1670', 'あの日、'],
  ['d1721', 'あの日、榊さんも'], ['d1726', 'あの日、明日'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の明日を', '決めないで', '押したいだけ', '半世紀を、', '終わらせたい', '三人なら', '怖さが薄まる', '盾にして', '一人で向き合う', 'のが、怖いんです', '隣で届けます', '盾にせず', '隣に立てるか', '二人か、三人か', '私の明日だね', '明日を奪わず', '自分の足で届ける']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d1450 への
// 全到達状態が判定ゲートの前（d236・d271 とも未通過）であること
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
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1450') {
    hits++;
    if (isGood || isNormal) throw new Error(`d1450 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor d1450 unreachable');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1450').jump = 'd1928';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1450 -> d1928..d1962 -> d158 (${SCENE.length} new nodes, anchor hits ${hits})`);
