// W2 質的改善：セレナ編 e130-e479 区間（長地の文なし48ノード）の履行欠落解消。
// アランの「家庭教師と令嬢か。身分違いもいいところだ」へ悠太が
// 「身分は、気持ちの免許じゃないと思います」と返し、セレナは
// 「今の言葉、嬉しいですわ」と受けるが、そのままアランの冷やかしへ進み、
// 身分違いを気持ちの証明にすることにも、身分が同じなら気持ちが要らない
// ことにもしない受け取りが無かった。免許なしの気持ちは彼女のもののまま
// 受け取る選び直し e3178 以降を e513 の直後に挿入し、e139 へ接続する。
// 診断（2026-12-30 13:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補のセレナ編48ノード区間を
// 現行テキストで確認した。区間末尾直後の e1317-e1346 は「本物らしく」を
// 宣言で上書きせず笑いの下にも置かない軸であるのに対し、ここでは
// 身分違いと気持ちの免許という軸が別である（新規フレーズはセレナ編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e513・e139 へ到達する状態集合が
// 一致すること、変更後に新規場面・e139 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「身分は、気持ちの免許じゃない」――自分の言葉が、少しだけ引っかかった。身分違いを気持ちの証明にすれば、違いそのものが二人を正しくしてしまう。身分が同じなら気持ちが要らない、という話でもなかった。'],
  ['悠太', '身分が違うから、'],
  ['悠太', '本物なわけじゃ'],
  ['悠太', 'ありません'],
  ['セレナ', 'では、'],
  ['セレナ', 'わたくしの'],
  ['セレナ', '気持ちは'],
  ['悠太', '免許なしで、'],
  ['悠太', 'セレナさんの'],
  ['悠太', 'ものです'],
  ['セレナ', '……ふふ、'],
  ['セレナ', '免許なし、'],
  ['セレナ', 'ですわね'],
];
const START = 3178;

const n513 = g.scenes.find(x => x.id === 'e513');
if (!n513 || n513.name !== 'セレナ' || !(n513.text || '').includes('嬉しいですわ') || n513.jump !== 'e139') {
  throw new Error(`e513 mismatch: ${JSON.stringify(n513)}`);
}
const checks = [
  ['e336', '身分違いも'],
  ['e137', '気持ちの免'],
  ['e367', '許じゃない'],
  ['e139', 'お、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['気持ちの証明', '免許なし', '本物なわけ', '身分が違う', '気持ちが要らない', '彼女のもののまま']) {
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
  const hits = { ['e' + START]: new Set(), e513: new Set(), e139: new Set() };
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
if (!sameSet(before.hits.e513, before.hits.e139) || before.hits.e513.size === 0) {
  throw new Error(`e513/e139 states before mismatch: ${[...before.hits.e513]} vs ${[...before.hits.e139]}`);
}

n513.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '身分違いを気持ちの証明にも、身分が同じ日を気持ちの要らない日にもせず、免許なしの気持ちは彼女のもののまま受け取った。アランは、まだこちらを見て笑っていた。', jump: 'e139' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e513)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e139, before.hits.e139)) {
  throw new Error(`e139 merge mismatch: ${[...after.hits.e139]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e513->e${START}, merge e139; states=${before.hits.e513.size} ${[...before.hits.e513].join(' ')}; ends=${ends.join(',')}`);
