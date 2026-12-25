// W2 質的改善：桜編 a916 todo then 経路（todo=1、GOOD側）の
// 「あの日、藤堂さんを追ってくれたよね。あの人も、ほんとは怯えてた
// んだね。聞いてくれたから、わたし、決められる。ありがとう、悠太」
// への履行欠落解消。藤堂の怯えを知れたことを、彼を許す理由にも、
// 彼女が決めるための免罪符にもせず、怯えは怯えのまま、許すかどうかも
// 彼女が決める選び直し a2679 以降をこの経路だけに挿入し、a1306 へ接続。
// 診断（2026-12-26 06:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合し、a916 then 経路は回収台詞 a917-a923 から合流点 a1306（暗室の
// 棚の前で缶に手を添える場面）へ直行し、「あの人も、ほんとは怯えてた」
// 自体への現在場面の受け取りが無いことを現行テキストで確認した。
// 分岐直前の a1700-a1736 は追った／そばにいたことを決断の理由・成果に
// しない軸、合流直後の a1306 以降は彼女の決断を俺の言葉で決めない軸で、
// ここでは藤堂の怯えの扱い——怯えを知れたことは彼を許す理由でも
// 彼女が決める免罪符でもなく、許すかどうかは彼女が決める——という軸が
// 別であることを確認して対象にした（「怯えてたまま」「許すかは」
// 「免罪符」「怯えは怯え」は桜編に未使用）。
// 対応：a923 の jump を a1306 から新規場面へ付け替え、この経路だけに
// 挿入した（a916 の branch 自体は不変。else 経路は a930 から従来どおり
// 合流）。新規場面では悠太が「怯えてたなら許せると言いたいです」と
// 受け取り直し、さくらが「怯えてたのはあの人。許すかはわたしが決めるの」
// と小さく衝突する。悠太は怯えを知れば決めやすくなると思いたかった逃げを
// 認め、さくらの「追って聞いてくれたのは悠太。でも怯えは怯えのままなの」
// へ「怯えてたままにします。許すかどうかも、さくらが決めてください」と
// 選び直す。さくらは「じゃあ、怯えは怯えのまま、わたし、決められるね」と
// 受ける。地の文で怯えを知れたことを彼を許す理由にも彼女が決める
// 免罪符にもせず a1306 へ接続した。合流直後の缶を開けるかどうかの場面は、
// 藤堂の怯えも許すかどうかも彼女の手に返した上での決断として地続きに
// なった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a923 へ到達する状態が todo>=1 のみ・
// a1306 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a1306 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの日、藤堂さんを追ってくれたよね。あの人も、ほんとは怯えてたんだね。聞いてくれたから、わたし、決められる。ありがとう、悠太」——さくらはそう言った。でもあの人の怯えを知れたことは、あの人を許す理由でも、彼女が決めるための免罪符でもなかった。'],
  ['悠太', '怯えてたなら'],['悠太', '許せると'],['悠太', '言いたいです'],
  ['さくら', '怯えてたのは', 'sad'],['さくら', 'あの人。許すかは', 'sad'],['さくら', 'わたしが決めるの', 'sad'],
  ['悠太', '怯えを知れば'],['悠太', '決めやすく'],['悠太', 'なると、'],['悠太', '思いたかった'],['悠太', 'んです'],
  ['さくら', '追って聞いて', 'serious'],['さくら', 'くれたのは', 'serious'],['さくら', '悠太。でも', 'serious'],['さくら', '怯えは怯えの', 'serious'],['さくら', 'ままなの', 'serious'],
  ['悠太', '怯えてたままに'],['悠太', 'します。許すか'],['悠太', 'どうかも、'],['悠太', 'さくらが'],['悠太', '決めてください'],
];
const TAIL = [
  ['さくら', 'じゃあ、怯えは', 'smile'],['さくら', '怯えのまま、', 'smile'],['さくら', 'わたし、', 'smile'],['さくら', '決められるね', 'smile'],
];
const START = 2679;

const brNode = g.scenes.find(x => x.id === 'a916');
if (!brNode || brNode.branch.flag !== 'todo' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'a917' || brNode.branch.else !== 'a924') {
  throw new Error(`a916 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a923');
if (!tail || tail.name !== 'さくら' || tail.text !== 'ありがとう、悠太' || tail.jump !== 'a1306') {
  throw new Error(`a923 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'a923,a930') {
  throw new Error(`a1306 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a917', '藤堂さんを'],['a919', 'あの人も'],['a920', '怯えてたんだね'],['a1306', '暗室の棚の前で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['怯えてたまま', '許すかは', '免罪符', '怯えは怯え']) {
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
  const hits = { ['a' + START]: new Set(), a923: new Set(), a1306: new Set() };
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
if (before.hits.a923.size === 0 || ![...before.hits.a923].every(sought)) {
  throw new Error(`a923 states before mismatch: ${[...before.hits.a923]}`);
}
if (![...before.hits.a1306].some(sought) || ![...before.hits.a1306].some(s => !sought(s))) {
  throw new Error(`a1306 states before mismatch: ${[...before.hits.a1306]}`);
}

g.scenes.find(x => x.id === 'a923').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日藤堂さんを追ってあの人がほんとは怯えてたことを聞いてきたことを、あの人を許す理由にも、彼女が決めるための免罪符にもせず、彼女が自分の言葉で「じゃあ、怯えは怯えのまま、わたし、決められるね」と言えるよう、追って聞いたことは俺のまま、怯えは怯えのまま、許すかどうかも決めるかどうかも彼女が決めるための手だった。さくらは少し笑って、缶へ手を添えた。', jump: 'a1306' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(sought)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a1306].some(sought) || ![...after.hits.a1306].some(s => !sought(s))) {
  throw new Error(`a1306 merge mismatch: ${[...after.hits.a1306]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a1306').slice().sort();
const expected = predsBefore.filter(id => id !== 'a923').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a1306 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a923->a${START}, merge a1306; ends=${[...after.endsReached].join(',')}`);
