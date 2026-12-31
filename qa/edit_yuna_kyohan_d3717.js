// W2 質的改善：優奈編 d111 区間（長地の文なし62ノード）の履行欠落解消。
// 白鳥館長は『極秘』の判子を押して「これで二人も共犯ですね」と
// 名乗るが、優奈さんの受け取りがないまま梓さんの話へ進む。
// 共犯の名乗りを規則破りが許された証拠として受け取れば、彼女の
// 事実は判子で消える。かといって冗談として流せば、館長が自分の
// 側に立った選び方まで無かったことになり、背負うのは彼女一人に
// なる。どちらにもせず、判子は判子のまま、名乗りは館長のままに
// する選び直し d3717 以降を d1172 の直後に挿入し、d547 へ接続する。
// 診断（2026-12-31 23:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d111 区間（62ノード、
// d110 の長地の文から d3607 の長地の文まで）を現行テキストで確認した。
// 区間末尾の d3607 以降は知っていたまま止めなかったことを許可にも
// 破った事実を無かったことにもしない軸であるのに対し、ここでは
// 共犯の名乗りの受け取り方——許された証拠にするのか、冗談として
// 流して彼女一人に背負わせるのか——という軸が別であることを確認した
// （新規フレーズ「共犯、ですか」「判子は判子」「名乗りは」
// 「私も、ですよ」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1172・d547 へ到達する状態集合が
// 一致すること、変更後に新規場面・d547 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「これで二人も共犯ですね」——『極秘』の判子と共犯の名乗りを、規則破りが許された証拠として受け取れば、優奈さんの事実は判子で消える。かといって冗談として流せば、館長が自分の側に立った選び方まで無かったことになる。優奈さんは、湯呑みを見た。'],
  ['優奈', '共犯、ですか'],
  ['優奈', 'わたしが、した'],
  ['優奈', 'ことです'],
  ['白鳥', '私も、ですよ'],
  ['悠太', '判子は判子、です'],
  ['優奈', '名乗りは、'],
  ['優奈', '館長のまま'],
  ['白鳥', 'ええ'],
];
const START = 3717;

const anchor = g.scenes.find(x => x.id === 'd1172');
if (!anchor || anchor.name !== '白鳥' || anchor.text !== '共犯ですね。' || anchor.jump !== 'd547') {
  throw new Error(`d1172 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d417', '『極秘』の判子を、'],
  ['d688', '押しました、ほら。'],
  ['d547', '梓さんは、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['共犯、ですか', '判子は判子', '名乗りは', '私も、ですよ']) {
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
  const hits = { ['d' + START]: new Set(), d1172: new Set(), d547: new Set() };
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
if (!sameSet(before.hits.d1172, before.hits.d547) || before.hits.d1172.size === 0) {
  throw new Error(`d1172/d547 states before mismatch: ${[...before.hits.d1172]} vs ${[...before.hits.d547]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '共犯の名乗りを規則破りが許された証拠にも、冗談として流して彼女一人に背負わせることにもせず、判子は判子のまま、名乗りは館長が自分の側に立つ選び方のままにするための一息だった。白鳥館長は、梓さんの写真を見た。', jump: 'd547' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1172)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d547, before.hits.d547)) {
  throw new Error(`d547 merge mismatch: ${[...after.hits.d547]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1172->d${START}, merge d547; states=${before.hits.d1172.size} ${[...before.hits.d1172].join(' ')}; ends=${ends.join(',')}`);
