// W2 質的改善：美咲編 b1684 ask 回収 then 経路（ask>=1、b1685-b1693）の
// 「あの雨の夜、傘のこと、聞いてくれたね。あの時も、言えなくて。今日も、
// 言えなかった。傘は、まだここにある。」への履行欠落解消。
// 聞いたことを「言えるはずだった」理由にも、傘がまだここにあることを
// 聞いたことの失敗にもせず、傘はまだここでいいと受ける選び直し
// b2632 以降を then 経路だけに挿入し、b252 へ接続。
// 診断（2026-12-25 01:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// 筆頭の美咲 b1684 ask 回収は、分岐直前に汎用の言う／黙る選び直し
// b2002-b2030 がある一方、回収台詞の後は両経路とも b252
// 「……わたし、五年待って、何も言えなかった」へ直行し、経路ごとの
// 現在場面の受け取りが無かった。既存の選び直しとの切り分け：
// b2002 以降が代わりに言う／見つからないに隠れて黙るの軸、
// b2594 以降（b1560 then）が謝罪を貸し・返済にしない軸、
// b2613 以降（b1560 else）が沈黙を守った功績・貸しにしない軸であるのに
// 対し、ここでは「聞いたのに今日も言えなかった」こと自体——あの夜
// 聞いたことを今日言えるはずだった理由にすることでも、傘がまだここに
// あることを聞いたことの失敗にすることでもなく、傘はまだここでいいと
// 受ける——という軸が別であることを現行テキストで確認して対象にした
// （「聞かなければ」「言えるはず」「失敗にしません」「まだここで」は
// 美咲編に未使用）。
// 対応：b1693 の jump を b252 から新規場面へ付け替え、then 経路だけに
// 挿入した（b1684 の branch 自体は不変。else 経路は b1702 から
// 従来どおり b252 へ合流）。
// 新規場面では悠太が「聞いたのに、言えなかった」と言いかけて、美咲が
// 「聞いたのに、って言わないで」と小さく衝突する。悠太は聞かなければ
// よかったのかと思った逃げを認め、美咲の「聞かれた夜も、今日も、私だよ」
// へ「聞いたことを、言えるはずの理由にしません。傘がまだあることも、
// 失敗にしません」と選び直す。美咲は「じゃあ、傘はまだここでいいの」と
// 受ける。地の文で聞いたことを言えるはずの理由にも傘の残りを失敗にも
// せず b252 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1693 へ到達する状態が ask>=1 のみ・
// b252 へ到達する状態が ask 両型であること、変更後に新規場面へ到達する
// 状態が ask>=1 のみ・b252 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの雨の夜、傘のこと、聞いてくれたね。あの時も、言えなくて。今日も、言えなかった。傘は、まだここにある。」——美咲さんはそう言った。でも聞いた夜と、今日言えなかったことは、理由と結果でつながるものではなかった。'],
  ['悠太', '聞いたのに、'],
  ['悠太', '言えなかった'],
  ['美咲', '聞いたのに、って', 'sad'],
  ['美咲', '言わないで', 'sad'],
  ['悠太', '聞かなければ'],
  ['悠太', 'よかったのかと'],
  ['悠太', '思いました'],
  ['美咲', '聞かれた夜も', 'serious'],
  ['美咲', '今日も、私だよ', 'serious'],
  ['悠太', '聞いたことを'],
  ['悠太', '言えるはずの'],
  ['悠太', '理由にしません'],
  ['悠太', '傘がまだあることも'],
  ['悠太', '失敗にしません'],
];
const TAIL = [
  ['美咲', 'じゃあ、傘は', 'sad'],
  ['美咲', 'まだここで', 'sad'],
  ['美咲', 'いいの', 'sad'],
];
const START = 2632;

const branchNode = g.scenes.find(x => x.id === 'b1684');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ask', min: 1, then: 'b1685', else: 'b1694' })) {
  throw new Error(`b1684 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1693');
if (!tail || tail.name !== '美咲' || tail.text !== 'ここにある。' || tail.jump !== 'b252') {
  throw new Error(`b1693 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b252').slice().sort().join(',') !== 'b1693,b1702') {
  throw new Error(`b252 predecessors mismatch: ${JSON.stringify(predsOf('b252'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1687', '聞いてくれたね'],
  ['b1691', '言えなかった'],
  ['b1692', '傘は、まだ'],
  ['b252', '……わたし、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['聞かなければ', '言えるはず', '失敗にしません', 'まだここで']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['b' + START]: new Set(), b1693: new Set(), b252: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ask=${f.ask || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b1693.size === 0 || ![...before.hits.b1693].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`b1693 states before mismatch: ${[...before.hits.b1693]}`);
}
if (![...before.hits.b252].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.b252].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b252 states before mismatch: ${[...before.hits.b252]}`);
}

g.scenes.find(x => x.id === 'b1693').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの雨の夜に傘のことを聞いたことを、「あの時も、言えなくて。今日も、言えなかった」で今日言えるはずだった理由にせず、傘がまだここにあることを聞いたことの失敗として帳消しにもせず、彼女が自分の言葉で「じゃあ、傘はまだここでいいの」と言える傘がまだここにあるままであるよう、聞いたことを言えるはずの証明にも、傘の残りを失敗の証明にもしないための手だった。美咲さんは傘を抱えたまま、入口の方を見た。', jump: 'b252' });
const after = explore();
const startHits = after.hits['b' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b252].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.b252].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b252 merge mismatch: ${[...after.hits.b252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b252').slice().sort().join(',') !== 'b1702,' + CLOSE) {
  throw new Error(`b252 predecessors after edit mismatch: ${JSON.stringify(predsOf('b252'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1693->b${START}, merge b252; ends=${[...after.endsReached].join(',')}`);
