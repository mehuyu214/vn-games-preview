// W2 質的改善：優奈編 d83 区間（長地の文なし61ノード）の履行欠落解消。
// 閉館後、優奈は榊へ「閉館ですよ。……ですが、ご用件だけなら伺います。
// その顔では、放っておけませんから」と例外を作るが、悠太の内心の
// 一言だけで榊の礼へ進む。例外を特別扱いの証拠として受け取れば、
// 彼女の判断は悠太への好意の材料になる。かといって規則破りとして
// 責めれば、聞くと決めたこと自体が裁かれる。どちらにもせず、
// 例外を作るのも聞く範囲を決めるのも彼女のままにする選び直し
// d3691 以降を d1455 の直後に挿入し、d87 へ接続する。
// 診断（2026-12-31 20:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d83 区間（61ノード、
// d83 の長地の文から d3554 の長地の文まで）を現行テキストで確認した。
// 区間末尾の d3554 以降は「お力にはなれません」への沈黙を同意にも
// 告発にもしない軸であるのに対し、ここでは閉館後の例外の受け取り方
// ——特別扱いの証拠にするのか、規則破りとして責めるのか——という軸が
// 別であることを確認した（新規フレーズ「例外を」「責める材料」
// 「聞く範囲」「閉館、ですけど」「決めるのは優奈」は優奈編に未使用
// であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1455・d87 へ到達する状態集合が
// 一致すること、変更後に新規場面・d87 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「閉館ですよ。……ですが、ご用件だけなら伺います。その顔では、放っておけませんから」——優奈さんは、閉館後の例外を作った。例外を特別扱いの証拠として受け取れば、彼女の判断は好意の材料になる。かといって規則破りとして責めれば、聞くと決めたこと自体が裁かれる。俺は、小さく言った。'],
  ['悠太', '閉館、ですけど'],
  ['優奈', 'ご用件だけ'],
  ['優奈', '聞きます'],
  ['悠太', '例外を、'],
  ['悠太', '決めるのは'],
  ['悠太', '優奈さんです'],
  ['優奈', '聞く範囲は'],
  ['優奈', 'わたしが'],
  ['優奈', '決めます'],
  ['悠太', 'はい'],
  ['優奈', '……ありがとう'],
];
const START = 3691;

const anchor = g.scenes.find(x => x.id === 'd1455');
if (!anchor || anchor.name !== '優奈' || anchor.text !== 'ませんから' || anchor.jump !== 'd87') {
  throw new Error(`d1455 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d86', '閉館ですよ'],
  ['d841', 'ご用件だけ'],
  ['d87', '出た、今日の'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['例外を', '責める材料', '聞く範囲', '閉館、ですけど', '決めるのは優奈']) {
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
  const hits = { ['d' + START]: new Set(), d1455: new Set(), d87: new Set() };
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
if (!sameSet(before.hits.d1455, before.hits.d87) || before.hits.d1455.size === 0) {
  throw new Error(`d1455/d87 states before mismatch: ${[...before.hits.d1455]} vs ${[...before.hits.d87]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '閉館後の例外を特別扱いの証拠にも、規則破りとして責める材料にもせず、例外を作るのも聞く範囲を決めるのも彼女のままにするための一息だった。優奈さんは、榊さんへ向き直った。', jump: 'd87' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1455)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d87, before.hits.d87)) {
  throw new Error(`d87 merge mismatch: ${[...after.hits.d87]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1455->d${START}, merge d87; states=${before.hits.d1455.size} ${[...before.hits.d1455].join(' ')}; ends=${ends.join(',')}`);
