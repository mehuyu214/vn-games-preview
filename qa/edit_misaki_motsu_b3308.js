// W2 質的改善：美咲編 b172 区間（長地の文なし100ノード）の履行欠落解消。
// 傘の中から出てきた手紙を前に、悠太は「手、震えてますよ。
// 大丈夫ですか、俺が持ちましょうか」と言うが、持つ手を貸すことと
// 代わりに読むことの区別への受け取りが無かった。
// 持つだけにして読む声は彼女のままにする選び直し b3308 以降を
// b900 の直後に挿入し、b181 へ接続する。
// 診断（2026-12-30 18:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文なし
// 区間を経路ベースで再走査し、最長の美咲編 b172-b425 区間を現行
// テキストで確認した（新規フレーズは美咲編に未使用であることを
// 機械確認）。区間末尾の b2182 以降は「全部聞く」を答えの請求に
// しない軸であり、持つ手と読む声の軸とは別。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b900・b181 へ到達する状態集合が
// 一致すること、変更後に新規場面・b181 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「俺が持ちましょうか」――震える手を見て、俺は手紙ごと引き受けそうになった。持つことと、代わりに読むことは違う。読む声まで引き受ければ、父の言葉は彼女の声を通らなくなる。'],
  ['悠太', '持つだけに'],
  ['悠太', 'しますね'],
  ['悠太', '代わりに'],
  ['悠太', '読みません'],
  ['美咲', '……声は、'],
  ['美咲', 'わたしの声で'],
  ['悠太', '止まっても'],
  ['悠太', 'いいですよ'],
  ['美咲', '震えてても、'],
  ['美咲', '読むのは私'],
];
const START = 3308;

const anchor = g.scenes.find(x => x.id === 'b900');
if (!anchor || anchor.name !== '悠太' || !(anchor.text || '').includes('持ちましょうか') || anchor.jump !== 'b181') {
  throw new Error(`b900 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b180', '読みますか'],
  ['b919', '震えてますよ'],
  ['b181', '雨の日は'],
  ['b549', '父の言葉だ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['持つだけ', '代わりに読', '読む声', '震えてても', 'わたしの声で', '読むのは私']) {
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
  const hits = { ['b' + START]: new Set(), b900: new Set(), b181: new Set() };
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
if (!sameSet(before.hits.b900, before.hits.b181) || before.hits.b900.size === 0) {
  throw new Error(`b900/b181 states before mismatch: ${[...before.hits.b900]} vs ${[...before.hits.b181]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '持つ手を貸すことを代わりに読むことにも、震える手を理由に読む声を取り上げることにもせず、持つだけにして、彼女の声で父の言葉が読まれるのを待った。', jump: 'b181' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b900)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b181, before.hits.b181)) {
  throw new Error(`b181 merge mismatch: ${[...after.hits.b181]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b900->b${START}, merge b181; states=${before.hits.b900.size} ${[...before.hits.b900].join(' ')}; ends=${ends.join(',')}`);
