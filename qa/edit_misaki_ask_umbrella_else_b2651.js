// W2 質的改善：美咲編 b1684 ask 回収 else 経路（ask<1、b1694-b1702）の
// 「あの雨の夜、何も聞かずにいてくれたね。沈黙を、守ってくれた。なのに、
// 私は言えなかった。傘は、まだここにある。」への履行欠落解消。
// 守られたことを「言えるはずだった」条件にも、言えなかったことを
// 守りへの裏切りにも、傘がまだここにあることを罰にもせず、傘は
// 罰じゃなくてここでいいと受ける選び直し b2651 以降を else 経路だけに
// 挿入し、b252 へ接続。
// 診断（2026-12-25 02:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ランで
// b1684 ask 回収 then 経路に対応し、else 経路が残っていた。分岐直前に
// 汎用の言う／黙る選び直し b2002-b2030 がある一方、else 回収台詞の後は
// b252「……わたし、五年待って、何も言えなかった」へ直行し、
// 「なのに」という接続への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：b2002 以降が代わりに言う／見つからないに
// 隠れて黙るの軸、b2613 以降（b1560 else）が沈黙を守った功績・貸しに
// しない軸、b2632 以降（b1684 then）が聞いたことを言えるはずの理由にも
// 傘の残りを失敗にもしない軸であるのに対し、ここでは「守ってくれた。
// なのに言えなかった」こと自体——守られたことを言えるはずだった条件に
// することでも、言えなかったことを守りへの裏切りにすることでも、傘が
// まだここにあることを罰にすることでもなく、傘は罰じゃなくてここで
// いいと受ける——という軸が別であることを現行テキストで確認して
// 対象にした（「なのに、って」「守りが足り」「裏切りにしません」
// 「罰にしません」「罰じゃなくて」は美咲編に未使用）。
// 対応：b1702 の jump を b252 から新規場面へ付け替え、else 経路だけに
// 挿入した（b1684 の branch 自体は不変。then 経路は b2650 から
// 従来どおり b252 へ合流）。
// 新規場面では悠太が「守ったのに、言えなかった」と言いかけて、美咲が
// 「なのに、って言わないで」と小さく衝突する。悠太は守りが足りなかった
// のかと思った逃げを認め、美咲の「守られた夜も、言えない私も、私だよ」
// へ「守られたから言えるはずとしません。言えなかったことも裏切りに
// しません。傘の残りも罰にしません」と選び直す。美咲は「じゃあ、傘は
// 罰じゃなくてここでいいの」と受ける。地の文で守られたことを言える
// はずの条件にも言えなかったことを裏切りにも傘の残りを罰にもせず
// b252 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1702 へ到達する状態が ask<1 のみ・
// b252 へ到達する状態が ask 両型であること、変更後に新規場面へ到達する
// 状態が ask<1 のみ・b252 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの雨の夜、何も聞かずにいてくれたね。沈黙を、守ってくれた。なのに、私は言えなかった。傘は、まだここにある。」——美咲さんはそう言った。でも守られた夜と、言えなかったことは、「なのに」でつながるものではなかった。'],
  ['悠太', '守ったのに、'],
  ['悠太', '言えなかった'],
  ['美咲', 'なのに、って', 'sad'],
  ['美咲', '言わないで', 'sad'],
  ['悠太', '守りが足り'],
  ['悠太', 'なかったのかと'],
  ['悠太', '思いました'],
  ['美咲', '守られた夜も', 'serious'],
  ['美咲', '言えない私も', 'serious'],
  ['美咲', '私だよ', 'serious'],
  ['悠太', '守られたから'],
  ['悠太', '言えるはずと'],
  ['悠太', 'しません'],
  ['悠太', '言えなかったことも'],
  ['悠太', '裏切りにしません'],
  ['悠太', '傘の残りも'],
  ['悠太', '罰にしません'],
];
const TAIL = [
  ['美咲', 'じゃあ、傘は', 'sad'],
  ['美咲', '罰じゃなくて', 'sad'],
  ['美咲', 'ここでいいの', 'sad'],
];
const START = 2651;

const branchNode = g.scenes.find(x => x.id === 'b1684');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ask', min: 1, then: 'b1685', else: 'b1694' })) {
  throw new Error(`b1684 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1702');
if (!tail || tail.name !== '美咲' || tail.text !== 'ここにある。' || tail.jump !== 'b252') {
  throw new Error(`b1702 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b252').slice().sort().join(',') !== 'b1702,b2650') {
  throw new Error(`b252 predecessors mismatch: ${JSON.stringify(predsOf('b252'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1696', 'いてくれたね'],
  ['b1698', '守ってくれた'],
  ['b1700', '言えなかった'],
  ['b1701', '傘は、まだ'],
  ['b252', '……わたし、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['なのに、って', '守りが足り', '裏切りにしません', '罰にしません', '罰じゃなくて']) {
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
  const hits = { ['b' + START]: new Set(), b1702: new Set(), b252: new Set() };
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
if (before.hits.b1702.size === 0 || ![...before.hits.b1702].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`b1702 states before mismatch: ${[...before.hits.b1702]}`);
}
if (![...before.hits.b252].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.b252].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b252 states before mismatch: ${[...before.hits.b252]}`);
}

g.scenes.find(x => x.id === 'b1702').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの雨の夜に何も聞かず沈黙を守ったことを、「なのに、私は言えなかった。傘は、まだここにある」で守られたから言えるはずだった条件にせず、言えなかったことを守りへの裏切りとして帳消しにもせず、彼女が自分の言葉で「じゃあ、傘は罰じゃなくてここでいいの」と言える傘がまだここにあるままであるよう、守られたことを言えるはずの証明にも、言えなかったことを裏切りの証明にも、傘の残りを罰の証明にもしないための手だった。美咲さんは傘を抱えたまま、入口の方を見た。', jump: 'b252' });
const after = explore();
const startHits = after.hits['b' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b252].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.b252].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b252 merge mismatch: ${[...after.hits.b252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b252').slice().sort().join(',') !== 'b2650,' + CLOSE) {
  throw new Error(`b252 predecessors after edit mismatch: ${JSON.stringify(predsOf('b252'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1702->b${START}, merge b252; ends=${[...after.endsReached].join(',')}`);
