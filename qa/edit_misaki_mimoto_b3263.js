// W2 質的改善：美咲編 b218 区間（手紙を渡し相沢と別れる127ノードの
// 区間）の履行欠落解消。
// 相沢の「お父さんに、よく似ています。目元が」という言葉に対し、
// 美咲は何も受け取らないまま相沢の「……どうか、お元気で」へ進んで
// いた。似ていると言われることを父の代わりに生きる義務にも、
// 似ていることを否定して父を遠ざけることにもせず、似た目元のまま
// 自分の雨を見る選び直し b3263 以降を b435 の直後に挿入し、
// b1395 へ接続する。
// 診断（2026-12-30 02:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の美咲編
// b218 区間を現行テキストで確認した。区間直後の b1944-b1971 は
// 終わりを手柄にしない軸であるのに対し、ここでは似ていることの
// 帰属——父に似た目元をどう持つか——という軸が別である
// （新規フレーズは美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b435・b1395 へ到達する状態集合が
// 一致すること、変更後に新規場面・b1395 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「お父さんに、よく似ています。目元が」——相沢さんは、そう言った。美咲さんは黙った。似ていると言われることは、父の代わりに立たされることにも、父から遠ざかる理由にもなり得た。彼女は、新しい傘を抱えたまま、顔を上げた。'],
  ['美咲', '目元が、似てますか', 'cry'],
  ['相沢', 'ええ、とても'],
  ['美咲', '似ているまま、', 'serious'],
  ['美咲', 'わたしでいます', 'serious'],
  ['相沢', '……ああ'],
  ['美咲', '父の代わりじゃ', 'serious'],
  ['美咲', 'ありません', 'serious'],
  ['美咲', '似た目元で、', 'smile'],
  ['美咲', '自分の雨を', 'smile'],
  ['美咲', '見ます', 'smile'],
  ['相沢', 'それが、いい'],
];
const START = 3263;

const n435 = g.scenes.find(x => x.id === 'b435');
if (!n435 || n435.name !== '相沢' || !(n435.text || '').includes('目元が') || n435.jump !== 'b1395') {
  throw new Error(`b435 mismatch: ${JSON.stringify(n435)}`);
}
const checks = [
  ['b714', 'よく似ています'],
  ['b1395', 'どうか、'],
  ['b1005', 'お元気で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['父の代わり', '似た目元', '自分の雨', '似ているまま', 'わたしでいます', '目元が、似て', 'それが、いい']) {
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
  const hits = { ['b' + START]: new Set(), b435: new Set(), b1395: new Set() };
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
if (!sameSet(before.hits.b435, before.hits.b1395) || before.hits.b435.size === 0) {
  throw new Error(`b435/b1395 states before mismatch: ${[...before.hits.b435]} vs ${[...before.hits.b1395]}`);
}

n435.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '似ていると言われることを父の代わりに生きる義務にも、似ていることを否定して父を遠ざけることにもせず、似た目元のまま自分の雨を見るための手だった。相沢さんは、静かに頷いた。', jump: 'b1395' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b435)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b1395, before.hits.b1395)) {
  throw new Error(`b1395 merge mismatch: ${[...after.hits.b1395]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b435->b${START}, merge b1395; states=${before.hits.b435.size} ${[...before.hits.b435].join(' ')}; ends=${ends.join(',')}`);
