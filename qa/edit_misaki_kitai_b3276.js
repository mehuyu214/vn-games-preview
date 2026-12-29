// W2 質的改善：美咲編 b72 区間（相沢が来なかった雨の夜から傘の
// 由来を語る116ノードの区間）の履行欠落解消。
// 美咲の「期待したわたしが、馬鹿みたい」に対し、悠太は受け取らない
// まま傘の話へ進んでいた。期待したことを馬鹿にすることにも、
// 来なかったことを期待の間違いの証拠にすることにもせず、
// 来なかった夜は来なかった夜のまま聞く選び直し b3276 以降を
// b405 の直後に挿入し、b94 へ接続する。
// 診断（2026-12-30 04:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の美咲編
// b72 区間を現行テキストで確認した。区間直後の藤井入店や、後段の
// 傘を返す順番・証明の軸（b3092／b2112）とは別に、ここでは
// 期待したことの帰属——来なかった事実が期待の真偽を決めるのか
// ——という軸が別である（新規フレーズは美咲編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b405・b94 へ到達する状態集合が
// 一致すること、変更後に新規場面・b94 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「期待したわたしが、馬鹿みたい」——美咲は、さっきそう言った。来なかった雨の夜は、期待したことの間違いを証明する材料にも、期待を捨てれば傷つかないという教訓にもできた。彼女は入口を見たまま、静かに息を吐いた。'],
  ['悠太', '期待した自分を'],
  ['悠太', '馬鹿にしないで'],
  ['美咲', '来なかったのに', 'sad'],
  ['悠太', '来なかったことは'],
  ['悠太', '期待の間違いじゃ'],
  ['悠太', 'ありません'],
  ['美咲', 'じゃあ、何なの', 'sad'],
  ['悠太', '来なかった夜は'],
  ['悠太', '来なかった夜のまま'],
  ['悠太', '聞きます'],
  ['美咲', 'うん、それがいい', 'smile'],
];
const START = 3276;

const n405 = g.scenes.find(x => x.id === 'b405');
if (!n405 || n405.name !== '美咲' || !(n405.text || '').includes('返せてないのに') || n405.jump !== 'b94') {
  throw new Error(`b405 mismatch: ${JSON.stringify(n405)}`);
}
const checks = [
  ['b1021', '馬鹿みたい'],
  ['b94', '自動ドアが鳴った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['期待した自分', '馬鹿にしない', '来なかった夜', '期待の間違い', '来なかったのに', 'じゃあ、何なの', 'うん、それがいい']) {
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
  const hits = { ['b' + START]: new Set(), b405: new Set(), b94: new Set() };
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
if (!sameSet(before.hits.b405, before.hits.b94) || before.hits.b405.size === 0) {
  throw new Error(`b405/b94 states before mismatch: ${[...before.hits.b405]} vs ${[...before.hits.b94]}`);
}

n405.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '期待したことを馬鹿にせず、来なかったことを期待の間違いの証拠にもせず、来なかった夜は来なかった夜のまま聞くための手だった。美咲は、静かに頷いた。', jump: 'b94' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b405)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b94, before.hits.b94)) {
  throw new Error(`b94 merge mismatch: ${[...after.hits.b94]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b405->b${START}, merge b94; states=${before.hits.b405.size} ${[...before.hits.b405].join(' ')}; ends=${ends.join(',')}`);
