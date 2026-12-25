// W2 質的改善：桜編 a1054 press then 経路（press>=1）の
// 「あの時、中止の理由追ってくれたね。平らな声の嘘を見逃さなかった。
// 個展は、開けたよ。今夜、本当のことを言えるの」への履行欠落解消。
// 中止の理由を追い平らな声の嘘を見逃さなかったことを、今夜本当のことを
// 言える理由にも言える担保にもせず、平らな声の嘘も言える今も彼女で
// あるままの選び直し a2579 以降をこの経路だけに挿入し、a521 へ接続。
// 診断（2026-12-25 18:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。全作品の回収
// 分岐を再照合し（分岐の then／else 経路から合流点までの到達と選び直しの
// 地の文「ための手」の有無を全件計測）、a1054 then 経路が回収台詞から
// 合流点 a521「……ねえ悠太。」へ直行し、「見逃さなかった」「今夜、
// 本当のことを言えるの」自体への現在場面の受け取りが無いことを現行
// テキストで確認した。合流直後は告白場面そのもので、衝突の軸は重ならない。
// ここでは見逃さなかった現在——追ったことは今夜言える理由ではなく、
// 言える担保でもなく、平らな声の嘘も言える今も彼女である——という
// 嘘と言える今の帰属の軸が別であることを確認して対象にした
// （「見逃さなかったまま」「言える今も」「言える担保」は桜編に未使用）。
// 対応：a1061 の jump を a521 から新規場面へ付け替え、この経路だけに
// 挿入した（a1054 の branch 自体は不変。else 経路は a1068 から従来どおり
// a521 へ合流）。
// 新規場面では悠太が「見逃さなかったから、今夜言えるんですね」と
// 受け取り直し、さくらが「見逃さなかったを言える理由にしないで」と
// 小さく衝突する。悠太は追ったことを言える担保にしたかった逃げを認め、
// さくらの「平らな声の嘘も、言える今もわたしだよ」へ「追ったことを
// 言える理由にしません。言える今はそのままにします」と選び直す。
// さくらは「じゃあ、見逃さなかったまま、言える今のままだね」と受ける。
// 地の文で見逃さなかったことを言える理由にも担保にもせず a521 へ接続した。
// 「……ねえ悠太。」は見逃さなかったまま・言える今のままの彼女の言葉として
// 地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1061 へ到達する状態が press>=1 のみ・
// a521 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a521 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの時、中止の理由追ってくれたね。平らな声の嘘を見逃さなかった。個展は、開けたよ。今夜、本当のことを言えるの」——さくらはそう言った。でも「見逃さなかった」は、今夜言える理由ではなかった。'],
  ['悠太', '見逃さなかった'],
  ['悠太', 'から、今夜'],
  ['悠太', '言えるんですね'],
  ['さくら', '見逃さなかったを', 'sad'],
  ['さくら', '言える理由に', 'sad'],
  ['さくら', 'しないで', 'sad'],
  ['悠太', '追ったことを'],
  ['悠太', '言える担保に'],
  ['悠太', 'したかっただけ'],
  ['悠太', 'かもしれません'],
  ['さくら', '平らな声の嘘も', 'serious'],
  ['さくら', '言える今も', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['悠太', '追ったことを'],
  ['悠太', '言える理由に'],
  ['悠太', 'しません'],
  ['悠太', '言える今は'],
  ['悠太', 'そのままにします'],
];
const TAIL = [
  ['さくら', 'じゃあ、見逃さ', 'serious'],
  ['さくら', 'なかったまま、', 'serious'],
  ['さくら', '言える今の', 'serious'],
  ['さくら', 'ままだね', 'serious'],
];
const START = 2579;

const brNode = g.scenes.find(x => x.id === 'a1054');
if (!brNode || JSON.stringify(brNode.branch) !== JSON.stringify({ flag: 'press', min: 1, then: 'a1055', else: 'a1062' })) {
  throw new Error(`a1054 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1061');
if (!tail || tail.name !== 'さくら' || tail.text !== '言えるの。' || tail.jump !== 'a521') {
  throw new Error(`a1061 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'a1061,a1068') {
  throw new Error(`a521 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1057', '平らな声の嘘を'],
  ['a1058', '見逃さなかった。'],
  ['a521', '……ねえ悠太。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['見逃さなかったまま', '言える今も', '言える担保']) {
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
  const hits = { ['a' + START]: new Set(), a1061: new Set(), a521: new Set() };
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
if (before.hits.a1061.size === 0 || ![...before.hits.a1061].every(pressed)) {
  throw new Error(`a1061 states before mismatch: ${[...before.hits.a1061]}`);
}
if (![...before.hits.a521].some(pressed) || ![...before.hits.a521].some(s => !pressed(s))) {
  throw new Error(`a521 states before mismatch: ${[...before.hits.a521]}`);
}

g.scenes.find(x => x.id === 'a1061').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時中止の理由を追い平らな声の嘘を見逃さなかったことを、今夜本当のことを言える理由にも、追ったことを言える担保にも、平らな声の嘘を言える今で帳消しにする材料にもせず、彼女が自分の言葉で「じゃあ、見逃さなかったまま、言える今のままだね」と言えるよう、嘘は嘘のまま、言える今は言える今のままにするための手だった。さくらは小さく笑って、こちらを見た。', jump: 'a521' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(pressed)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a521].some(pressed) || ![...after.hits.a521].some(s => !pressed(s))) {
  throw new Error(`a521 merge mismatch: ${[...after.hits.a521]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a521').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1061').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a521 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1061->a${START}, merge a521; ends=${[...after.endsReached].join(',')}`);
