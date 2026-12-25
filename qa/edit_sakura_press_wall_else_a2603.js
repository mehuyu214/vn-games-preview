// W2 質的改善：桜編 a1054 press else 経路（press<1）の
// 「あの時、小さな展示提案してくれたね。店の壁から、今日の個展だよ。
// 居場所を、くれた。今夜、本当のことを言えるの」への履行欠落解消。
// 小さな展示の提案を、店の壁から個展まで広がった証明にも始まりの所有にも、
// 居場所をくれたことを今夜言える理由にもせず、店の壁も個展も彼女である
// ままの選び直し a2603 以降をこの経路だけに挿入し、a521 へ接続。
// 診断（2026-12-25 19:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランで a1054
// then 経路を対応済みで、else 経路が回収台詞 a1062-a1068 から合流点
// a521「……ねえ悠太。」へ直行し、「店の壁から、今日の個展」「居場所を、
// くれた」自体への現在場面の受け取りが無いことを現行テキストで確認した。
// 合流直後は告白場面そのもので、衝突の軸は重ならない。ここでは壁と個展の
// 現在——提案は始まりの所有ではなく、広がったことは大きくなった証明では
// なく、店の壁も今日の個展も彼女である——という展示の帰属の軸が、
// then 経路の「見逃さなかった／言える今」の軸とも、a990 else の
// 「居場所は借りじゃない」の軸とも別であることを確認して対象にした
// （「店の壁のまま」「個展のまま」「提案のまま」「掛けたのは」は桜編に未使用）。
// 対応：a1068 の jump を a521 から新規場面へ付け替え、この経路だけに
// 挿入した（a1054 の branch 自体は不変。then 経路は a2579-a2602 経由で
// 従来どおり a521 へ合流）。
// 新規場面では悠太が「店の壁から個展まで広がりましたね」と受け取り直し、
// さくらが「広がったを大きくなった証明にしないで」と小さく衝突する。
// 悠太は小さな展示を始まりにしたかった逃げを認め、さくらの「店の壁も
// 今日の個展もわたしだよ」へ「提案は提案のままにします。掛けたのは
// さくらさんです」と選び直す。さくらは「じゃあ、店の壁のまま、個展の
// ままだね」と受ける。地の文で提案を証明にも所有にもせず a521 へ接続した。
// 「……ねえ悠太。」は店の壁のまま・個展のままの彼女の言葉として
// 地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1068 へ到達する状態が press<1 のみ・
// a521 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a521 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの時、小さな展示提案してくれたね。店の壁から、今日の個展だよ。居場所を、くれた。今夜、本当のことを言えるの」——さくらはそう言った。でも「提案してくれた」は、店の壁の持ち主ではなかった。'],
  ['悠太', '店の壁から'],
  ['悠太', '個展まで'],
  ['悠太', '広がりましたね'],
  ['さくら', '広がったを', 'sad'],
  ['さくら', '大きくなった', 'sad'],
  ['さくら', '証明にしないで', 'sad'],
  ['悠太', '小さな展示を'],
  ['悠太', '始まりに'],
  ['悠太', 'したかった'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['さくら', '店の壁も', 'serious'],
  ['さくら', '今日の個展も', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['悠太', '提案は'],
  ['悠太', '提案のままに'],
  ['悠太', 'します'],
  ['悠太', '掛けたのは'],
  ['悠太', 'さくらさんです'],
];
const TAIL = [
  ['さくら', 'じゃあ、店の', 'serious'],
  ['さくら', '壁のまま、', 'serious'],
  ['さくら', '個展の', 'serious'],
  ['さくら', 'ままだね', 'serious'],
];
const START = 2603;

const brNode = g.scenes.find(x => x.id === 'a1054');
if (!brNode || JSON.stringify(brNode.branch) !== JSON.stringify({ flag: 'press', min: 1, then: 'a1055', else: 'a1062' })) {
  throw new Error(`a1054 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1068');
if (!tail || tail.name !== 'さくら' || tail.text !== '言えるの。' || tail.jump !== 'a521') {
  throw new Error(`a1068 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a521').slice().sort();
if (predsBefore.join(',') !== 'a1068,a2602') {
  throw new Error(`a521 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1064', '店の壁から、'],
  ['a1066', '居場所を、くれた。'],
  ['a521', '……ねえ悠太。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['店の壁のまま', '個展のまま', '提案のまま', '掛けたのは']) {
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
  const hits = { ['a' + START]: new Set(), a1068: new Set(), a521: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const pressed = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.a1068.size === 0 || ![...before.hits.a1068].every(s => !pressed(s))) {
  throw new Error(`a1068 states before mismatch: ${[...before.hits.a1068]}`);
}
if (![...before.hits.a521].some(pressed) || ![...before.hits.a521].some(s => !pressed(s))) {
  throw new Error(`a521 states before mismatch: ${[...before.hits.a521]}`);
}

g.scenes.find(x => x.id === 'a1068').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時小さな展示を提案したことを、店の壁から今日の個展まで広がった証明にも、提案を始まりの所有にも、居場所をくれたことを今夜本当のことを言える理由にもせず、彼女が自分の言葉で「じゃあ、店の壁のまま、個展のままだね」と言えるよう、店の壁は店の壁のまま、個展は個展のままにするための手だった。さくらは小さく笑って、こちらを見た。', jump: 'a521' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(s => !pressed(s))) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a521].some(pressed) || ![...after.hits.a521].some(s => !pressed(s))) {
  throw new Error(`a521 merge mismatch: ${[...after.hits.a521]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a521').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1068').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a521 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1068->a${START}, merge a521; ends=${[...after.endsReached].join(',')}`);
