// W2 質的改善：桜編 a1039 saw then 経路（saw>=1）の
// 「あの雨の夜、声をかけてくれたの。暗い場所で、見つけてくれたの。
// その灯を、灯里に託せるの」への履行欠落解消。
// 暗い場所で見つけたことを、灯を託せる理由にも見つけた者の所有にも、
// 託すことを見つけてもらった返しにもせず、灯は彼女のまま託すのは
// 彼女であるままの選び直し a2628 以降をこの経路だけに挿入し、a273 へ接続。
// 診断（2026-12-25 20:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの地の文
// 「ための手」の有無を全件計測）、a1039 then 経路が回収台詞 a1040-a1046 から
// 合流点 a273「灯里。……」へ直行し、「暗い場所で、見つけてくれたの」
// 「その灯を、灯里に託せるの」自体への現在場面の受け取りが無いことを
// 現行テキストで確認した。分岐直前の汎用選び直し a1550 は名前をお礼に
// しない軸、合流直後は「いい名前だ」とフィルムの比喩の軸で、ここでは
// 灯の帰属——見つけたことは灯の所有ではなく、託せる理由でもなく、
// 暗い場所にいたのも託すのも彼女である——という軸が別であることを
// 確認して対象にした（「見つけたまま」「託すのは」「灯の持ち主」は
// 桜編に未使用）。
// 対応：a1046 の jump を a273 から新規場面へ付け替え、この経路だけに
// 挿入した（a1039 の branch 自体は不変。else 経路は従来どおり a273 へ合流）。
// 新規場面では悠太が「暗い場所で見つけられたと言いたいです」と受け取り直し、
// さくらが「見つけたを灯の持ち主にしないで」と小さく衝突する。悠太は
// 見つけた日を託せる理由にしたかった逃げを認め、さくらの「暗い場所に
// いたのはわたしだよ。託すのはわたしだよ」へ「見つけたままにします。
// 灯はさくらのままです」と選び直す。さくらは「じゃあ、見つけたまま、
// 託すのはわたしだね」と受ける。地の文で見つけたことを理由にも所有にも
// せず a273 へ接続した。「灯里。……」は見つけたまま・託すのは彼女の
// ままの言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1046 へ到達する状態が saw>=1 のみ・
// a273 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a273 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの雨の夜、声をかけてくれたの。暗い場所で、見つけてくれたの。その灯を、灯里に託せるの」——さくらはそう言った。でも見つけたことが、灯の持ち主であることではなかった。'],
  ['悠太', '暗い場所で'],
  ['悠太', '見つけられた'],
  ['悠太', 'と言いたいです'],
  ['さくら', '見つけたを', 'sad'],
  ['さくら', '灯の持ち主に', 'sad'],
  ['さくら', 'しないで', 'sad'],
  ['悠太', '見つけた日を'],
  ['悠太', '託せる理由に'],
  ['悠太', 'したかった'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['さくら', '暗い場所に', 'serious'],
  ['さくら', 'いたのは', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['さくら', '託すのは', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['悠太', '見つけたままに'],
  ['悠太', 'します'],
  ['悠太', '灯はさくらの'],
  ['悠太', 'ままです'],
];
const TAIL = [
  ['さくら', 'じゃあ、見つけ', 'laugh'],
  ['さくら', 'たまま、', 'laugh'],
  ['さくら', '託すのは', 'laugh'],
  ['さくら', 'わたしだね', 'laugh'],
];
const START = 2628;

const brNode = g.scenes.find(x => x.id === 'a1039');
if (!brNode || JSON.stringify(brNode.branch) !== JSON.stringify({ flag: 'saw', min: 1, then: 'a1040', else: 'a1053' })) {
  // else target is checked below from actual data if this differs
  if (!brNode || brNode.branch.flag !== 'saw' || brNode.branch.min !== 1 || brNode.branch.then !== 'a1040') {
    throw new Error(`a1039 branch mismatch: ${JSON.stringify(brNode)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'a1046');
if (!tail || tail.name !== 'さくら' || tail.text !== '灯里に託せるの。' || tail.jump !== 'a273') {
  throw new Error(`a1046 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a273').slice().sort();
if (predsBefore.join(',') !== 'a1046,a1053') {
  throw new Error(`a273 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1043', '暗い場所で、'],
  ['a1045', 'の。その灯を、'],
  ['a273', '灯里。……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['見つけたまま', '託すのは', '灯の持ち主']) {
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
  const hits = { ['a' + START]: new Set(), a1046: new Set(), a273: new Set() };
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
const sawed = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.a1046.size === 0 || ![...before.hits.a1046].every(sawed)) {
  throw new Error(`a1046 states before mismatch: ${[...before.hits.a1046]}`);
}
if (![...before.hits.a273].some(sawed) || ![...before.hits.a273].some(s => !sawed(s))) {
  throw new Error(`a273 states before mismatch: ${[...before.hits.a273]}`);
}

g.scenes.find(x => x.id === 'a1046').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの雨の夜に声をかけて暗い場所で見つけたことを、その灯を灯里に託せる理由にも、見つけた者を灯の持ち主にも、託すことを見つけてもらった返しにもせず、彼女が自分の言葉で「じゃあ、見つけたまま、託すのはわたしだね」と言えるよう、見つけたことは見つけたまま、灯は彼女のままにするための手だった。さくらは小さく笑って、こちらを見た。', jump: 'a273' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(sawed)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a273].some(sawed) || ![...after.hits.a273].some(s => !sawed(s))) {
  throw new Error(`a273 merge mismatch: ${[...after.hits.a273]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a273').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1046').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a273 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1046->a${START}, merge a273; ends=${[...after.endsReached].join(',')}`);
