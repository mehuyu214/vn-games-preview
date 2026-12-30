// W2 質的改善：優奈編 d111 区間（長地の文なし73ノード）の履行欠落解消。
// 白鳥館長はあの本のことを「最初から、ずっと」知っていて、優奈の修理を
// 見ていたのに止めなかったと明かす。優奈は「わたしは、規則を破って
// います。それは事実です。言い逃れは、しません」と言い切るが、館長は
// 受けもせず梓さんの言葉へ話を移す。知っていたまま止めなかったことを
// 許可にして彼女の破った事実を無かったことにも、知っていたことを
// 責めて彼女の言葉を責任追及にすり替えることにもせず、知っていた
// ことは館長の選び方のまま、事実は彼女の事実のまま聞く選び直し
// d3607 以降を d1406 の直後に挿入し、d121 へ接続する。
// 診断（2026-12-31 04:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長級の優奈編 d111 区間（73ノード、
// d111 から d628 まで）を現行テキストで確認した。区間末尾の d1898 以降は
// 調べ方の軸、直前の d107-d110 は館長室の描写であるのに対し、ここでは
// 知っていたまま止めなかったことの帰属——許可だったのか、彼女の事実は
// どうなるのか——という軸が別であることを確認した（新規フレーズ
// 「許可じゃ」「知っていたまま」「止めなかったこと」「事実のまま」は
// 優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1406・d121 へ到達する状態集合が
// 一致すること、変更後に新規場面・d121 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「言い逃れは、しません」——優奈さんはそう言い切った。だが館長が知っていたまま止めなかったことを許可にしてしまえば、彼女の破った事実は無かったことになる。逆に知っていたことを責めれば、彼女の言葉は館長への責任追及にすり替わる。白鳥館長は、湯呑みを置いた。'],
  ['優奈', '館長が止めな'],
  ['優奈', 'かったのは'],
  ['優奈', '許可ですか'],
  ['白鳥', '許可じゃ'],
  ['白鳥', 'ありません'],
  ['優奈', 'では、なぜ'],
  ['白鳥', '知っていたまま'],
  ['白鳥', '止めなかった'],
  ['白鳥', 'それは私の'],
  ['白鳥', '選び方です'],
  ['優奈', 'わたしの事実は'],
  ['優奈', '事実のままです'],
  ['白鳥', 'ええ。そのまま'],
  ['白鳥', '聞きます'],
];
const START = 3607;

const anchor = g.scenes.find(x => x.id === 'd1406');
if (!anchor || anchor.name !== '優奈' || anchor.text !== 'しません' || anchor.jump !== 'd121') {
  throw new Error(`d1406 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d506', '言い逃れは'],
  ['d121', '本は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['許可じゃ', '知っていたまま', '止めなかったこと', '事実のまま']) {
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
  const hits = { ['d' + START]: new Set(), d1406: new Set(), d121: new Set() };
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
if (!sameSet(before.hits.d1406, before.hits.d121) || before.hits.d1406.size === 0) {
  throw new Error(`d1406/d121 states before mismatch: ${[...before.hits.d1406]} vs ${[...before.hits.d121]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '知っていたまま止めなかったことを許可にも、破った事実を無かったことにもせず、知っていたことは館長の選び方のまま、事実は彼女の事実のまま聞くための頷きだった。白鳥館長は、梓さんの言葉を口にした。', jump: 'd121' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1406)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d121, before.hits.d121)) {
  throw new Error(`d121 merge mismatch: ${[...after.hits.d121]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1406->d${START}, merge d121; states=${before.hits.d1406.size} ${[...before.hits.d1406].join(' ')}; ends=${ends.join(',')}`);
