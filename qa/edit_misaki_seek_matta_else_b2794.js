// W2 質的改善：美咲編 b1575 seek else 経路（seek=0）の
// 「あの時、雨を待つって決めた。店長を信じて、五年を信じて。
// その答えが、今、ここにいる」への履行欠落解消。
// 待つと決めて信じた五年を、今ここにいることの正解にも、
// 信じたことが報われた証明にも、待った夜を閉じる理由にもせず、
// 待ったまま・信じたまま、今ここにいるのは今の彼女である
// 選び直し b2794 以降をこの経路だけに挿入し、b2222 へ接続。
// 診断（2026-12-26 00:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランの次回候補
// b1575 else 経路を照合し、回収台詞 b1582-b1587 から合流点 b2222 へ
// 直行し、「その答えが、今、ここにいる」自体への現在場面の受け取りが
// 無いことを現行テキストで確認した。選択時の else 経路 b2534 以降は
// 「変えられない」を待つ理由にしない軸、合流直後 b2222 以降は
// バックヤード／レジの助けを「言える」の理由にしない軸で、ここでは
// 待つことの帰属——待って信じた五年は今ここにいることの答え合わせ
// ではなく、今ここにいるのは今の彼女である——という軸が別であることを
// 確認して対象にした（「待ったまま」「信じたまま」は美咲編に未使用）。
// 対応：b1587 の jump を b2222 から新規場面へ付け替え、この経路だけに
// 挿入した（b1575 の branch 自体は不変。then 経路は b2766-b2793 から
// 従来どおり合流）。新規場面では悠太が「待って信じた五年が正解だったと
// 言いたいです」と受け取り直し、美咲が「待った五年を正解にしないで」と
// 小さく衝突する。悠太は信じたことが報われたと思えれば待った夜を
// 閉じられる気がした逃げを認め、美咲の「信じたのは私。待ったのも私。
// 今ここは、今の私だよ」へ「待ったままにします。答えは、あなたが
// 決めてください」と選び直す。美咲は「じゃあ、待ったまま、今ここに
// いる。会えたんだね」と受ける。地の文で待ったことを正解にも報いの
// 証明にも閉じる理由にもせず b2222 へ接続した。合流直後の助けの軸は、
// 待ったまま・今ここは今の私のままの続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1587 へ到達する状態が seek=0 のみ・
// b2222 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b2222 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時、雨を待つって決めた。店長を信じて、五年を信じて。その答えが、今、ここにいる」——美咲さんはそう言った。でも待つと決めて信じた五年が、今ここにいることの答え合わせではなかった。'],
  ['悠太', '待って信じた'],
  ['悠太', '五年が'],
  ['悠太', '正解だったと'],
  ['悠太', '言いたいです'],
  ['美咲', '待った五年を', 'sad'],
  ['美咲', '正解に', 'sad'],
  ['美咲', 'しないで', 'sad'],
  ['悠太', '信じたことが'],
  ['悠太', '報われたと'],
  ['悠太', '思えれば'],
  ['悠太', '待った夜も'],
  ['悠太', '閉じられる'],
  ['悠太', '気がしました'],
  ['美咲', '信じたのは私', 'serious'],
  ['美咲', '待ったのも私', 'serious'],
  ['美咲', '今ここは', 'serious'],
  ['美咲', '今の私だよ', 'serious'],
  ['悠太', '待ったままに'],
  ['悠太', 'します。答えは'],
  ['悠太', 'あなたが'],
  ['悠太', '決めてください'],
];
const TAIL = [
  ['美咲', 'じゃあ、待った', 'laugh'],
  ['美咲', 'まま、今ここに', 'laugh'],
  ['美咲', 'いる。会えた', 'laugh'],
  ['美咲', 'んだね', 'laugh'],
];
const START = 2794;

const brNode = g.scenes.find(x => x.id === 'b1575');
if (!brNode || brNode.branch.flag !== 'seek' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1576' || brNode.branch.else !== 'b1582') {
  throw new Error(`b1575 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1587');
if (!tail || tail.name !== '美咲' || tail.text !== '今、ここにいる。' || tail.jump !== 'b2222') {
  throw new Error(`b1587 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b2222').slice().sort();
if (predsBefore.join(',') !== 'b1587,b2793') {
  throw new Error(`b2222 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1582', '雨を'],
  ['b1585', '五年を信じて'],
  ['b1586', 'その答えが'],
  ['b2222', '相沢さんへ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['待ったまま', '信じたまま']) {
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
  const hits = { ['b' + START]: new Set(), b1587: new Set(), b2222: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`seek=${f.seek || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.b1587.size === 0 || ![...before.hits.b1587].every(s => !sought(s))) {
  throw new Error(`b1587 states before mismatch: ${[...before.hits.b1587]}`);
}
if (![...before.hits.b2222].some(sought) || ![...before.hits.b2222].some(s => !sought(s))) {
  throw new Error(`b2222 states before mismatch: ${[...before.hits.b2222]}`);
}

g.scenes.find(x => x.id === 'b1587').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時、雨を待つと決めて店長と五年を信じたことを、今ここにいることの正解にも、信じたことが報われた証明にも、待った夜を閉じる理由にもせず、彼女が自分の言葉で「じゃあ、待ったまま、今ここにいる。会えたんだね」と言えるよう、待ったことは待ったまま、信じたことは信じたまま、今ここにいるのは今の彼女にするための手だった。美咲さんは小さく笑って、相沢さんを見た。', jump: 'b2222' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(s => !sought(s))) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b2222].some(sought) || ![...after.hits.b2222].some(s => !sought(s))) {
  throw new Error(`b2222 merge mismatch: ${[...after.hits.b2222]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b2222').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1587').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b2222 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1587->b${START}, merge b2222; ends=${[...after.endsReached].join(',')}`);
