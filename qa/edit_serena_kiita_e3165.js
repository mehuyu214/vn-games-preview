// W2 質的改善：セレナ編 e33-e620 区間（長地の文なし53ノード）の履行欠落解消。
// 図書室で完璧な朗読と敬語の電話を偶然聞いてしまった悠太が「全部、
// 聞いてしまいました」（e801）と言った場面で、偶然聞いたことが知る資格を
// 得たことにも、セレナが見せたこと（見られた側の落ち度）にもなる帰属が
// 未処理のまま「では、秘密にして」（e44）へ進んでいた。
// 聞いたことを知る資格にすることにも、彼女が見せたことにもせず、聞いた分は
// 俺の側に置く選び直し e3165 以降を e801 の直後に挿入し、e44 へ接続する。
// 診断（2026-12-30 08:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補のセレナ編53ノード区間を
// 現行テキストで確認した。区間末尾 e620 以降の既存場面 e1260-e1288 は
// ベルタの「無難・見ぬふり」に対し聞くか黙るか・逃げないかの軸であるのに
// 対し、ここでは偶然聞いたことの帰属——知る資格か、彼女が見せたのか——
// という軸が別である（新規フレーズはセレナ編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e801・e44 へ到達する状態集合が
// 一致すること、変更後に新規場面・e44 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「全部、聞いてしまいました」——俺は、そう言った。だが偶然聞いたことは、知る資格を得たことではない。彼女が見せたのでもない。聞いたのは、俺の側だった。'],
  ['悠太', '聞いたのは俺です'],
  ['悠太', '知る資格では'],
  ['悠太', 'ありません'],
  ['セレナ', '見せたのでは', 'serious'],
  ['セレナ', 'ありませんわ', 'serious'],
  ['悠太', 'ええ、そうです'],
  ['悠太', '聞いた分は'],
  ['悠太', '俺の側に'],
  ['悠太', '置きます'],
  ['セレナ', '……ふふ', 'smile'],
  ['セレナ', '秘密の話を', 'smile'],
];
const START = 3165;

const n801 = g.scenes.find(x => x.id === 'e801');
if (!n801 || n801.name !== '悠太' || !(n801.text || '').includes('しまいました') || n801.jump !== 'e44') {
  throw new Error(`e801 mismatch: ${JSON.stringify(n801)}`);
}
const checks = [
  ['e42', '見てしまい'],
  ['e43', 'ええ、まあ'],
  ['e44', '秘密にして'],
  ['e1260', '無難という言葉'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['知る資格', '見せたのでは', '聞いた分は', '俺の側に', '秘密の話を', '聞いたのは俺', '偶然聞いた', '資格を得た']) {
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
  const hits = { ['e' + START]: new Set(), e801: new Set(), e44: new Set() };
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
if (!sameSet(before.hits.e801, before.hits.e44) || before.hits.e801.size === 0) {
  throw new Error(`e801/e44 states before mismatch: ${[...before.hits.e801]} vs ${[...before.hits.e44]}`);
}

n801.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '聞いたことを知る資格にすることにも、彼女が見せたことにもせず、聞いた分は俺の側に置くための手だった。セレナは、笑ったまま頷いた。', jump: 'e44' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e801)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e44, before.hits.e44)) {
  throw new Error(`e44 merge mismatch: ${[...after.hits.e44]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e801->e${START}, merge e44; states=${before.hits.e801.size} ${[...before.hits.e801].join(' ')}; ends=${ends.join(',')}`);
