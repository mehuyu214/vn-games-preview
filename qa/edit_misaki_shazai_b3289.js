// W2 質的改善：美咲編 b213-b435 区間（長地の文なし128ノード）の履行欠落解消。
// 相沢が事故の夜を明かし「……卑怯でした。本当に、申し訳ない」（b613・b467）と
// 謝った場面で、謝罪を受け取ることが許したことにも、美咲が許さなければ
// ならない義務にもなる帰属が未処理のまま「それでも、返してくれた」（b227）へ
// 進んでいた。謝罪を受け取ることを許したことにも許す義務にもせず、許すか
// どうかは彼女のままに置く選び直し b3289 以降を b467 の直後に挿入し、b227 へ
// 接続する。
// 診断（2026-12-30 09:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の美咲編128ノード区間を
// 現行テキストで確認した。区間末尾 b435 以降の既存場面 b3263 以降は
// 父に似ていることの帰属、b2594-b2612 は美咲自身が悠太へ謝る謝罪を貸しに
// しない軸であるのに対し、ここでは相沢の謝罪を受け取ることと許すことの
// 区別という軸が別である（新規フレーズは美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b467・b227 へ到達する状態集合が
// 一致すること、変更後に新規場面・b227 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「本当に、申し訳ない」——相沢さんは頭を下げた。美咲さんは責めていないと言った。だが謝罪を受け取ることは、許したことではない。許さなければならない義務でもなかった。彼女は、涙のまま口を開いた。'],
  ['美咲', '謝罪は', 'cry'],
  ['美咲', '受け取ります', 'cry'],
  ['美咲', 'でも、許すとは', 'cry'],
  ['美咲', 'まだ言えません', 'cry'],
  ['美咲', '許さないとも', 'cry'],
  ['美咲', '言いません', 'cry'],
  ['相沢', '……はい'],
  ['美咲', '許すかどうかは', 'serious'],
  ['美咲', 'わたしのままです', 'serious'],
];
const START = 3289;

const n467 = g.scenes.find(x => x.id === 'b467');
if (!n467 || n467.name !== '相沢' || !(n467.text || '').includes('申し訳ない') || n467.jump !== 'b227') {
  throw new Error(`b467 mismatch: ${JSON.stringify(n467)}`);
}
const checks = [
  ['b613', '卑怯でした'],
  ['b754', '責めてません'],
  ['b227', 'それでも'],
  ['b3263', 'よく似ています'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['謝罪は受け取', '許すとは', 'まだ言えません', '許さないとも', '許すかどうか', 'わたしのまま', '許したこと', '義務にもせず']) {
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
  const hits = { ['b' + START]: new Set(), b467: new Set(), b227: new Set() };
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
if (!sameSet(before.hits.b467, before.hits.b227) || before.hits.b467.size === 0) {
  throw new Error(`b467/b227 states before mismatch: ${[...before.hits.b467]} vs ${[...before.hits.b227]}`);
}

n467.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '謝罪を受け取ることを許したことにも、許さなければならない義務にもせず、許すかどうかは彼女のままに置くための言葉だった。相沢さんは、深く頷いた。', jump: 'b227' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b467)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b227, before.hits.b227)) {
  throw new Error(`b227 merge mismatch: ${[...after.hits.b227]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b467->b${START}, merge b227; states=${before.hits.b467.size} ${[...before.hits.b467].join(' ')}; ends=${ends.join(',')}`);
