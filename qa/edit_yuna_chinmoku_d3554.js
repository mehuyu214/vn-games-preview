// W2 質的改善：優奈編 d85-d1292 区間（長地の文なし89ノード）の履行欠落解消。
// 優奈が目録に無い詩集の存在を知りながら榊へ「お力にはなれません」
// 「そのような本は……」（d94・d1041）と答えた場面で、悠太は詩集のことを
// 知っている（d91）のに何も言わず、沈黙が「なれません」を真実として
// 飲み込むことなのか、榊の前で彼女を嘘つきにしないためのものなのかが
// 未処理のまま榊の祖母の話（d95）へ進んでいた。沈黙を同意にも告発にも
// せず、聞くのは彼女自身に後で、と決める選び直し d3554 以降を
// d1041 の直後に挿入し、d95 へ接続する（後段 d103 で悠太が優奈へ
// 直接聞く場面への伏線になる）。
// 診断（2026-12-30 11:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の優奈編89ノード区間を
// 現行テキストで確認した。後段 d2625 以降の目録に無いことの軸、
// d3517・d3526・d3541 の嘘にしない軸とは場面・対象が別である
// （新規フレーズは優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1041・d95 へ到達する状態集合が
// 一致すること、変更後に新規場面・d95 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '優奈さんの「お力にはなれません」が、カウンターに残った。あの詩集のことを、俺は知っている。ここで言えば、榊さんの前で彼女を嘘つきにすることになる。黙れば、「なれません」を本当のこととして飲み込むことになる。俺は、開きかけた口を閉じた。'],
  ['悠太', '（聞くのは'],
  ['悠太', '後で、彼女に）'],
  ['悠太', '（今は、'],
  ['悠太', '聞く側にいる）'],
];
const START = 3554;

const n1041 = g.scenes.find(x => x.id === 'd1041');
if (!n1041 || n1041.name !== '優奈' || !(n1041.text || '').includes('そのような本は') || n1041.jump !== 'd95') {
  throw new Error(`d1041 mismatch: ${JSON.stringify(n1041)}`);
}
const checks = [
  ['d91', '存在しない本'],
  ['d94', 'お力には'],
  ['d95', '祖母は昔'],
  ['d103', '優奈さん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['嘘つき', '飲み込', '口を開きかけ', '同意でも', '告発', '聞くのは、後', '彼女自身に', '沈黙は', '聞く側にいる']) {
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
  const hits = { ['d' + START]: new Set(), d1041: new Set(), d95: new Set() };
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
if (!sameSet(before.hits.d1041, before.hits.d95) || before.hits.d1041.size === 0) {
  throw new Error(`d1041/d95 states before mismatch: ${[...before.hits.d1041]} vs ${[...before.hits.d95]}`);
}

n1041.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '沈黙は同意でも告発でもなかった。優奈さんの言葉を真実として飲み込むことにも、榊さんの前で彼女を嘘つきにすることにもせず、聞くのは彼女自身に、と決めるための沈黙だった。', jump: 'd95' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1041)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d95, before.hits.d95)) {
  throw new Error(`d95 merge mismatch: ${[...after.hits.d95]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1041->d${START}, merge d95; states=${before.hits.d1041.size} ${[...before.hits.d1041].join(' ')}; ends=${ends.join(',')}`);
