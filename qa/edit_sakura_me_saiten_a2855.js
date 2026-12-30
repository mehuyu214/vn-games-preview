// W2 質的改善：桜編 a85-a399 区間（長地の文なし44ノード）の履行欠落解消。
// さくらが祖父の「あの子は目がいい」を伝え、悠太は内心で
// 「今の俺はどうだ」と問うが、そのまま個展中止の場面へ進み、
// 昔の言葉を今の合格証にすること、さくらに今の目を採点させることへの
// 受け取りが無かった。今の目は今の俺のままにする選び直し a2855 以降を
// a399 の直後に挿入し、a102 へ接続する。
// 診断（2026-12-30 15:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の
// 桜編44ノード区間を現行テキストで確認した（新規フレーズは桜編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a399・a102 へ到達する状態集合が
// 一致すること、変更後に新規場面・a102 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの子は目がいい」――その言葉を、今の俺の合格証にしたくなった。さくらに「今の俺はどうだ」と採点させれば、彼女の目まで借りてしまう。'],
  ['悠太', '採点は、'],
  ['悠太', 'してもらわない'],
  ['さくら', 'え？'],
  ['さくら', 'おじいちゃんの？'],
  ['悠太', '今の目は、'],
  ['悠太', '俺の目だ'],
  ['さくら', 'うん'],
  ['さくら', 'その目で、'],
  ['さくら', '見てて'],
  ['悠太', '見てる'],
  ['さくら', 'それで、'],
  ['さくら', 'いいの'],
];
const START = 2855;

const n547 = g.scenes.find(x => x.id === 'a399');
if (!n547 || n547.name !== '悠太' || !(n547.text || '').includes('今の俺はどうだ') || n547.jump !== 'a102') {
  throw new Error(`a399 mismatch: ${JSON.stringify(n547)}`);
}
const checks = [
  ['a100', 'おじいちゃん、悠太'],
  ['a677', '目がいい'],
  ['a102', '個展まで三日'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['採点', '合格証', '今の目は', 'その目で', '昔の言葉', 'してもらわない']) {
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
  const hits = { ['a' + START]: new Set(), a399: new Set(), a102: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (!sameSet(before.hits.a399, before.hits.a102) || before.hits.a399.size === 0) {
  throw new Error(`a399/a102 states before mismatch: ${[...before.hits.a399]} vs ${[...before.hits.a102]}`);
}

n547.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '昔の言葉を今の合格証にも、さくらに採点させる理由にもせず、今の目は今の俺のままにした。個展まで三日という夕方が、静かに近づいていた。', jump: 'a102' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a399)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a102, before.hits.a102)) {
  throw new Error(`a102 merge mismatch: ${[...after.hits.a102]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a399->a${START}, merge a102; states=${before.hits.a399.size} ${[...before.hits.a399].join(' ')}; ends=${ends.join(',')}`);
