// W2 質的改善：優奈編 d71 区間（長地の文なし56ノード）の履行欠落解消。
// 園田さんは白鳥のお茶に「昔の人のお茶に似てるんだよ。懐かしい、
// 味がする」と言うが、その受け取りがないまま手紙の重さの地の文へ進む。
// 懐かしさを昔の人への詮索の手がかりとして受け取れば、味の記憶まで
// 聞き出す材料になる。かといって社交辞令として流せば、半世紀の味まで
// 軽くなる。どちらにもせず、味は味のまま、懐かしさは園田さんのまま
// 受け取る選び直し d3756 以降を d491 の直後に挿入し、d79 へ接続する。
// 診断（2027-01-01 04:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長56ノードの優奈編 d71 区間を
// 現行テキストで確認した。区間直前の d70 は規則正しさを返事のようだと
// 見る地の文、区間末尾の d79 以降は封のされた手紙の重さの軸、直前ラン
// d3747-d3755 はお茶を流す区切りにしない軸、後段 d3574-d3583 は待った
// 年月を憐れみにも美談にもしない軸であるのに対し、ここでは「懐かしい、
// 味がする」の受け取り方——詮索の手がかりにするのか、社交辞令として
// 流すのか——という軸が別であることを確認した（新規フレーズ「味は味」
// 「詮索は」「社交辞令」「懐かしさ」は優奈編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d491・d79 へ到達する状態集合が
// 一致すること、変更後に新規場面・d79 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「昔の人のお茶に似てるんだよ。懐かしい、味がする」——懐かしさを昔の人への詮索の手がかりとして受け取れば、味の記憶まで聞き出す材料になる。かといって社交辞令として流せば、半世紀の味まで軽くなる。優奈さんは、小さく言った。'],
  ['優奈', '園田さん、'],
  ['優奈', '懐かしいのは'],
  ['園田', '味だよ、'],
  ['園田', '味は味だ'],
  ['白鳥', '詮索は、'],
  ['白鳥', 'しませんよ'],
  ['園田', 'うん、'],
  ['園田', 'それでいい'],
];
const START = 3756;

const anchor = g.scenes.find(x => x.id === 'd491');
if (!anchor || anchor.name !== '園田' || anchor.text !== '懐かしい、味がする' || anchor.jump !== 'd79') {
  throw new Error(`d491 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d582', '昔の人のお茶に'],
  ['d79', '園田さんはそう言って'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['味は味', '詮索は', '社交辞令', '懐かしさ']) {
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
  const hits = { ['d' + START]: new Set(), d491: new Set(), d79: new Set() };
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
if (!sameSet(before.hits.d491, before.hits.d79) || before.hits.d491.size === 0) {
  throw new Error(`d491/d79 states before mismatch: ${[...before.hits.d491]} vs ${[...before.hits.d79]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '懐かしさを昔の人への詮索の手がかりにも、社交辞令として流すことにもせず、味は味のまま、懐かしさは園田さんのまま受け取るための一息だった。園田さんが、湯呑みを両手で包んだ。', jump: 'd79' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d491)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d79, before.hits.d79)) {
  throw new Error(`d79 merge mismatch: ${[...after.hits.d79]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d491->d${START}, merge d79; states=${before.hits.d491.size}; ends=${ends.join(',')}`);
