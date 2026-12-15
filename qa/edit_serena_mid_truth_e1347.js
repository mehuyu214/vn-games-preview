// W2 質的改善：セレナ編 中盤（e927・e935→選択肢 e173 の直前）に、
// 許してもらいたい本音と教師の顔に隠れる授業継続へのすれ違いと、
// 本音を言う「認められたい」／教師面する「授業を続けましょう」ことの
// 選び直し e1347-e1376 を挿入する
// 診断（2026-12-16 06:46 ラン、現行テキスト照合）：セレナ編レビュー
// E1 は「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは婚約者演技の判定と遺言の
// 審査の筋に置き換わっており、その中盤の山場候補として、試していた
// ことを明かされた直後に本音を言うか教師面するか決める場面を再照合
// した。セレナが「ごめんなさい、最初から、ずっと試してました」
// （e160-e748-e484）と明かし、地の文で「怒りよりも先に、
// 認められたい、という気持ちが湧いてきた」「教師としての線引きが
// 音を立てて揺らいだ」（e171）と置き、セレナが「先生、怒って
// おりますの？　当然ですわよね。」（e172-e604-e338）と問い、
// accept 回収 e919-e927「あの日、やりましょうと言ってくださった。
// あの言葉が、わたくしをここまで連れて来たのですわ。」／
// e928-e935「あの日、最初は断られましたわ。それでも、一回だけと、
// 手を差し伸べてくださった。」を経た直後に、選択肢 e173「本音を
// 言う『認められたい』／教師面する『授業を続けましょう』」へ直行
// していた。認められたいと言うことが、試された一年を認めてもらう
// ための答案に変え、彼女の判定をご褒美として求めることと紙一重で
// あることも、授業を続けましょうと言うことが、教師の顔の後ろに
// 隠れて傷つかずに済む楽さの代わりに、彼女の謝罪を受け取らずに
// 置き去りにすることと表裏であることも描かれず、選択が素直さか
// プライドかに見えた。回収 e952-e958「あの日、認められたいと本音を
// 言ってくださいました。あの言葉が、明日の判定を支えます。」／
// e959-e965「あの日、授業を続けましょうと教師の顔をなさいました。
// でも今夜の先生は、もう違いますわ。」、GOOD 側 e1130-e1138
// 「あの日、認められたいと言ってくださいました。今日、認めましたわ。
// その言葉が、今日の判定になりましたわ。」、NORMAL 側 e1161-e1170
// 「（あの日も、認められたいと言えなかった。授業を続けましょうと、
// 教師の顔をした。あの顔が、今日まで続いた）」も、本音を言うことと
// 教師面することがどちらも彼女の判定をご褒美にせず教師の顔に隠れず
// 彼女が自分の言葉で判定できるよう隣に立つための手だと選び直した
// 場面を経ないため根拠が薄かった（「私の判定を」「ご褒美に」
// 「教師の顔は」「傷つかずに」「謝りたいの」「怒られる」
// 「判定の前に」「本音のまま」「顔の後ろに」「隣で聞きます」
// 「言うか、黙るか」「本音ですわね」「ご褒美にせず」
// 「教師の顔に隠れず」「自分の言葉で判定」は現行テキストに 0 件）。
// 対応：e927・e935 の直後・選択肢 e173 の直前に同じ判定の場の
// 続きとして挿入した。悠太は「認められたい、と言いたいです。でも、
// 許してもらいたいだけかもしれません」と許しを求める気持ちを口に
// するが、セレナは「私の判定を、ご褒美にしないで」と小さく衝突
// する。悠太は「教師の顔は、楽なんです。傷つかずに済みますから」と
// 逃げの正体を認め、セレナは「試したのは、謝りたいの。でも、
// 怒られるのが、怖いの」と本音を口にする。悠太は「言うなら、判定の
// 前に立ちます。ご褒美にせず、本音のまま。黙るなら、顔の後ろに
// 隠れず、隣で聞きます」と向き合い方を選び直し、セレナは「言うか、
// 黙るか。どちらも、本音ですわね」と受けて、地の文「本音を言う
// ことも、教師面で授業を続けましょうと言うことも、彼女の判定を
// ご褒美にせず教師の顔に隠れず、彼女が自分の言葉で判定できるよう
// 隣に立つための手だった」で選択肢 e173 へ接続した。二つの選択肢が
// 許しを求める本音と傷つかずに済む教師面を引っ込めた後の具体的な
// 手として読めるようになり、truth=1 側 e174「怒ってないです」→
// e339「認められたい」→e619「んです、俺は」→e175「先生……」も
// truth=0 側 e179「……授業を」→e641「続けましょう」→e375「それが
// 仕事です」→e180「先生らしい」→e181「判定、今のは本音じゃ
// ありませんね」も地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1347', '', '彼女の謝罪が、まだ空気に残っていた。認められたいと言えば、試された一年を、認めてもらうための答案に変えてしまう。授業を続けましょうと言えば、教師の顔の後ろに隠れて、その謝罪を受け取らずに済んでしまう。どちらも、そのままでは本音ではなかった。', 'e1348'],
  ['e1348', '悠太', '認められたい、と', 'e1349'],
  ['e1349', '悠太', '言いたいです', 'e1350'],
  ['e1350', '悠太', 'でも、許して', 'e1351'],
  ['e1351', '悠太', 'もらいたいだけ', 'e1352'],
  ['e1352', '悠太', 'かもしれません', 'e1353'],
  ['e1353', 'セレナ', '私の判定を、', 'e1354', { face: 'sad', char: true }],
  ['e1354', 'セレナ', 'ご褒美に', 'e1355', { face: 'sad', char: true }],
  ['e1355', 'セレナ', 'しないで', 'e1356', { face: 'sad', char: true }],
  ['e1356', '悠太', '教師の顔は、', 'e1357'],
  ['e1357', '悠太', '楽なんです', 'e1358'],
  ['e1358', '悠太', '傷つかずに', 'e1359'],
  ['e1359', '悠太', '済みますから', 'e1360'],
  ['e1360', 'セレナ', '試したのは、', 'e1361', { face: 'shy', char: true }],
  ['e1361', 'セレナ', '謝りたいの', 'e1362', { face: 'shy', char: true }],
  ['e1362', 'セレナ', 'でも、怒られる', 'e1363', { face: 'shy', char: true }],
  ['e1363', 'セレナ', 'のが、怖いの', 'e1364', { face: 'shy', char: true }],
  ['e1364', '悠太', '言うなら、', 'e1365'],
  ['e1365', '悠太', '判定の前に', 'e1366'],
  ['e1366', '悠太', '立ちます', 'e1367'],
  ['e1367', '悠太', 'ご褒美にせず、', 'e1368'],
  ['e1368', '悠太', '本音のまま', 'e1369'],
  ['e1369', '悠太', '黙るなら、', 'e1370'],
  ['e1370', '悠太', '顔の後ろに', 'e1371'],
  ['e1371', '悠太', '隠れず、', 'e1372'],
  ['e1372', '悠太', '隣で聞きます', 'e1373'],
  ['e1373', 'セレナ', '言うか、黙るか', 'e1374', { face: 'smile', char: true }],
  ['e1374', 'セレナ', 'どちらも、', 'e1375', { face: 'smile', char: true }],
  ['e1375', 'セレナ', '本音ですわね', 'e1376', { face: 'smile', char: true }],
  ['e1376', '', '本音を言うことも、教師面で授業を続けましょうと言うことも、彼女の判定をご褒美にせず教師の顔に隠れず、彼女が自分の言葉で判定できるよう隣に立つための手だった。セレナはまっすぐにこちらを見た。', 'e173'],
];

