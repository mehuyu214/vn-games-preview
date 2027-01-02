// W2 質的改善：優奈編 d213 区間（長地の文なし44ノード）の履行欠落解消。
// 優奈は園田へ半世紀越しの詩集と、祖母梓から園田宛ての手紙を渡し、園田は
// 「返しそびれてしまってね」「まさか、そんなことが」と言ったまま、直後に
// 封を開いて読み切る地の文（d219）へ直行していた。そのままでは半世紀越しの
// お届け物は渡した側の達成か、返しそびれた側の謝罪の代金にしかならない。
// 開けることを急かすことにも、謝罪を求めることにもせず、読むところは
// 園田の側に置く選び直し d3776 以降を d1447 の直後に挿入し、d219 へ接続する。
// 直後の封を開く地の文の前に、開け方の受け取り方を置く伏線になる。
// 診断（2027-01-02 10:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文なし区間を
// 経路ベースで再走査し、末尾に挿入済み選び直しがある処理済み区間と
// 山場区間（優奈編 d243 等）を除いた最長44ノードの優奈編 d213 区間を
// 現行テキストで確認した。区間直後は園田が封を開いて読み切る地の文で、
// ここでは開ける前の受け取り方——急かすのか、謝罪を求めるのか——という
// 軸が別であることを確認した（新規フレーズ「開ける前に」「謝らなくて」
// 「読むところ」「半歩下が」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1447 到達状態と d219 到達状態が
// 同集合であること、変更後に新規場面到達状態が d1447 と同集合で
// d219 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「まさか、そんなことが」——園田さんは封筒を持ったまま、動かなかった。半世紀越しのお届け物は、渡した側の達成にも、返しそびれた側の謝罪にもなりうる。開ける前に、どちらにもしない一言が要った。優奈さんは、半歩下がった。'],
  ['優奈', '園田さん、'],
  ['優奈', '開ける前に'],
  ['優奈', '謝らなくて'],
  ['優奈', '大丈夫です'],
  ['園田', 'いや、わしは'],
  ['優奈', '一人で、読みますか'],
  ['園田', 'いや、いてくれ'],
  ['優奈', 'はい。そばに'],
  ['優奈', 'います'],
  ['悠太', '俺は、少し'],
  ['悠太', '下がります'],
  ['園田', '……ありがとう'],
];
const START = 3776;

const anchor = g.scenes.find(x => x.id === 'd1447');
if (!anchor || anchor.name !== '園田' || anchor.text !== 'そんなことが' || anchor.jump !== 'd219') {
  throw new Error(`d1447 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d593', '半世紀越し'],
  ['d673', '返しそびれて'],
  ['d219', '封を開いた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['開ける前に', '謝らなくて', '読むところ', '半歩下が']) {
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
  const hits = { ['d' + START]: new Set(), d1447: new Set(), d219: new Set() };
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
if (before.hits.d1447.size === 0 || !sameSet(before.hits.d1447, before.hits.d219)) {
  throw new Error(`d1447/d219 states before mismatch: ${[...before.hits.d1447]} vs ${[...before.hits.d219]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '開けることを急かす材料にも、謝罪の代金にもせず、読むところは園田さんの側に置く言い直しだった。園田さんは、震える指を封筒へかけた。', jump: 'd219' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1447)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d219, before.hits.d219)) {
  throw new Error(`d219 merge mismatch: ${[...after.hits.d219]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1447->d${START}, merge d219; states=${before.hits.d1447.size}; ends=${ends.join(',')}`);
