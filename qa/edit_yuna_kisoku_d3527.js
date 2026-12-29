// W2 質的改善：優奈編 d37 区間（閉館後の書庫で朝の本を巡り
// 対峙する135ノードの区間）の履行欠落解消。
// 優奈の「わたしは、規則を守る司書です。司書である前に、規則を
// 守る人間です」という自己定義に対し、悠太は「その司書さんが、
// 朝は本を隠したんです」と事実で切り返すだけで、彼女の自己定義
// 自体への受け取りが無かった。規則を守る人間だから破るはずが
// ないと決めつけて朝の行為を無かったことにも、破った日で守って
// きた日々まで消して自己定義を嘘にすることにもせず、守る人間も
// 破った日も彼女のままである選び直し d3527 以降を d868 の直後に
// 挿入し、d45 へ接続する。
// 診断（2026-12-30 01:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の優奈編
// d37 区間を現行テキストで確認した。区間末尾の d1869-d1892 は
// 直す／守るを横取りしない軸、区間直前の d2760-d2781 は渡すことを
// 疑わない証明にしない軸であるのに対し、ここでは自己定義の帰属
// ——規則を守る人間という名乗りと破った日の真偽をどう持つか——
// という軸が別である（新規フレーズは優奈編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d868・d45 へ到達する状態集合が
// 一致すること、変更後に新規場面・d45 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「規則を守る人間です」——優奈さんは、そう言い切った。朝、本を隠した手で、だ。俺は「その司書さんが」と切り返しかけて、止めた。事実で彼女の名乗りを潰すのは、聞くことではなかった。'],
  ['優奈', '規則を守る人間、', 'serious'],
  ['優奈', 'それが、わたしです', 'serious'],
  ['悠太', '守る人間だから、'],
  ['悠太', '破るはずがないと'],
  ['悠太', '決めつけはしません'],
  ['優奈', '……破った日が、', 'sad'],
  ['優奈', 'あるのに？', 'sad'],
  ['悠太', '破った日で、'],
  ['悠太', '守ってきた日々を'],
  ['悠太', '消しません'],
  ['優奈', '守る人間も、', 'serious'],
  ['優奈', '破った日も、', 'serious'],
  ['優奈', 'わたしです', 'serious'],
];
const START = 3527;

const n868 = g.scenes.find(x => x.id === 'd868');
if (!n868 || n868.name !== '優奈' || !(n868.text || '').includes('規則を守る人間です') || n868.jump !== 'd45') {
  throw new Error(`d868 mismatch: ${JSON.stringify(n868)}`);
}
const checks = [
  ['d44', 'わたしは、'],
  ['d368', '司書である前に、'],
  ['d45', 'その司書さんが、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['破った日', '守ってきた日々', '消しません', '守る人間も', 'それが、わたしです', '決めつけはしません']) {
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
  const hits = { ['d' + START]: new Set(), d868: new Set(), d45: new Set() };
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
if (!sameSet(before.hits.d868, before.hits.d45) || before.hits.d868.size === 0) {
  throw new Error(`d868/d45 states before mismatch: ${[...before.hits.d868]} vs ${[...before.hits.d45]}`);
}

n868.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '規則を守る人間だから破るはずがないと決めつけて朝の行為を無かったことにも、破った日で守ってきた日々まで消して名乗りを嘘にすることにもせず、守る人間も破った日も彼女のままであるための手だった。書庫の静けさの中で、朝の本のことが残っていた。', jump: 'd45' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d868)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d45, before.hits.d45)) {
  throw new Error(`d45 merge mismatch: ${[...after.hits.d45]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d868->d${START}, merge d45; states=${before.hits.d868.size} ${[...before.hits.d868].join(' ')}; ends=${ends.join(',')}`);
