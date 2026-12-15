// W2 質的改善：桜編 後半（a648→選択肢 a232 の直前）に、
// 肩を軽くしたいだけの返却と終わらせずに済む保管への
// すれ違いと、藤堂家へ返す／館に保管し二人で守ることの
// 選び直し a1277-a1305 を挿入する
// 診断（2026-12-16 05:46 ラン、現行テキスト照合）：桜編レビュー
// E1 は「告白後に物語的な対立が皆無」、E2 は「すれ違いは全編を通じて
// 一度もない」と指摘する。現行テキストは祖父のフィルムと藤堂の
// 怯えの筋に置き換わっており、その後半の山場候補としてフィルムの
// 行き先を決める場面を再照合した。さくらが「フィルムは、どうし
// ますか」（a224-a666）と聞き、藤堂が「……皆さんで、決めて
// ください。私はもう、怯えるのをやめます」（a225-a590）と置き、
// todo 回収 a1070-a1077「あの日、藤堂さんを追ってくれた。真意を、
// 聞いてくれたの。あの人の怯えも、知れたの。だから、今日を
// 迎えられたの」と店主のコーヒーの喜劇（a226-a648）を経た直後に、
// 選択肢 a232「フィルムは藤堂家へ返す／館に保管し、二人で守る」
// へ直行していた。藤堂家へ返すことが、さくらが守り続けた宝を
// 手放させ、彼女の肩を軽くしたいだけの気持ちと紙一重であることも、
// 館に保管することが、終わらせずに済む楽さの代わりに藤堂の決意を
// 二人で抱えたまま置き去りにすることと表裏であることも描かれず、
// 選択が託すか守るかに見えた。回収 a902-a908「フィルム、返して
// よかったね。藤堂さんの家で大事にされる。おじいちゃんもきっと
// 喜ぶ。だから言える」／a909-a915「フィルム、ここで守っていこう。
// 金庫の鍵は二人で持とう。おじいちゃんもきっと喜ぶ。だから言える」、
// 後段 a1025-a1031「フィルムは、藤堂家へ返したよね。あちらの家で、
// 大事にされてる。真実も、幸せも、守られてるの」／a1032-a1038
// 「フィルムは、館の金庫にあるの。二人で守ってる。鍵は、二人で
// 持ってる。灯里にも、いつか話せる日が来るの」も、返すことと
// 保管することがどちらも彼女の宝を軽くせず抱え込まず祖父の真実を
// 託すための手だと選び直した場面を経ないため根拠が薄かった
// （「私の宝を」「軽くしないで」「肩を軽く」「置くのは楽」
// 「終わらせずに」「手放すのは」「抱えるのも違う」「宝のまま」
// 「抱え込まず」「返すか、守るか」「宝を軽くせず」「真実を託す」は
// 現行テキストに 0 件）。対応：a648 の直後・選択肢 a232 の直前に
// 同じ店内の続きとして挿入した。悠太は「返したい、です。でも、
// 肩を軽くしたいだけかも」と肩を軽くしたいだけの気持ちを口に
// するが、さくらは「私の宝を、軽くしないで」と小さく衝突する。
// 悠太は「置くのは楽です。終わらせずに済むから」と逃げの正体を
// 認め、さくらは「手放すのは怖いよ。でも、抱えるのも違うの」と
// 本音を口にする。悠太は「返すなら、藤堂さんの前で一緒に。宝の
// まま渡します。置くなら、鍵は二人で。抱え込まず、守ります」と
// 向き合い方を選び直し、さくらは「返すか、守るか。どちらも、
// おじいちゃんの宝だね」と受けて、地の文「フィルムを藤堂家へ
// 返すことも、館に保管し二人で守ることも、彼女の宝を軽くせず
// 抱え込まず、祖父の真実を託すための手だった」で選択肢 a232 へ
// 接続した。二つの選択肢が肩を軽くしたいだけの返却と終わらせずに
// 済む保管を引っ込めた後の具体的な手として読めるようになり、
// film=1 側 a233「ありがとう」→a715「ございます」→a234「おじい
// ちゃんも、喜ぶと思う」→a235「守る役目は、今日で終わりだな」→
// a236「肩が、軽いや」も film=0 側 a237「館の金庫が、一番安全だ」
// →a238「じゃあ、ここに。鍵は二人で」→a239「守り番は、二人で
// 交代だな」→a240「二人なら、重くない」も地続きになった。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1277', '', '笑いが収まると、フィルムの缶が静かに光っていた。藤堂家へ返せば、さくらが守り続けた宝を手放すことになる。館に置けば、藤堂の「怯えるのをやめます」という決意を、二人で抱えたまま置き去りにしてしまう。どちらも、そのままでは託すことにはならなかった。', 'a1278'],
  ['a1278', '悠太', '返したい、です', 'a1279'],
  ['a1279', '悠太', 'でも、肩を', 'a1280'],
  ['a1280', '悠太', '軽くしたい', 'a1281'],
  ['a1281', '悠太', 'だけかも', 'a1282'],
  ['a1282', '悠太', 'しれません', 'a1283'],
  ['a1283', 'さくら', '私の宝を、', 'a1284', { face: 'sad', char: true }],
  ['a1284', 'さくら', '軽くしないで', 'a1285', { face: 'sad', char: true }],
  ['a1285', '悠太', '置くのは楽です', 'a1286'],
  ['a1286', '悠太', '終わらせずに', 'a1287'],
  ['a1287', '悠太', '済むから', 'a1288'],
  ['a1288', 'さくら', '手放すのは', 'a1289', { face: 'shy', char: true }],
  ['a1289', 'さくら', '怖いよ', 'a1290', { face: 'shy', char: true }],
  ['a1290', 'さくら', 'でも、抱える', 'a1291', { face: 'shy', char: true }],
  ['a1291', 'さくら', 'のも違うの', 'a1292', { face: 'shy', char: true }],
  ['a1292', '悠太', '返すなら、', 'a1293'],
  ['a1293', '悠太', '藤堂さんの', 'a1294'],
  ['a1294', '悠太', '前で一緒に', 'a1295'],
  ['a1295', '悠太', '宝のまま', 'a1296'],
  ['a1296', '悠太', '渡します', 'a1297'],
  ['a1297', '悠太', '置くなら、', 'a1298'],
  ['a1298', '悠太', '鍵は二人で', 'a1299'],
  ['a1299', '悠太', '抱え込まず、', 'a1300'],
  ['a1300', '悠太', '守ります', 'a1301'],
  ['a1301', 'さくら', '返すか、守るか', 'a1302', { face: 'smile', char: true }],
  ['a1302', 'さくら', 'どちらも、', 'a1303', { face: 'smile', char: true }],
  ['a1303', 'さくら', 'おじいちゃんの', 'a1304', { face: 'smile', char: true }],
  ['a1304', 'さくら', '宝だね', 'a1305', { face: 'smile', char: true }],
  ['a1305', '', 'フィルムを藤堂家へ返すことも、館に保管し二人で守ることも、彼女の宝を軽くせず抱え込まず、祖父の真実を託すための手だった。さくらは缶にそっと手を添えた。', 'a232'],
];

