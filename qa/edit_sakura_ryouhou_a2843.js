// W2 質的改善：桜編 a66-a547 区間（長地の文なし44ノード）の履行欠落解消。
// 個展のメイン写真を公園の桜か駅の時計台かで迷うさくらへ悠太が
// 「両方、撮り直せばいい」と返し、さくらは「迷ったら両方、って言うんだよね」
// と受けるが、そのまま公園の場面へ進み、両方撮ることとメインに一枚を
// 選ぶことは別であること、迷いを両方で消して選ぶ苦しさごと肩代わり
// しないことの受け取りが無かった。メインを選ぶのはさくらのままにする
// 選び直し a2843 以降を a547 の直後に挿入し、a84 へ接続する。
// 診断（2026-12-30 14:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の桜編44ノード区間を現行
// テキストで確認した（新規フレーズは桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a547・a84 へ到達する状態集合が
// 一致すること、変更後に新規場面・a84 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「迷ったら両方」――昔からそう言ってきた。けれど両方撮ることと、メインに一枚を選ぶことは別だった。両方で迷いを消せば、選ぶ苦しさごと肩代わりしてしまう。'],
  ['悠太', '両方、撮ろう'],
  ['悠太', 'でも、メインは'],
  ['悠太', 'さくらが選ぶ'],
  ['さくら', '……うん'],
  ['さくら', '迷うのも、'],
  ['さくら', 'わたしの仕事'],
  ['悠太', '隣で、'],
  ['悠太', '見てる'],
  ['さくら', 'それで、'],
  ['さくら', 'いいの'],
];
const START = 2843;

const n547 = g.scenes.find(x => x.id === 'a547');
if (!n547 || n547.name !== 'さくら' || !(n547.text || '').includes('って言うんだよね') || n547.jump !== 'a84') {
  throw new Error(`a547 mismatch: ${JSON.stringify(n547)}`);
}
const checks = [
  ['a81', '個展のメイン'],
  ['a82', '両方、撮り'],
  ['a362', '迷ったら両方'],
  ['a84', '公園は昼の光'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['迷いを消', '肩代わり', 'わたしの仕事', '選ぶことの', 'メインを選ぶ', '両方撮る', '迷うのも']) {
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
  const hits = { ['a' + START]: new Set(), a547: new Set(), a84: new Set() };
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
if (!sameSet(before.hits.a547, before.hits.a84) || before.hits.a547.size === 0) {
  throw new Error(`a547/a84 states before mismatch: ${[...before.hits.a547]} vs ${[...before.hits.a84]}`);
}

n547.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '両方撮ることを迷いへの答えにも、選ぶことの肩代わりにもせず、メインを選ぶのはさくらのままにした。公園の桜は、昼の光の中で待っていた。', jump: 'a84' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a547)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a84, before.hits.a84)) {
  throw new Error(`a84 merge mismatch: ${[...after.hits.a84]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a547->a${START}, merge a84; states=${before.hits.a547.size} ${[...before.hits.a547].join(' ')}; ends=${ends.join(',')}`);
