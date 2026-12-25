// W2 質的改善：桜編 a916 todo else 経路（todo=0、GOOD側）の
// 「あの日、そばにいてくれたよね。隣が俺の場所だって言ってくれた。
// だから、わたし自分で決められる。ありがとう、悠太」への履行欠落解消。
// 「隣が俺の場所」と言ったことを、隣にいられる権利にも、彼女の隣を
// 俺のものにする所有にもせず、隣は隣のまま、隣にいていいかも彼女が
// 決める選び直し a2706 以降をこの経路だけに挿入し、a1306 へ接続。
// 診断（2026-12-26 07:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の
// a916 else 経路は回収台詞 a924-a930 から合流点 a1306（暗室の棚の前で
// 缶に手を添える場面）へ直行し、「隣が俺の場所だって言ってくれた」自体への
// 現在場面の受け取りが無いことを現行テキストで確認した。
// 分岐直前の a1700-a1736 は追った／そばにいたことを決断の理由・成果に
// しない軸、then 経路の a2679-a2705 は藤堂の怯えを許す理由・免罪符に
// しない軸、合流直後の a1306 以降は彼女の決断を俺の言葉で決めない軸で、
// ここでは隣の所有——「俺の場所」と言ったことは隣にいられる権利ではなく、
// 隣は彼女の隣のまま——という軸が別であることを確認して対象にした
// （「隣は隣」「わたしの隣」「隣のまま」「権利になる」「場所にしないで」
// 「自分で決めるね」は桜編に未使用）。
// 対応：a930 の jump を a1306 から新規場面へ付け替え、この経路だけに
// 挿入した（a916 の branch 自体は不変。then 経路は a2705 から従来どおり
// 合流）。新規場面では悠太が「隣が俺の場所でよかったと言いたいです」と
// 受け取り直し、さくらが「隣はわたしの隣。場所にしないで」と小さく
// 衝突する。悠太は場所だと言えば隣にいられる権利になると思いたかった
// 逃げを認め、さくらの「そばにいてくれたのは悠太。でも隣は隣のままなの」
// へ「隣は隣のままにします。隣にいていいかも、さくらが決めてください」と
// 選び直す。さくらは「じゃあ、隣は隣のまま、わたし、自分で決めるね」と
// 受ける。地の文で「俺の場所」と言ったことを隣にいられる権利にも彼女の
// 隣を俺のものにする所有にもせず a1306 へ接続した。合流直後の缶を
// 開けるかどうかの場面は、隣も決めることも彼女の手に返した上での決断と
// して地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a930 へ到達する状態が todo=0 のみ・
// a1306 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a1306 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの日、そばにいてくれたよね。隣が俺の場所だって言ってくれた。だから、わたし自分で決められる。ありがとう、悠太」——さくらはそう言った。でも「俺の場所」と言ったことは、隣にいられる権利でも、彼女の隣を俺のものにすることでもなかった。'],
  ['悠太', '隣が俺の場所で'],['悠太', 'よかったと'],['悠太', '言いたいです'],
  ['さくら', '隣はわたしの隣。', 'sad'],['さくら', '場所にしないで', 'sad'],
  ['悠太', '場所だと言えば'],['悠太', '隣にいられる'],['悠太', '権利になると'],['悠太', '思いたかった'],['悠太', 'んです'],
  ['さくら', 'そばにいて', 'serious'],['さくら', 'くれたのは', 'serious'],['さくら', '悠太。でも', 'serious'],['さくら', '隣は隣の', 'serious'],['さくら', 'ままなの', 'serious'],
  ['悠太', '隣は隣のままに'],['悠太', 'します。隣に'],['悠太', 'いていいかも'],['悠太', 'さくらが'],['悠太', '決めてください'],
];
const TAIL = [
  ['さくら', 'じゃあ、隣は', 'smile'],['さくら', '隣のまま、', 'smile'],['さくら', 'わたし、', 'smile'],['さくら', '自分で決めるね', 'smile'],
];
const START = 2706;

const brNode = g.scenes.find(x => x.id === 'a916');
if (!brNode || brNode.branch.flag !== 'todo' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'a917' || brNode.branch.else !== 'a924') {
  throw new Error(`a916 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a930');
if (!tail || tail.name !== 'さくら' || tail.text !== 'ありがとう、悠太' || tail.jump !== 'a1306') {
  throw new Error(`a930 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a1306').slice().sort();
if (predsBefore.join(',') !== 'a2705,a930') {
  throw new Error(`a1306 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a924', 'そばに'],['a926', '隣が俺の場所'],['a929', '自分で決められる'],['a1306', '暗室の棚の前で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['隣は隣', 'わたしの隣', '隣のまま', '権利になる', '場所にしないで', '自分で決めるね']) {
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
  const hits = { ['a' + START]: new Set(), a930: new Set(), a1306: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`todo=${f.todo || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.a930.size === 0 || ![...before.hits.a930].every(s => !sought(s))) {
  throw new Error(`a930 states before mismatch: ${[...before.hits.a930]}`);
}
if (![...before.hits.a1306].some(sought) || ![...before.hits.a1306].some(s => !sought(s))) {
  throw new Error(`a1306 states before mismatch: ${[...before.hits.a1306]}`);
}

g.scenes.find(x => x.id === 'a930').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日そばにいて隣が俺の場所だと言ったことを、隣にいられる権利にも、彼女の隣を俺のものにする所有にもせず、彼女が自分の言葉で「じゃあ、隣は隣のまま、わたし、自分で決めるね」と言えるよう、そばにいたことは俺のまま、隣は隣のまま、隣にいていいかも決めるかどうかも彼女が決めるための手だった。さくらは少し笑って、缶へ手を添えた。', jump: 'a1306' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(s => !sought(s))) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a1306].some(sought) || ![...after.hits.a1306].some(s => !sought(s))) {
  throw new Error(`a1306 merge mismatch: ${[...after.hits.a1306]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a1306').slice().sort();
const expected = predsBefore.filter(id => id !== 'a930').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a1306 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a930->a${START}, merge a1306; ends=${[...after.endsReached].join(',')}`);
