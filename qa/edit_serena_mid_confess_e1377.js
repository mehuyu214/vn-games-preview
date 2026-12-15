// W2 質的改善：セレナ編 中盤（e943・e950→選択肢 e204 の直前）に、
// 合格を餌にした告白と寒さに隠れる言えなさへのすれ違いと、
// 告げる「好きです、セレナ」／言えない「……寒くなってきた」ことの
// 選び直し e1377-e1403 を挿入する
// 診断（2026-12-16 07:46 ラン、現行テキスト照合）：セレナ編レビュー
// E1 は「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは婚約者演技の判定と遺言の
// 審査の筋に置き換わっており、その中盤の山場候補として、夜の庭で
// 好きですと告げるか寒くなってきたと逸らすか決める場面を再照合
// した。セレナが「今日は、嘘なしで話したいの。お願い。」
// （e195-e490）と切り出し、「怖いの。判定する側なのに、すごく怖い。」
// （e197-e607-e437）「あなたを合格にしたら、終わってしまうから。」
// （e199-e684-e342-e780）と本音を明かし、悠太が「終わりじゃなく、
// 始まりです。きっと。」（e200-e685-e492）と受け、セレナが
// 「……始まり、にしたいの。わたしは。」（e201-e642-e522）と置き、
// serious 回収 e937-e943「あの日、本気ですと言ってくださった。
// 演技のつもりが、本物になりました。だから今、聞かせてください。」／
// e944-e950「あの日、演技ですよと笑って流されました。あの笑顔が、
// ずっと胸に残って。だから今、本当のことを。」を経た直後に、
// 選択肢 e204「告げる『好きです、セレナ』／言えない
// 『……寒くなってきた』」へ直行していた。好きですと告げることが、
// 明日の判定の前に言えば合格をもらえるという計算で、彼女の答えを
// 合格の餌にすることと紙一重であることも、寒くなってきたと
// 逸らすことが、答えずに済む楽さの代わりに、終わるのが怖いという
// 彼女の本音を寒さの後ろに置き去りにすることと表裏であることも
// 描かれず、選択が勇気か逃げかに見えた。回収 e967-e973「あの時、
// 好きだと言ってくださった。その言葉が、今夜、わたくしをここへ
// 連れて来たのですわ。」／e974-e981「あの時、寒くなってきたと
// 言われましたわ。でも、その目が、本当のことを言っていました。」、
// GOOD 側 e1146-e1153／e1154-e1160 も、告げることと言えないことが
// どちらも合格を餌にせず寒さに隠れず、彼女が自分の言葉で答え
// られるよう隣に立つための手だと選び直した場面を経ないため根拠が
// 薄かった（「私の答えを」「合格の餌に」「餌にしたい」「寒い、は楽」
// 「答えずに」「終わるのが」「言いたいの」「餌にせず」「嘘なしのまま」
// 「寒さに隠れず」「隣で待ちます」「告げるか、待つか」
// 「嘘なしですわね」「合格を餌にせず」「自分の言葉で答え」は
// 現行テキストに 0 件）。
// 対応：e943・e950 の直後・選択肢 e204 の直前に同じ夜の庭の
// 続きとして挿入した。悠太は「好きです、と言いたいです。でも、
// 合格を餌にしたいだけかもしれません」と合格を餌にしたい気持ちを
// 口にするが、セレナは「私の答えを、合格の餌にしないで」と小さく
// 衝突する。悠太は「寒い、は楽です。答えずに済みますから」と逃げの
// 正体を認め、セレナは「終わるのが、怖いの。でも、言いたいの」と
// 本音を口にする。悠太は「言うなら、審査抜きで言います。餌にせず、
// 嘘なしのまま。黙るなら、寒さに隠れず、隣で待ちます」と向き合い方
// を選び直し、セレナは「告げるか、待つか。どちらも、嘘なしですわね」
// と受けて、地の文「好きですと告げることも、寒くなってきたと
// 言えないことも、合格を餌にせず寒さに隠れず、彼女が自分の言葉で
// 答えられるよう隣に立つための手だった」で選択肢 e204 へ接続した。
// 二つの選択肢が合格を餌にした告白と答えずに済む寒さを引っ込めた
// 後の具体的な手として読めるようになり、confess=1 側 e205「セレナ。
// 俺は、」→e538「あなたが好きです。」→e380「本気で。」→e207
// 「好きです。」→e687「審査抜きで、」→e438「心から好きです。」も
// confess=0 側 e211「……寒くなって」→e608「きましたね、」→e212
// 「……そう、」→e759「ですわね。」→e441「風邪をひきますわ。」も
// 地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e1377', '', '聞かせてください、と言われて、言葉が喉で止まった。好きですと言えば、明日の判定の前に言えば合格をもらえる、という計算に聞こえてしまう。寒くなってきたと言えば、答えずに済む代わりに、終わるのが怖いという彼女の本音を、夜の寒さの後ろに置き去りにしてしまう。どちらも、そのままでは嘘なしではなかった。', 'e1378'],
  ['e1378', '悠太', '好きです、と', 'e1379'],
  ['e1379', '悠太', '言いたいです', 'e1380'],
  ['e1380', '悠太', 'でも、合格を', 'e1381'],
  ['e1381', '悠太', '餌にしたいだけ', 'e1382'],
  ['e1382', '悠太', 'かもしれません', 'e1383'],
  ['e1383', 'セレナ', '私の答えを、', 'e1384', { face: 'sad', char: true }],
  ['e1384', 'セレナ', '合格の餌に', 'e1385', { face: 'sad', char: true }],
  ['e1385', 'セレナ', 'しないで', 'e1386', { face: 'sad', char: true }],
  ['e1386', '悠太', '寒い、は楽です', 'e1387'],
  ['e1387', '悠太', '答えずに', 'e1388'],
  ['e1388', '悠太', '済みますから', 'e1389'],
  ['e1389', 'セレナ', '終わるのが、', 'e1390', { face: 'shy', char: true }],
  ['e1390', 'セレナ', '怖いの。でも、', 'e1391', { face: 'shy', char: true }],
  ['e1391', 'セレナ', '言いたいの', 'e1392', { face: 'shy', char: true }],
  ['e1392', '悠太', '言うなら、', 'e1393'],
  ['e1393', '悠太', '審査抜きで', 'e1394'],
  ['e1394', '悠太', '言います', 'e1395'],
  ['e1395', '悠太', '餌にせず、', 'e1396'],
  ['e1396', '悠太', '嘘なしのまま', 'e1397'],
  ['e1397', '悠太', '黙るなら、', 'e1398'],
  ['e1398', '悠太', '寒さに隠れず、', 'e1399'],
  ['e1399', '悠太', '隣で待ちます', 'e1400'],
  ['e1400', 'セレナ', '告げるか、待つか', 'e1401', { face: 'smile', char: true }],
  ['e1401', 'セレナ', 'どちらも、', 'e1402', { face: 'smile', char: true }],
  ['e1402', 'セレナ', '嘘なしですわね', 'e1403', { face: 'smile', char: true }],
  ['e1403', '', '好きですと告げることも、寒くなってきたと言えないことも、合格を餌にせず寒さに隠れず、彼女が自分の言葉で答えられるよう隣に立つための手だった。月明かりの下で、セレナはまっすぐにこちらを見た。', 'e204'],
];

