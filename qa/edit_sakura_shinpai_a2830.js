// W2 質的改善：桜編 a253-a841 区間（長地の文なし72ノード）の履行欠落解消。
// 悠太が店の赤字を一人で抱えていた理由を「心配させたくなかったんだ」と
// 言った場面で、心配させたくない気持ちが黙る理由になり、心配するかどうか
// まで俺が決めてしまう帰属が未処理のまま「一人で抱える方が心配なの」
// （a808）へ進んでいた。
// 心配させたくないことを黙る理由にすることにも、心配するかどうかを
// 俺が決めることにもせず、心配も彼女のもののまま聞く選び直し a2830 以降を
// a807 の直後に挿入し、a808 へ接続する。
// 診断（2026-12-30 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の桜編72ノード区間を
// 現行テキストで確認した。区間後半 a828 以降は待つ時間を二人で過ごす軸、
// a812 の約束は二人で現像する軸であるのに対し、ここでは「心配させたく
// ない」の帰属——心配するかどうかを誰が決めるか——という軸が別である
// （新規フレーズは桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a807・a808 へ到達する状態集合が
// 一致すること、変更後に新規場面・a808 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「心配させたくなかった」——俺は、そう言った。だが心配させたくないと言えば、黙る理由になる。心配するかどうかまで、俺が決めてしまうことになる。さくらは、暗室の扉の前で俺を見ていた。'],
  ['さくら', '心配、させて', 'sad'],
  ['悠太', 'させたくないで'],
  ['悠太', '黙る理由にしない'],
  ['さくら', '心配するかは', 'serious'],
  ['さくら', 'わたしの心配', 'serious'],
  ['悠太', 'ああ、そうだな'],
  ['さくら', '心配も、', 'smile'],
  ['さくら', 'わたしのもの', 'smile'],
  ['悠太', '言えない時も'],
  ['悠太', '黙って抱えない'],
  ['さくら', 'うん、それでいい', 'smile'],
];
const START = 2830;

const n807 = g.scenes.find(x => x.id === 'a807');
if (!n807 || n807.name !== '悠太' || !(n807.text || '').includes('なかったんだ') || n807.jump !== 'a808') {
  throw new Error(`a807 mismatch: ${JSON.stringify(n807)}`);
}
const checks = [
  ['a805', '言ってよ'],
  ['a806', '心配させたく'],
  ['a808', '一人で抱える方が'],
  ['a812', '約束だよ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['心配、させて', '黙る理由にしない', '心配するかは', 'わたしの心配', '心配も、', 'わたしのもの', '言えない時も', '黙って抱えない']) {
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
  const hits = { ['a' + START]: new Set(), a807: new Set(), a808: new Set() };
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
if (!sameSet(before.hits.a807, before.hits.a808) || before.hits.a807.size === 0) {
  throw new Error(`a807/a808 states before mismatch: ${[...before.hits.a807]} vs ${[...before.hits.a808]}`);
}

n807.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '心配させたくないことを黙る理由にすることにも、心配するかどうかを俺が決めることにもせず、心配も彼女のもののまま聞くための手だった。さくらは、小さく頷いた。', jump: 'a808' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a807)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a808, before.hits.a808)) {
  throw new Error(`a808 merge mismatch: ${[...after.hits.a808]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a807->a${START}, merge a808; states=${before.hits.a807.size} ${[...before.hits.a807].join(' ')}; ends=${ends.join(',')}`);
