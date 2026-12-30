// W2 質的改善：優奈編 d193 区間（長地の文なし89ノード）の履行欠落解消。
// 優奈さんは榊さんに「昨日は、嘘をつきました。ごめんなさい。
// ですが、お渡しはできません」と謝罪と拒否を同じ息で言い、
// 理由を話しますからと続けるが、謝ったことを渡す条件にするのか、
// 渡せないことで謝罪を取り消させるのかへの受け取りが無かった。
// 謝ったまま渡せないまま理由を聞く選び直し d3560 以降を d1412 の
// 直後に挿入し、d195 へ接続する。
// 診断（2026-12-30 17:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文なし
// 区間を経路ベースで再走査し、優奈編 d193-d202 区間を現行テキストで
// 確認した（新規フレーズは優奈編に未使用であることを機械確認）。
// 区間末尾の d2369 以降は本を渡したことの手柄化の軸であり、
// 謝罪と拒否の軸とは別。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1412・d195 へ到達する状態集合が
// 一致すること、変更後に新規場面・d195 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「昨日は、嘘をつきました。ごめんなさい。ですが、お渡しはできません」――謝罪と拒否が、同じ息にあった。謝ったのだから渡せと言えば、謝罪は取引になる。渡せないのなら謝るなと言えば、嘘は嘘のまま残る。'],
  ['悠太', '謝ったから、'],
  ['悠太', '渡せとは'],
  ['悠太', '言いません'],
  ['優奈', '……はい'],
  ['悠太', '渡せないから'],
  ['悠太', '謝るなとも'],
  ['優奈', '謝るのは、'],
  ['優奈', '嘘のためです'],
  ['悠太', '理由は、'],
  ['悠太', 'そのあとで'],
  ['優奈', '聞いて、'],
  ['優奈', 'ください'],
];
const START = 3560;

const anchor = g.scenes.find(x => x.id === 'd1412');
if (!anchor || anchor.name !== '優奈' || !(anchor.text || '').includes('話しますから') || anchor.jump !== 'd195') {
  throw new Error(`d1412 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d649', 'ごめんなさい'],
  ['d1466', 'できません'],
  ['d195', '榊さん、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['謝ったから', '渡せとは', '謝るな', '嘘のため', '謝罪は取引', '同じ息']) {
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
  const hits = { ['d' + START]: new Set(), d1412: new Set(), d195: new Set() };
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
if (!sameSet(before.hits.d1412, before.hits.d195) || before.hits.d1412.size === 0) {
  throw new Error(`d1412/d195 states before mismatch: ${[...before.hits.d1412]} vs ${[...before.hits.d195]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '謝罪を渡す条件にも、拒否で謝罪を取り消す理由にもせず、謝ったまま渡せないまま、理由を聞くことにした。', jump: 'd195' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1412)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d195, before.hits.d195)) {
  throw new Error(`d195 merge mismatch: ${[...after.hits.d195]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1412->d${START}, merge d195; states=${before.hits.d1412.size} ${[...before.hits.d1412].join(' ')}; ends=${ends.join(',')}`);