// 判定ゲート：e235 love>=4 で GOOD e236 / NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// accept 分岐：e918 accept>=1 で e919 / else e928
const ab = g.scenes.find(x => x.id === 'e918');
if (!ab || !ab.branch || ab.branch.flag !== 'accept' || ab.branch.min !== 1 ||
    ab.branch.then !== 'e919' || ab.branch.else !== 'e928') {
  throw new Error(`e918 branch mismatch: ${JSON.stringify(ab)}`);
}
// 挿入点：e927（セレナ「来たのですわ」→e173）と e935（セレナ
// 「くださった」→e173）、e173 の前任はこの2件のみ
for (const [id, frag] of [['e927', '来たのですわ'], ['e935', 'くださった']]) {
  const a = g.scenes.find(x => x.id === id);
  if (!a || a.jump !== 'e173' || a.choice || a.branch || a.end ||
      a.name !== 'セレナ' || !(a.text || '').includes(frag)) {
    throw new Error(`${id} mismatch: ${JSON.stringify(a)}`);
  }
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'e173') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'e173') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'e173' || n.branch.else === 'e173')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'e173') preds.push(n.id);
});
if (preds.join(',') !== 'e927,e935') {
  throw new Error(`e173 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e173');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e174' || m1.choice[1].jump !== 'e179' ||
    !m1.choice[0].set || m1.choice[0].set.love !== 4 || m1.choice[0].set.truth !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.truth !== 0) {
  throw new Error(`e173 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：謝罪 e160、地の文 e171、怒って e172/e604/e338、
// accept 回収 e919/e928、truth=1 側 e174/e339/e175、truth=0 側
// e179/e641/e375/e180/e181、回収 e952/e953/e959/e960/e1130/e1161
const checks = [
  ['e160', 'ごめんなさい'], ['e171', '認められたい'],
  ['e171', '教師としての線引き'], ['e172', '先生、怒って'],
  ['e604', 'おりますの'], ['e338', '当然ですわよね'],
  ['e919', 'あの日、'], ['e920', 'やりましょうと'],
  ['e928', 'あの日、最初は'], ['e929', '断られました'],
  ['e174', '怒ってないです'], ['e339', '認められたい'],
  ['e619', 'んです、俺は'], ['e175', '先生……'],
  ['e179', '……授業を'], ['e641', '続けましょう'],
  ['e375', 'それが仕事です'], ['e180', '先生らしい'],
  ['e181', '判定、今のは本音'],
  ['e952', 'あの日、'], ['e953', '認められたいと'],
  ['e959', 'あの日、'], ['e960', '授業を続けましょう'],
  ['e1130', 'あの日、'], ['e1131', '認められたいと'],
  ['e1161', '（あの日も、'], ['e1162', '認められたいと'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の判定を', 'ご褒美に', '教師の顔は', '傷つかずに', '謝りたいの', '怒られる', '判定の前に', '本音のまま', '顔の後ろに', '隣で聞きます', '言うか、黙るか', '本音ですわね', 'ご褒美にせず', '教師の顔に隠れず', '自分の言葉で判定', '試したのは']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e927・e935 への
// 全到達状態が判定ゲートの前（e236・e270 とも未通過）であること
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
const hits = { e927: 0, e935: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e927' || id === 'e935') {
    hits[id]++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits.e927 || !hits.e935) throw new Error(`anchor unreachable: ${JSON.stringify(hits)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e927').jump = 'e1347';
g.scenes.find(x => x.id === 'e935').jump = 'e1347';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e927,e935 -> e1347..e1376 -> e173 (${SCENE.length} new nodes, anchor hits ${JSON.stringify(hits)})`);
