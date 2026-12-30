// W2 質的改善：凛編 c04-c977 区間（長地の文なし71ノード）の履行欠落解消。
// 小野寺がコピーの仕事を全部終わらせて報告した場面で、凛は「声が大きいわ」
// と注意するだけで、悠太も内心で「謝罪の回転数だけは異常に高い」と数えて
// 笑うだけで、終わった仕事自体を誰も受け取らないまま照合の指示（c10）へ
// 進んでいた。謝る回数で人を数えることにも、凛への当てつけとして礼を言う
// ことにもせず、終わった仕事を終わった仕事として受け取る選び直し c3486
// 以降を c842 の直後に挿入し、c10 へ接続する。
// 診断（2026-12-30 12:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の凛編71ノード区間を
// 現行テキストで確認した。区間直後の c1556-c1580 はフォルダを消す手の
// 責任の軸、後段 c1659-c1685 は謝罪を見せ場にしない軸であるのに対し、
// ここでは謝る回数で人を数えることと終わった仕事の受け取りという軸が
// 別である（新規フレーズは凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c842・c10 へ到達する状態集合が
// 一致すること、変更後に新規場面・c10 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '小野寺さんは、コピーの束を抱えたまま小さくなっていた。終わった仕事の報告は、声の大きさの注意に飲み込まれていた。俺も、謝る回数を数えて笑っていた。'],
  ['悠太', '小野寺さん'],
  ['悠太', 'コピー、'],
  ['悠太', '助かりました'],
  ['小野寺', 'えっ、'],
  ['小野寺', 'あの、'],
  ['小野寺', 'ありがとう'],
  ['小野寺', 'ございます'],
];
const START = 3486;

const n842 = g.scenes.find(x => x.id === 'c842');
if (!n842 || n842.name !== '悠太' || !(n842.text || '').includes('高いんだよな') || n842.jump !== 'c10') {
  throw new Error(`c842 mismatch: ${JSON.stringify(n842)}`);
}
const checks = [
  ['c703', '見てください'],
  ['c08', '声が大きい'],
  ['c745', '謝罪の回転'],
  ['c10', '悠太'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['当てつけ', '謝る回数', '回数で人', '終わった仕事', '助かりました', 'ありがとうございます', '声の大きさ', '仕事として', '飲み込まれていた']) {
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
  const hits = { ['c' + START]: new Set(), c842: new Set(), c10: new Set() };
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
if (!sameSet(before.hits.c842, before.hits.c10) || before.hits.c842.size === 0) {
  throw new Error(`c842/c10 states before mismatch: ${[...before.hits.c842]} vs ${[...before.hits.c10]}`);
}

n842.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '謝る回数で人を数えるのはやめた。声が大きいことと、仕事が終わったことは別の話だった。凛さんへの当てつけでもなく、終わった仕事を、終わった仕事として受け取った。', jump: 'c10' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c842)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c10, before.hits.c10)) {
  throw new Error(`c10 merge mismatch: ${[...after.hits.c10]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c842->c${START}, merge c10; states=${before.hits.c842.size} ${[...before.hits.c842].join(' ')}; ends=${ends.join(',')}`);
