// W2 質的改善：桜編 a1007 saw 回収 else 経路（saw<1、a1016-a1023）の
// 「あの夜、裏口の影、気づいてたよ。見なかったふりで、待ってくれた。
// 明日、缶は返す。でも本当のことは、まだ言えないの」への履行欠落解消。
// 見なかったふりを優しさの証明にも、待ったことを貸しにもせず、
// ふりをやめて見ていることを認める選び直し a2562 以降を else 経路だけに
// 挿入し、a282 へ接続。
// 診断（2026-12-25 00:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// 筆頭の桜 a1007 saw else 経路は回収台詞から翌日の場面 a282 へ直行し、
// 「見なかったふりで待ってくれた」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：then 経路 a2544 以降が缶の返却と清算の
// 切り分け、a2329 以降が影にいたことと見守りの証明・出てくるかどうかは
// 彼女の決めることの軸であるのに対し、ここでは「ふり」そのもの——
// 気づかれていたのに見なかったふりを続けたことを優しさにも貸しにも
// せず、今ふりをやめて見ていると認める——という軸が別であることを
// 現行テキストで確認して対象にした（「ふりをやめ」「見てます」
// 「ふりはもう」「ふりでした」「見てました」は桜編に未使用）。
// 対応：a1023 の jump を a282 から新規場面へ付け替え、else 経路だけに
// 挿入した（a1007 の branch 自体は不変。then 経路は a2561 から
// 従来どおり a282 へ合流）。
// 新規場面では悠太が「見てました。ふりでした」と認め、さくらが
// 「ふりはもういいよ」と小さく衝突する。悠太は気づかれているのに
// ふりを続けるのが逃げだったと認め、「見なかったふりを優しさに
// しません。待ったことも貸しにしません」と選び直す。さくらは
// 「じゃあ今も見てていいの。言えない日も」と受ける。地の文で
// ふりを優しさにも待ったことを貸しにもせず a282 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1023 へ到達する状態が saw<1 のみ・
// a282 へ到達する状態が saw 両型であること、変更後に新規場面へ到達する
// 状態が saw<1 のみ・a282 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの夜、裏口の影、気づいてたよ。見なかったふりで、待ってくれた。明日、缶は返す。でも本当のことは、まだ言えないの」——さくらはそう言った。でも見なかったふりは、見ていなかったことではなかった。'],
  ['悠太', '見てました'],
  ['悠太', 'ふりでした'],
  ['さくら', 'ふりはもう', 'serious'],
  ['さくら', 'いいよ', 'serious'],
  ['悠太', '気づいてるのに'],
  ['悠太', 'ふりを続けるのが'],
  ['悠太', '逃げでした'],
  ['さくら', '見てていいよ', 'serious'],
  ['悠太', '見なかったふりを'],
  ['悠太', '優しさにしません'],
  ['悠太', '待ったことも'],
  ['悠太', '貸しにしません'],
];
const TAIL = [
  ['さくら', 'じゃあ今も', 'smile'],
  ['さくら', '見てていいの', 'smile'],
  ['さくら', '言えない日も', 'smile'],
];
const START = 2562;

const branchNode = g.scenes.find(x => x.id === 'a1007');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'saw', min: 1, then: 'a1008', else: 'a1016' })) {
  throw new Error(`a1007 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1023');
if (!tail || tail.name !== 'さくら' || tail.text !== 'まだ言えないの。' || tail.jump !== 'a282') {
  throw new Error(`a1023 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('a282').slice().sort().join(',') !== 'a1023,a2561') {
  throw new Error(`a282 predecessors mismatch: ${JSON.stringify(predsOf('a282'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1017', '裏口の影'],
  ['a1019', '見なかったふりで'],
  ['a1021', '明日、缶は返す'],
  ['a282', '翌日、藤堂は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['ふりをやめ', '見てます', 'ふりはもう', 'ふりでした', '見てました']) {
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
  const hits = { ['a' + START]: new Set(), a1023: new Set(), a282: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`saw=${f.saw || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a1023.size === 0 || ![...before.hits.a1023].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1023 states before mismatch: ${[...before.hits.a1023]}`);
}
if (![...before.hits.a282].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a282].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a282 states before mismatch: ${[...before.hits.a282]}`);
}

g.scenes.find(x => x.id === 'a1023').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜裏口の影に気づいていて、見なかったふりで待たれたことを、「明日、缶は返す」でふりへの返済にせず、言えない日をふりを続ける理由として帳消しにもせず、彼女が自分の言葉で「じゃあ今も見てていいの。言えない日も」と言えるふりをやめたままであるよう、見なかったふりを優しさの証明にも、待ったことを貸しにもしないための手だった。さくらは缶を抱えたまま、まっすぐこちらを見た。', jump: 'a282' });
const after = explore();
const startHits = after.hits['a' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a282].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a282].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a282 merge mismatch: ${[...after.hits.a282]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a282').slice().sort().join(',') !== 'a2561,' + CLOSE) {
  throw new Error(`a282 predecessors after edit mismatch: ${JSON.stringify(predsOf('a282'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1023->a${START}, merge a282; ends=${[...after.endsReached].join(',')}`);
