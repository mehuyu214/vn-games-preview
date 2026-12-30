// W2 質的改善：桜編 a148-a619 区間（長地の文なし44ノード）の履行欠落解消。
// 駅で会った日をさくらは「偶然、だよ」と言い、悠太は内心で
// 「平らじゃない。柔らかい嘘だ」と気づくが、そのまま星の場面へ進み、
// 気づかないふりをして聞こえなかったことにするのか、問い詰めて
// 言えない理由ごと取り上げるのかへの受け取りが無かった。
// 気づいたまま、今日は聞かない選び直し a2869 以降を a584 の直後に
// 挿入し、a160 へ接続する。
// 診断（2026-12-30 16:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の
// 桜編44ノード区間を現行テキストで確認した（新規フレーズは桜編に
// 未使用であることを機械確認）。直前の a2129 以降は缶と震える手の軸、
// 区間冒頭は祖父のフィルムの約束の軸であり、駅の「偶然」の軸とは別。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a584・a160 へ到達する状態集合が
// 一致すること、変更後に新規場面・a160 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「偶然、だよ」――平らじゃない声だった。気づかないふりをすれば楽だが、それは聞こえなかったことにする嘘になる。問い詰めれば、言えない理由ごと彼女から取り上げる。'],
  ['悠太', '今のは、'],
  ['悠太', '気づいた'],
  ['さくら', '……うん'],
  ['悠太', 'でも、'],
  ['悠太', '今日は、聞かない'],
  ['さくら', 'ありがとう'],
  ['さくら', '言える日に、'],
  ['さくら', '言うね'],
  ['悠太', 'うん'],
  ['悠太', '気づいたまま、'],
  ['悠太', '待ってる'],
  ['さくら', 'それで、'],
  ['さくら', 'いいの'],
];
const START = 2869;

const n547 = g.scenes.find(x => x.id === 'a584');
if (!n547 || n547.name !== '悠太' || !(n547.text || '').includes('何かあるのか') || n547.jump !== 'a160') {
  throw new Error(`a584 mismatch: ${JSON.stringify(n547)}`);
}
const checks = [
  ['a755', '偶然、だよ'],
  ['a394', '柔らかい嘘だ'],
  ['a160', '星、出てきた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['気づいたまま', '気づかないふり', '平らじゃない声', '取り上げ', '今日は、聞かない', '言えない理由']) {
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
  const hits = { ['a' + START]: new Set(), a584: new Set(), a160: new Set() };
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
if (!sameSet(before.hits.a584, before.hits.a160) || before.hits.a584.size === 0) {
  throw new Error(`a584/a160 states before mismatch: ${[...before.hits.a584]} vs ${[...before.hits.a160]}`);
}

n547.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '気づかないふりにも、問い詰めることにもせず、気づいたまま今日は聞かないことにした。星が、静かに増えていた。', jump: 'a160' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a584)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a160, before.hits.a160)) {
  throw new Error(`a160 merge mismatch: ${[...after.hits.a160]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a584->a${START}, merge a160; states=${before.hits.a584.size} ${[...before.hits.a584].join(' ')}; ends=${ends.join(',')}`);
