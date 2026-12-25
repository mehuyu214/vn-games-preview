// W2 質的改善：桜編 a1039 saw else 経路（saw<1）の
// 「あの雨の夜、待ってくれた。見なかったふりで、守ってくれたの。
// その灯を、灯里に託せるの」への履行欠落解消。
// 見なかったふりで守ったことを、灯を託せる理由にも守った者の手柄にも、
// 託すことを待ってもらった返しにもせず、待っていたのも託すのも
// 彼女であるままの選び直し a2654 以降をこの経路だけに挿入し、a273 へ接続。
// 診断（2026-12-25 21:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの地の文
// 「ための手」の有無を全件計測）、a1039 else 経路が回収台詞 a1047-a1053 から
// 合流点 a273「灯里。……」へ直行し、「見なかったふりで、守ってくれたの」
// 「その灯を、灯里に託せるの」自体への現在場面の受け取りが無いことを
// 現行テキストで確認した。前ランで対応済みの then 経路（a2628-a2653）は
// 見つけたことと灯の所有の軸、合流直後は「いい名前だ」とフィルムの比喩・
// 場所で幸せを決めない軸で、ここでは見なかったふりと待つことの帰属——
// 見なかったふりで守ったことは託せる理由ではなく、待っていたのも
// 託すのも彼女である——という軸が別であることを確認して対象にした
// （「見なかったまま」「待ってたのは」「待ったまま」は桜編に未使用）。
// 対応：a1053 の jump を a273 から新規場面へ付け替え、この経路だけに
// 挿入した（a1039 の branch 自体は不変。then 経路は a2653 から従来どおり合流）。
// 新規場面では悠太が「見なかったふりで守れたと言いたいです」と受け取り直し、
// さくらが「見なかったを託せる理由にしないで」と小さく衝突する。悠太は
// 待った夜を託せる理由にしたかった逃げを認め、さくらの「待ってたのは
// わたしだよ。託すのはわたしだよ」へ「見なかったままにします。
// 灯はさくらのままです」と選び直す。さくらは「じゃあ、見なかったまま、
// 託すのはわたしだね」と受ける。地の文で見なかったふりを理由にも手柄にも
// せず a273 へ接続した。「灯里。……」は見なかったまま・託すのは彼女の
// ままの言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1053 へ到達する状態が saw<1 のみ・
// a273 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a273 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの雨の夜、待ってくれた。見なかったふりで、守ってくれたの。その灯を、灯里に託せるの」——さくらはそう言った。でも見なかったふりで守ったことが、灯を託せる理由ではなかった。'],
  ['悠太', '見なかった'],
  ['悠太', 'ふりで守れた'],
  ['悠太', 'と言いたいです'],
  ['さくら', '見なかったを', 'sad'],
  ['さくら', '託せる理由に', 'sad'],
  ['さくら', 'しないで', 'sad'],
  ['悠太', '待った夜を'],
  ['悠太', '託せる理由に'],
  ['悠太', 'したかった'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['さくら', '待ってたのは', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['さくら', '託すのは', 'serious'],
  ['さくら', 'わたしだよ', 'serious'],
  ['悠太', '見なかった'],
  ['悠太', 'ままにします'],
  ['悠太', '灯はさくらの'],
  ['悠太', 'ままです'],
];
const TAIL = [
  ['さくら', 'じゃあ、見な', 'laugh'],
  ['さくら', 'かったまま、', 'laugh'],
  ['さくら', '託すのは', 'laugh'],
  ['さくら', 'わたしだね', 'laugh'],
];
const START = 2654;

const brNode = g.scenes.find(x => x.id === 'a1039');
if (!brNode || brNode.branch.flag !== 'saw' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'a1040' || brNode.branch.else !== 'a1047') {
  throw new Error(`a1039 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1053');
if (!tail || tail.name !== 'さくら' || tail.text !== '灯里に託せるの。' || tail.jump !== 'a273') {
  throw new Error(`a1053 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'a1053,a2653') {
  throw new Error(`a273 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1049', '見なかった'],
  ['a1051', '守ってくれたの。'],
  ['a273', '灯里。……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['見なかったまま', '待ってたのは', '待ったまま']) {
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
  const hits = { ['a' + START]: new Set(), a1053: new Set(), a273: new Set() };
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
if (before.hits.a1053.size === 0 || [...before.hits.a1053].some(sawed)) {
  throw new Error(`a1053 states before mismatch: ${[...before.hits.a1053]}`);
}
if (![...before.hits.a273].some(sawed) || ![...before.hits.a273].some(s => !sawed(s))) {
  throw new Error(`a273 states before mismatch: ${[...before.hits.a273]}`);
}

g.scenes.find(x => x.id === 'a1053').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの雨の夜に見なかったふりで守ったことを、その灯を灯里に託せる理由にも、守った者の手柄にも、託すことを待ってもらった返しにもせず、彼女が自分の言葉で「じゃあ、見なかったまま、託すのはわたしだね」と言えるよう、見なかったことは見なかったまま、灯は彼女のままにするための手だった。さくらは小さく笑って、こちらを見た。', jump: 'a273' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || [...startHits].some(sawed)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a273].some(sawed) || ![...after.hits.a273].some(s => !sawed(s))) {
  throw new Error(`a273 merge mismatch: ${[...after.hits.a273]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a273').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1053').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a273 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1053->a${START}, merge a273; ends=${[...after.endsReached].join(',')}`);