// 判定ゲート：e235 love>=4 で GOOD e236 / NORMAL e270
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// serious 分岐：e936 serious>=1 で e937 / else e944
const sb = g.scenes.find(x => x.id === 'e936');
if (!sb || !sb.branch || sb.branch.flag !== 'serious' || sb.branch.min !== 1 ||
    sb.branch.then !== 'e937' || sb.branch.else !== 'e944') {
  throw new Error(`e936 branch mismatch: ${JSON.stringify(sb)}`);
}
// 挿入点：e943（セレナ「聞かせてください」→e204）と e950（セレナ
// 「本当のことを」→e204）、e204 の前任はこの2件のみ
for (const [id, frag] of [['e943', '聞かせてください'], ['e950', '本当のことを']]) {
  const a = g.scenes.find(x => x.id === id);
  if (!a || a.jump !== 'e204' || a.choice || a.branch || a.end ||
      a.name !== 'セレナ' || !(a.text || '').includes(frag)) {
    throw new Error(`${id} mismatch: ${JSON.stringify(a)}`);
  }
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'e204') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'e204') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'e204' || n.branch.else === 'e204')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'e204') preds.push(n.id);
});
if (preds.join(',') !== 'e943,e950') {
  throw new Error(`e204 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'e204');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'e205' || m1.choice[1].jump !== 'e211' ||
    !m1.choice[0].set || m1.choice[0].set.love !== 5 || m1.choice[0].set.confess !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.confess !== 0) {
  throw new Error(`e204 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：嘘なし e195/e490、怖い e197/e607/e437、合格 e199/e684/e342/e780、
// 始まり e200/e685/e492/e201/e642/e522、serious 回収 e937/e944、
// confess=1 側 e205/e538/e380/e207/e687/e438、confess=0 側
// e211/e608/e212/e759/e441、回収 e967/e968/e974/e975/e1146/e1147/e1154/e1155
const checks = [
  ['e195', '今日は、嘘なしで話'], ['e490', 'したいの。お願い。'],
  ['e197', '怖いの。'], ['e607', '判定する側なのに'],
  ['e437', 'すごく怖い。'], ['e199', 'あなたを合格に'],
  ['e684', 'したら、'], ['e342', '終わって'], ['e780', 'しまうから。'],
  ['e200', '終わりじゃなく'], ['e685', '、始まり'],
  ['e492', 'です。きっと。'], ['e201', '……始まり、'],
  ['e642', 'にしたいの。'], ['e522', 'わたしは。'],
  ['e937', 'あの日、'], ['e938', '本気ですと'],
  ['e944', 'あの日、'], ['e945', '演技ですよと'],
  ['e205', 'セレナ。俺は、'], ['e538', 'あなたが好きです。'],
  ['e380', '本気で。'], ['e207', '好きです。'],
  ['e687', '審査抜きで、'], ['e438', '心から好きです。'],
  ['e211', '……寒くなって'], ['e608', 'きましたね、'],
  ['e212', '……そう、'], ['e759', 'ですわね。'],
  ['e441', '風邪をひきますわ。'],
  ['e967', 'あの時、'], ['e968', '好きだと'],
  ['e974', 'あの時、'], ['e975', '寒くなってきたと'],
  ['e1146', 'あの日も、'], ['e1147', '好きですと'],
  ['e1154', 'あの日は、'], ['e1155', '寒くなってきたと'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の答えを', '合格の餌に', '餌にしたい', '寒い、は楽', '答えずに', '終わるのが', '言いたいの', '餌にせず', '嘘なしのまま', '寒さに隠れず', '隣で待ちます', '告げるか、待つか', '嘘なしですわね', '合格を餌にせず', '自分の言葉で答え', '答えられるよう']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e943・e950 への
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
const hits = { e943: 0, e950: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e943' || id === 'e950') {
    hits[id]++;
    if (isGood || isNormal) throw new Error(`${id} reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits.e943 || !hits.e950) throw new Error(`anchor unreachable: ${JSON.stringify(hits)}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e943').jump = 'e1377';
g.scenes.find(x => x.id === 'e950').jump = 'e1377';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: e943,e950 -> e1377..e1403 -> e204 (${SCENE.length} new nodes, anchor hits ${JSON.stringify(hits)})`);
