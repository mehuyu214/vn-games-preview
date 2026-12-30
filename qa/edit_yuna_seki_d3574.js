// W2 質的改善：優奈編 d220 区間（長地の文なし88ノード）の履行欠落解消。
// 園田さんは手紙を読み「半世紀、待ち続けた席なんだ、ここは」と言うが、
// 待った年月への受け取りが無かった。長すぎると憐れむことにも、
// 愛の証明として美談にすることにもせず、席は彼の席のまま聞く
// 選び直し d3574 以降を d1159 の直後に挿入し、d224 へ接続する。
// 診断（2026-12-30 19:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文なし
// 区間を経路ベースで再走査し、優奈編 d220-d915 区間（88ノード）を
// 現行テキストで確認した（新規フレーズは優奈編に未使用であることを
// 機械確認）。区間後段の d225 以降は「届いた」ことの受け取りであり、
// 待った年月そのものをどう聞くかという軸とは別。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1159・d224 へ到達する状態集合が
// 一致すること、変更後に新規場面・d224 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「半世紀、待ち続けた席」――園田さんの言葉に、俺は「長すぎます」と言いそうになった。待った年月を憐れめば、彼の席まで哀れなものになる。美談にすれば、言えなかった日々まで綺麗な物語になる。どちらも、彼の席ではない。'],
  ['悠太', '長すぎる、'],
  ['悠太', 'とは言いません'],
  ['優奈', '園田さんの'],
  ['優奈', '席ですものね'],
  ['悠太', '待った年月は、'],
  ['悠太', '彼のままです'],
  ['園田', 'うん、'],
  ['園田', 'わしの席だよ'],
];
const START = 3574;

const anchor = g.scenes.find(x => x.id === 'd1159');
if (!anchor || anchor.name !== '園田' || !(anchor.text || '').includes('ここは') || anchor.jump !== 'd224') {
  throw new Error(`d1159 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d409', '半世紀、'],
  ['d872', '待ち続けた'],
  ['d224', '二人は、ずっと'],
  ['d225', 'いや。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['長すぎ', '待ち続けた席', '彼の席', '席のまま', '憐れ', '美談', '待った年月']) {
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
  const hits = { ['d' + START]: new Set(), d1159: new Set(), d224: new Set() };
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
if (!sameSet(before.hits.d1159, before.hits.d224) || before.hits.d1159.size === 0) {
  throw new Error(`d1159/d224 states before mismatch: ${[...before.hits.d1159]} vs ${[...before.hits.d224]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '待った年月を憐れみにも美談にもせず、席は彼の席のまま聞いた。優奈さんの目に、涙が浮かんでいた。', jump: 'd224' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1159)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d224, before.hits.d224)) {
  throw new Error(`d224 merge mismatch: ${[...after.hits.d224]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1159->d${START}, merge d224; states=${before.hits.d1159.size} ${[...before.hits.d1159].join(' ')}; ends=${ends.join(',')}`);
