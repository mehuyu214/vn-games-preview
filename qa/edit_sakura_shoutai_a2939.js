// W2 質的改善：桜編 a58 区間（長地の文なし17ノード）の履行欠落解消。
// さくらは「お願いがあるの。今度の日曜、わたしの写真展、来て？」と
// 誘ったのに、悠太は「写真展？　初個展か」と聞き返すだけで返事をせず、
// ミキの搬入・店主の祝杯の掛け合いのまま翌日の地の文（a65）へ直行して
// いた。そのままでは招待への返事が曖昧なまま流れ、翌日から通い始める
// ことが「なんとなく」として閉じてしまう。招待を行かなければならない
// 義務にも、行くことが彼女への証明にもせず、返事は自分の言葉でして
// 自分の足で見に行く選び直し a2939 以降を a554 の直後に挿入し、
// a65 へ接続する。
// 診断（2027-01-02 14:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び直し
// がある処理済み区間と告白・ED直前・H等の山場区間を除いた17ノードの
// 桜編 a58 区間を現行テキストで確認した。区間直前の a1974／a2128 は
// 見張ること・詰めることの軸、区間直後の a66 以降は「迷ったら両方」を
// 選ぶことの肩代わりにしない軸であるのに対し、ここでは「来て？」への
// 返事の受け取り方——義務にするのか、証明にするのか、曖昧なまま流す
// のか——という軸が別であることを確認した（新規フレーズ「招待」
// 「自分の足」は桜編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a554 到達状態と a65 到達状態が
// 同集合であること、変更後に新規場面到達状態が a554 と同集合で
// a65 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「今度の日曜、わたしの写真展、来て？」——さくらのお願いに、俺はまだ返事をしていなかった。聞き返しただけで、祝杯の掛け合いに流れてしまった。このまま曖昧にするのは、招待への答えじゃない。'],
  ['悠太', 'さくら、'],
  ['悠太', '日曜の返事、'],
  ['悠太', 'まだだった'],
  ['さくら', '……うん'],
  ['悠太', '行きます'],
  ['さくら', 'ほんと？'],
  ['悠太', '義務じゃなくて、'],
  ['悠太', '見たいから'],
  ['さくら', '証明みたいに'],
  ['さくら', '言わないで'],
  ['悠太', '証明でもなくて、'],
  ['悠太', '自分の足で'],
  ['悠太', '見に行きます'],
  ['さくら', '……じゃあ、'],
  ['さくら', '待ってる'],
  ['悠太', 'はい。日曜に'],
  ['さくら', 'うん、日曜に'],
];
const START = 2939;

const anchor = g.scenes.find(x => x.id === 'a554');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '胃が抗議している）' || anchor.jump !== 'a65') {
  throw new Error(`a554 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a603', 'お願いがあるの。'],
  ['a346', '今度の日曜、'],
  ['a739', '、来て？'],
  ['a65', '翌日から、俺は半ば居候のように写真館へ通った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['招待', '自分の足']) {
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
  const hits = { ['a' + START]: new Set(), a554: new Set(), a65: new Set() };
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
if (before.hits.a554.size === 0 || !sameSet(before.hits.a554, before.hits.a65)) {
  throw new Error(`a554/a65 states before mismatch: ${[...before.hits.a554]} vs ${[...before.hits.a65]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '招待を義務にも、行くことを彼女への証明にもせず、返事は自分の言葉でして自分の足で見に行く言い直しだった。さくらは小さく笑って、空いたグラスを片付け始めた。', jump: 'a65' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a554)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a65, before.hits.a65)) {
  throw new Error(`a65 merge mismatch: ${[...after.hits.a65]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a554->a${START}, merge a65; states=${before.hits.a554.size}; ends=${ends.join(',')}`);