// 判定ゲート：a207 trust>=2 で GOOD a208 / NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：a648（悠太「なってきた）」→a232）、a232 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'a648');
if (!anchor || anchor.jump !== 'a232' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || !(anchor.text || '').includes('なってきた')) {
  throw new Error(`a648 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'a232') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'a232') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'a232' || n.branch.else === 'a232')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'a232') preds.push(n.id);
});
if (preds.join(',') !== 'a648') {
  throw new Error(`a232 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'a232');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'a233' || m1.choice[1].jump !== 'a237' ||
    !m1.choice[0].set || m1.choice[0].set.film !== 1 ||
    !m1.choice[1].set || m1.choice[1].set.film !== 0) {
  throw new Error(`a232 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：どうしますか a224/a666、決めてください a225/a519、
// 怯えるのをやめます a358/a590、todo 回収 a1070、film=1 側
// a233/a234/a235/a236、film=0 側 a237/a238/a239/a240、
// 回収 a902/a909/a1025/a1032
const checks = [
  ['a224', 'フィルムは、'], ['a666', 'どうしますか'],
  ['a225', '……皆さんで、'], ['a519', '決めてください'],
  ['a358', '私はもう、怯える'], ['a590', 'のをやめます'],
  ['a1070', 'あの日、藤堂さんを'],
  ['a233', 'ありがとう'], ['a234', 'おじいちゃんも、'],
  ['a235', '守る役目は、'], ['a716', '肩が、軽いや'],
  ['a237', '館の金庫が、'], ['a717', '一番安全だ'],
  ['a238', 'じゃあ、ここに'], ['a239', '守り番は、'],
  ['a668', '重くない'],
  ['a902', 'フィルム、返して'], ['a909', 'フィルム、ここで'],
  ['a1025', 'フィルムは、'], ['a1032', 'フィルムは、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の宝を', '軽くしないで', '肩を軽く', '置くのは楽', '終わらせずに', '手放すのは', '抱えるのも違う', '宝のまま', '抱え込まず', '返すか、守るか', '宝を軽くせず', '真実を託す']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a648 への
// 全到達状態が GOOD ゲート通過後（a208 通過・a277 未通過）であること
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
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a648') {
    hits++;
    if (!isGood || isNormal) throw new Error(`a648 reached off GOOD path: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor a648 unreachable');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a648').jump = 'a1277';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a648 -> a1277..a1305 -> a232 (${SCENE.length} new nodes, anchor hits ${hits})`);
