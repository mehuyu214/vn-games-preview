// W2 質的改善：優奈編 d45-d59 区間（長地の文なし97ノード）の履行欠落解消。
// 悠太が「届ければいいじゃないですか、今からでも遅くない。手紙は、
// 届いて初めて手紙なんです」と言い切った場面で、届けることを正解として
// 押しつけ、何十年も届けられなかった・迷ってきた時間を「遅れ」にして
// しまう帰属が未処理のまま規則の話（d56）へ進んでいた。
// 届けることを正解として押しつけることにも、迷ってきた時間を遅れに
// することにもせず、届けたい気持ちは彼女のまま聞く選び直し d3542 以降を
// d1255 の直後に挿入し、d56 へ接続する。
// 診断（2026-12-30 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の優奈編97ノード区間を
// 現行テキストで確認した。区間末尾 d1869 以降は直すと守るの横取り・
// 任せる逃げの軸、直後の d56 以降は廃棄処分の規則の軸であるのに対し、
// ここでは「遅くない」の帰属——届ける正解と迷ってきた時間の扱い——
// という軸が別である（新規フレーズは優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1255・d56 へ到達する状態集合が
// 一致すること、変更後に新規場面・d56 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「今からでも遅くない」——俺は、そう言った。だが遅くないと言えば、何十年も届けられなかった時間は、ただの遅れになる。届けることが正解だと決めれば、彼女が迷ってきた日々は、間違いになる。優奈さんは、本から目を上げた。'],
  ['優奈', '遅れ、ですか', 'sad'],
  ['悠太', '言い過ぎました'],
  ['優奈', '届けたいのは', 'sad'],
  ['優奈', 'わたしも、です', 'sad'],
  ['悠太', '届けるのが'],
  ['悠太', '正解だとは'],
  ['悠太', '決めません'],
  ['悠太', '迷ってきた時間も'],
  ['悠太', '遅れじゃありません'],
  ['優奈', '……ありがとう', 'smile'],
];
const START = 3542;

const n1255 = g.scenes.find(x => x.id === 'd1255');
if (!n1255 || n1255.name !== '悠太' || !(n1255.text || '').includes('手紙なんです') || n1255.jump !== 'd56') {
  throw new Error(`d1255 mismatch: ${JSON.stringify(n1255)}`);
}
const checks = [
  ['d55', '届ければいい'],
  ['d1418', '遅くない'],
  ['d56', '規則では'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['遅れ、ですか', '言い過ぎました', '届けたいのは', '正解だとは', '迷ってきた時間', '遅れじゃありません']) {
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
  const hits = { ['d' + START]: new Set(), d1255: new Set(), d56: new Set() };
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
if (!sameSet(before.hits.d1255, before.hits.d56) || before.hits.d1255.size === 0) {
  throw new Error(`d1255/d56 states before mismatch: ${[...before.hits.d1255]} vs ${[...before.hits.d56]}`);
}

n1255.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '届けることを正解として押しつけることにも、迷ってきた時間を遅れにすることにもせず、届けたい気持ちは彼女のまま聞くための手だった。優奈さんは、静かに頷いた。', jump: 'd56' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1255)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d56, before.hits.d56)) {
  throw new Error(`d56 merge mismatch: ${[...after.hits.d56]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1255->d${START}, merge d56; states=${before.hits.d1255.size} ${[...before.hits.d1255].join(' ')}; ends=${ends.join(',')}`);
