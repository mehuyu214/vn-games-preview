// W2 質的改善：桜編 a871 press 回収 else 経路（press=0、a879-a885）の
// 「あの時、小さな展示提案してくれたね。中止の代わりに居場所くれたね。
// だから今は、本当のことを言えるの」への履行欠落解消。小展示を提案した
// ことを居場所を渡した証明にも、今言えることを居場所への返礼・言えない日を
// 後退とする完了宣言にもせず、言える日も言えない日も彼女が選んで立つ
// 場所のままである選び直し a2292-a2310 を else 経路だけに挿入し a883 へ接続。
// 診断（2026-12-24 04:46 ラン）：残る未完了は A3b（Android SDK待ち）と W2
// のみ、U 項目は完了済み。前ラン次回候補の a871 press 回収 else 経路では
// さくらが回収台詞を言い切ったまま合流 a1252 へ直行し、受け取りが無かった。
// 「居場所くれた。だから言える」という因果が、提案した側が居場所を渡した
// 証明や、今言えることが返礼・完了宣言になる帰属が言い直されていなかった。
// 切り分け：then 経路 a2273-a2291 が追ったことを見抜いた証明にしない軸、
// 共通場面 a1737-a1773 が話せてることを言わせる理由・鍵にしない軸であるのに
// 対し、ここでは小展示の提案と居場所の帰属——場所は渡されたものではなく
// 彼女が選んで立ったもので、今言えることはその返礼ではないこと——が別軸。
// （「提案したことは」「居場所を渡した」「私の場所で」「選んで立った」は未使用）
// 対応：a882 の jump を a883 から新規場面へ付け替え（a871 branch 不変、
// then 経路は従来どおり a2273-a2291 経由で a876 へ）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞9字以内、ID不変、全員成人・合意あり。
// フラグ付き状態探索で変更前後 a882/a1252 の press 状態と両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2292', '', '「あの時、小さな展示提案してくれたね。中止の代わりに居場所くれたね」——さくらはそう言った。でも小展示を提案したことと、今本当のことを言えることは、同じではないはずだった。', 'a2293'],
  ['a2293', '悠太', '提案したのは', 'a2294'],
  ['a2294', '悠太', '俺ですけど', 'a2295'],
  ['a2295', 'さくら', '居場所くれたから', 'a2296', { face: 'sad', char: true }],
  ['a2296', 'さくら', '言えるの？', 'a2297', { face: 'sad', char: true }],
  ['a2297', '悠太', '渡したと思えば', 'a2298'],
  ['a2298', '悠太', '楽です', 'a2299'],
  ['a2299', 'さくら', 'あの場所は', 'a2300', { face: 'serious', char: true }],
  ['a2300', 'さくら', 'もらったんじゃ', 'a2301', { face: 'serious', char: true }],
  ['a2301', 'さくら', 'ないよ。私が', 'a2302', { face: 'serious', char: true }],
  ['a2302', 'さくら', '選んで立ったの', 'a2303', { face: 'serious', char: true }],
  ['a2303', '悠太', '提案したことは', 'a2304'],
  ['a2304', '悠太', '居場所を渡した', 'a2305'],
  ['a2305', '悠太', '証明にしません', 'a2306'],
  ['a2306', 'さくら', 'じゃあ、言える', 'a2307', { face: 'smile', char: true }],
  ['a2307', 'さくら', '日も言えない', 'a2308', { face: 'smile', char: true }],
  ['a2308', 'さくら', '日も私の場所で', 'a2309', { face: 'smile', char: true }],
  ['a2309', 'さくら', 'いいの', 'a2310', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a871');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'press', min: 1, then: 'a872', else: 'a879' })) {
  throw new Error(`a871 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a882');
if (!tail || tail.name !== 'さくら' || tail.text !== '居場所くれたね' || tail.jump !== 'a883') {
  throw new Error(`a882 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a883').join(',') !== 'a882') {
  throw new Error(`a883 predecessors mismatch: ${JSON.stringify(predsOf('a883'))}`);
}
if (predsOf('a1252').slice().sort().join(',') !== 'a878,a885') {
  throw new Error(`a1252 predecessors mismatch: ${JSON.stringify(predsOf('a1252'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2292) throw new Error(`unexpected id >= a2292: ${n.id}`);
}
const checks = [
  ['a880', '提案してくれたね'],
  ['a883', 'だから今は、'],
  ['a885', '言えるの'],
  ['a1252', '缶は二人の間にあった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['提案したことは', '居場所を渡した', '私の場所で', '選んで立った', '渡したと思えば']) {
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
  const hits = { a2292: new Set(), a882: new Set(), a1252: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a882.size === 0 || ![...before.hits.a882].every(s => s === 'press=0')) {
  throw new Error(`a882 states before mismatch: ${[...before.hits.a882]}`);
}
for (const s of ['press=0', 'press=1']) {
  if (!before.hits.a1252.has(s)) throw new Error(`a1252 states before mismatch: ${[...before.hits.a1252]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a882').jump = 'a2292';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2310', name: '', text: '小さな展示を提案したことを、「だから今は、本当のことを言えるの」で居場所を渡した証明にしたことにも、今言えることを居場所への返礼や言えない日を後退にしたことにもせず、彼女が自分の言葉で「言える日も言えない日も私の場所でいいの」と言えるあの場所がもらったものではなく彼女が選んで立った場所のままであるよう、提案したことを居場所の所有にも、今言えることを返礼の請求にもしないための手だった。さくらは写真に手を添えたまま、改めてこちらを見た。', jump: 'a883' });

const after = explore();
if (![...after.hits.a2292].every(s => s === 'press=0') || after.hits.a2292.size === 0) {
  throw new Error(`a2292 states mismatch: ${[...after.hits.a2292]}`);
}
for (const s of ['press=0', 'press=1']) {
  if (!after.hits.a1252.has(s)) throw new Error(`a1252 merge mismatch: ${[...after.hits.a1252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a883').join(',') !== 'a2310') {
  throw new Error(`a883 predecessors after edit mismatch: ${JSON.stringify(predsOf('a883'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2292-a2310 (${SCENE.length + 1} nodes), a882->a2292, merge a883; ends=${[...after.endsReached].join(',')}`);
