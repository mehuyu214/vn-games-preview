// W2 質的改善：桜編 a33 区間（長地の文なし38ノード）の履行欠落解消。
// 藤堂の初来店でさくらは未現像ロールを「ありません」と言い切り、
// 悠太は「嘘の顔だ」と気づくが、藤堂の「では、失礼しました」の後に
// a44 の地の文へ直行していた。そのままでは気づいたことは、
// 藤堂の前で暴くか、見なかったことにするかになってしまう。
// どちらにもせず、今は聞かず、嘘ごと預かってあとで聞く選び直し
// a2906 以降を a43 の直後に挿入し、a44 へ接続する。
// 直後の a44 でベルが鳴りさくらの指先がカウンターを押さえる前に、
// 気づいた側の受け取り方を置く伏線になる。
// 診断（2027-01-02 00:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文
// （地の文40字以上）なし区間を経路ベースで再走査し、末尾が挿入済み
// 選び直しの処理済み区間（桜編 a66・a85・a148・a14・a162、美咲編
// b213・b173・b148・b79、凛編 c33・c175・c185・c105、優奈編 d71・
// d182・d143・d87・d03、セレナ編 e77・e09・e158 等）と、告白・
// 手紙開封の山場区間（優奈編 d243・d213）を除く最長38ノードの
// 桜編 a33 区間を対象にした。区間直前の a32 は藤堂来店の地の文、
// 区間直後の a44 以降は退店と店の日常であるのに対し、ここでは
// 「嘘の顔」に気づいた側の受け取り方——暴くのか、見なかったことに
// するのか——という軸が別であることを確認した（新規フレーズ
// 「あとで聞く」「今は聞かない」「嘘ごと」は桜編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a43 到達状態と a44 到達状態が
// 同集合であること、変更後に新規場面到達状態が a43 と同集合で
// a44 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「ありません」——さくらの声は、平らだった。嘘の顔だと気づいたことを、藤堂さんの前で暴けば彼女を追い詰める。見なかったことにすれば、嘘ごと置いていくことになる。どちらでもない受け取り方が要る。俺は小声で言った。'],
  ['悠太', 'さくら'],
  ['さくら', '……なに'],
  ['悠太', '今は聞かない'],
  ['さくら', 'え'],
  ['悠太', 'あとで聞く'],
  ['悠太', '嘘ごと、預かる'],
  ['さくら', '……見てたの'],
  ['悠太', 'うん。だから'],
  ['悠太', '今は、店の顔で'],
  ['悠太', '送り出そう'],
  ['さくら', '……うん'],
  ['さくら', 'あとで、ね'],
  ['悠太', 'あとで'],
];
const START = 2906;

const anchor = g.scenes.find(x => x.id === 'a43');
if (!anchor || anchor.name !== '藤堂' || anchor.text !== 'では、失礼しました' || anchor.jump) {
  throw new Error(`a43 mismatch: ${JSON.stringify(anchor)}`);
}
const ai = g.scenes.findIndex(x => x.id === 'a43');
if (g.scenes[ai + 1].id !== 'a44') throw new Error('a43 next is not a44');
const checks = [
  ['a37', '……ありません。'],
  ['a784', '嘘の顔だ'],
  ['a44', '男は丁寧に頭を下げて'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['あとで聞く', '今は聞かない', '嘘ごと']) {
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
  const hits = { ['a' + START]: new Set(), a43: new Set(), a44: new Set() };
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
if (before.hits.a43.size === 0 || !sameSet(before.hits.a43, before.hits.a44)) {
  throw new Error(`a43/a44 states before mismatch: ${[...before.hits.a43]} vs ${[...before.hits.a44]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '気づいた嘘を、藤堂さんの前で暴くことにも、見なかったことにもせず、今は聞かずに嘘ごと預かってあとで聞く言い直しだった。さくらは、カウンターの指先を少しだけ緩めた。', jump: 'a44' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a43)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a44, before.hits.a44)) {
  throw new Error(`a44 merge mismatch: ${[...after.hits.a44]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a43->a${START}, merge a44; states=${before.hits.a43.size}; ends=${ends.join(',')}`);
