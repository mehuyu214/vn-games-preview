// W2 質的改善：凛編 c172 区間（発表・質疑から教授の言葉まで109ノード）の
// 履行欠落解消。小野寺が「私のミスなんです」と告白し、凛が
// 「やめなさい」と止めようとした場面で、責任を全部自分に引き受ける
// 庇い方と小野寺自身の言葉の帰属が未処理のまま真壁の反応へ進んでいた。
// 庇うことを彼女を黙らせることにも、言ったまま聞くことを突き放す
// ことにもせず、言ったまま聞いたままにする選び直し c3474 以降を
// c647 の直後に挿入し、c185 へ接続する。
// 診断（2026-12-30 05:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の凛編
// c172 区間を現行テキストで確認した。区間末尾の c3459-c3473 は
// 知っていたまま黙っていたことの帰属、直後の c2126 以降は勝ちの
// 分け前の軸であるのに対し、ここでは庇うことの帰属——責任を全部
// 引き受けることが相手の言葉を消すのか——という軸が別である
// （新規フレーズは凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c647・c185 へ到達する状態集合が
// 一致すること、変更後に新規場面・c185 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「私のミスなんです」——小野寺は、そう言った。凛は「やめなさい」と止めようとした。責任を全部、私に引き受ければ彼女は黙る。だが庇うことは彼女を黙らせることにも、言ったまま聞くことは突き放すことにもできた。凛は、震える小野寺を見たまま、静かに息を吐いた。'],
  ['凛', '止めようとしたの', 'sad'],
  ['悠太', '庇うのは'],
  ['悠太', '黙らせることじゃ'],
  ['悠太', 'ありません'],
  ['凛', '言ったままじゃ', 'sad'],
  ['凛', '突き放すみたいで', 'sad'],
  ['悠太', '言ったまま'],
  ['悠太', '聞いたままに'],
  ['悠太', 'しましょう'],
  ['凛', 'そうね、それでいい', 'smile'],
];
const START = 3474;

const n647 = g.scenes.find(x => x.id === 'c647');
if (!n647 || n647.name !== '小野寺' || !(n647.text || '').includes('皆さん、本当に') || n647.jump !== 'c185') {
  throw new Error(`c647 mismatch: ${JSON.stringify(n647)}`);
}
const checks = [
  ['c712', '本当です'],
  ['c185', '……ほう'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['庇うのは', '黙らせる', '言ったまま', '突き放', '聞いたままに', '止めようとしたの', 'そうね、それでいい']) {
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
  const hits = { ['c' + START]: new Set(), c647: new Set(), c185: new Set() };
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
if (!sameSet(before.hits.c647, before.hits.c185) || before.hits.c647.size === 0) {
  throw new Error(`c647/c185 states before mismatch: ${[...before.hits.c647]} vs ${[...before.hits.c185]}`);
}

n647.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '庇うことを彼女を黙らせることにも、言ったまま聞くことを突き放すことにもせず、小野寺の言葉を言ったまま聞いたままにするための手だった。凛は、静かに頷いた。', jump: 'c185' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c647)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c185, before.hits.c185)) {
  throw new Error(`c185 merge mismatch: ${[...after.hits.c185]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c647->c${START}, merge c185; states=${before.hits.c647.size} ${[...before.hits.c647].join(' ')}; ends=${ends.join(',')}`);
