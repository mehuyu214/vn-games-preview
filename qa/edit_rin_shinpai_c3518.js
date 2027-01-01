// W2 質的改善：凛編 c71 区間（長地の文なし49ノード）の履行欠落解消。
// 小野寺は先輩が夜遅いのは自分のせいかもしれないと眠れないほど
// 心配している。悠太は内心で彼女の直感が鋭いと分かっていながら
// 「心配しすぎです、ほんとに」と流し、そのまま凛の入室へ進む。
// 心配しすぎの一言で消せば彼女の不安は間違いになる。かといって
// 全部話して安心させることは今はできない。どちらにもせず、
// 不安は不安のまま、彼女のせいではないことだけを置く選び直し
// c3518 以降を c1079 の直後に挿入し、c77 へ接続する。
// 診断（2027-01-01 12:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（凛編 c33・c175・c185、
// 優奈編 d71・d87・d143・d182、美咲編 b213 等）を除く最長49ノードの
// 凛編 c71 区間を現行テキストで確認した。区間直前の c69・c70 は
// 小野寺の直感の鋭さと信じたくない気持ちの地の文、区間末尾の c80
// 以降は真壁の入室場面であるのに対し、ここでは「心配しすぎです」の
// 受け取り方——不安を間違いとして消すのか、全部話して安心させる
// 材料にするのか——という軸が別であることを確認した（新規フレーズ
// 「心配のまま」「消さなくて」「眠れないほど」「あなたのせい」は
// 凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1079・c77 へ到達する状態集合が
// 一致すること、変更後に新規場面・c77 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「心配しすぎです、ほんとに」——俺はそう言った。小野寺さんは眠れないほど心配して、自分のせいかもしれないとまで思っている。それを心配しすぎの一言で消せば、彼女の不安は間違いになる。かといって全部話して安心させることは、今はできない。俺は、言い直した。'],
  ['小野寺', '心配しすぎ、'],
  ['小野寺', 'ですか……？'],
  ['悠太', '眠れないほど、'],
  ['悠太', '心配したんですね'],
  ['小野寺', '……はい'],
  ['悠太', 'あなたのせいじゃ'],
  ['悠太', 'ありません'],
  ['悠太', '心配のままで'],
  ['悠太', 'いいんです'],
  ['小野寺', '消さなくて、'],
  ['小野寺', 'いいんですか'],
  ['悠太', 'はい'],
  ['小野寺', '……分かりました'],
];
const START = 3518;

const anchor = g.scenes.find(x => x.id === 'c1079');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'ほんとに。' || anchor.jump !== 'c77') {
  throw new Error(`c1079 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c327', '心配しすぎ'],
  ['c542', '私のせいな'],
  ['c294', '眠れなくて'],
  ['c77', '最終電車まであと'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['心配のまま', '消さなくて', '眠れないほど', 'あなたのせい']) {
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
  const hits = { ['c' + START]: new Set(), c1079: new Set(), c77: new Set() };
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
if (!sameSet(before.hits.c1079, before.hits.c77) || before.hits.c1079.size === 0) {
  throw new Error(`c1079/c77 states before mismatch: ${[...before.hits.c1079]} vs ${[...before.hits.c77]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '心配しすぎの一言で彼女の不安を消すことにも、全部話して安心させる材料にもせず、不安は不安のまま、彼女のせいではないことだけを置くための言い直しだった。凛さんが、口を開いた。', jump: 'c77' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c1079)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c77, before.hits.c77)) {
  throw new Error(`c77 merge mismatch: ${[...after.hits.c77]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c1079->c${START}, merge c77; states=${before.hits.c1079.size}; ends=${ends.join(',')}`);
