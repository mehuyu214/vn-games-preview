// W2 質的改善：桜編 a1007 saw 回収 then 経路（saw>=1、a1008-a1015）の
// 「あの夜、声をかけてくれたよね。缶のことも、聞いてくれた。
// 明日、缶は返す。でも本当のことは、まだ言えないの」への履行欠落解消。
// 缶を返すことを清算にも、言えないことを関係の終わりにもせず、
// 缶だけ返しても終わりじゃない選び直し a2544 以降を then 経路だけに
// 挿入し、a282 へ接続。
// 診断（2026-12-24 23:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// 筆頭の桜 a1007 saw then 経路は回収台詞から翌日の場面 a282 へ直行し、
// 「明日、缶は返す」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：直前の a990 press 両経路（a2493 以降・
// a2518 以降）が個展を開けた手の所有と居場所の負債否定の軸であるのに
// 対し、ここでは物の返却と関係の継続の切り分け——缶を返すのは清算では
// なく、言えないまま缶だけ返しても終わりではない——という軸が別で
// あることを現行テキストで確認して対象にした（「缶を返す」「清算」
// 「区切り」「終わりじゃない」「返したら終わり」「缶だけ」は桜編に未使用）。
// 対応：a1015 の jump を a282 から新規場面へ付け替え、then 経路だけに
// 挿入した（a1007 の branch 自体は不変。else 経路は a1023 から
// 従来どおり a282 へ合流）。
// 新規場面では悠太が「缶を返したら終わりですか」と受け取り直し、
// さくらが「缶だけ返しても終わりじゃないよ」と小さく衝突する。
// 悠太は言えないまま物だけ返すのが清算みたいだと認め、さくらの
// 「返すのは缶だけだよ」へ「缶を返すことは清算にしません。言えない
// ことも終わりにしません」と選び直す。さくらは「じゃあ、缶を返した
// 明日も、ここにいていいの」と受ける。地の文で缶の返却を清算にも
// 言えないことを終わりにもせず a282 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1015 へ到達する状態が saw>=1 のみ・
// a282 へ到達する状態が saw 両型であること、変更後に新規場面へ到達する
// 状態が saw>=1 のみ・a282 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの夜、声をかけてくれたよね。缶のことも、聞いてくれた。明日、缶は返す。でも本当のことは、まだ言えないの」——さくらはそう言った。でも缶を返すことと、本当のことを言えないことは、清算ではなかった。'],
  ['悠太', '缶を返したら'],
  ['悠太', '終わりですか'],
  ['さくら', '缶だけ返しても', 'serious'],
  ['さくら', '終わりじゃないよ', 'serious'],
  ['悠太', '言えないまま'],
  ['悠太', '物だけ返すのが'],
  ['悠太', '清算みたいで'],
  ['さくら', '返すのは', 'serious'],
  ['さくら', '缶だけだよ', 'serious'],
  ['悠太', '缶を返すことは'],
  ['悠太', '清算にしません'],
  ['悠太', '言えないことも'],
  ['悠太', '終わりにしません'],
];
const TAIL = [
  ['さくら', 'じゃあ、缶を', 'smile'],
  ['さくら', '返した明日も', 'smile'],
  ['さくら', 'ここにいていいの', 'smile'],
];
const START = 2544;

const branchNode = g.scenes.find(x => x.id === 'a1007');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'saw', min: 1, then: 'a1008', else: 'a1016' })) {
  throw new Error(`a1007 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1015');
if (!tail || tail.name !== 'さくら' || tail.text !== 'まだ言えないの。' || tail.jump !== 'a282') {
  throw new Error(`a1015 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a282').slice().sort().join(',') !== 'a1015,a1023') {
  throw new Error(`a282 predecessors mismatch: ${JSON.stringify(predsOf('a282'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1009', '声をかけて'],
  ['a1013', '明日、缶は返す'],
  ['a282', '翌日、藤堂は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['缶を返す', '清算', '区切り', '終わりじゃない', '返したら終わり', '缶だけ']) {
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
  const hits = { ['a' + START]: new Set(), a1015: new Set(), a282: new Set() };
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
if (before.hits.a1015.size === 0 || ![...before.hits.a1015].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`a1015 states before mismatch: ${[...before.hits.a1015]}`);
}
if (![...before.hits.a282].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a282].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a282 states before mismatch: ${[...before.hits.a282]}`);
}

g.scenes.find(x => x.id === 'a1015').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜声をかけて缶のことも聞いてくれたことを、「明日、缶は返す」で缶の清算にせず、言えない日を終わりの日として帳消しにもせず、彼女が自分の言葉で「缶を返した明日も、ここにいていいの」と言える缶だけ返しても終わりでないままであるよう、缶を返すことを清算にも、本当のことが言えないことを終わりにもしないための手だった。さくらは缶を、静かに抱え直した。', jump: 'a282' });
const after = explore();
const startHits = after.hits['a' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a282].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a282].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a282 merge mismatch: ${[...after.hits.a282]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a282').slice().sort().join(',') !== 'a1023,' + CLOSE) {
  throw new Error(`a282 predecessors after edit mismatch: ${JSON.stringify(predsOf('a282'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1015->a${START}, merge a282; ends=${[...after.endsReached].join(',')}`);
