// W2 質的改善：セレナ編 e1006 love 回収 else 経路（love<5、e1014-e1019）の
// 「最後の言葉は、飲み込まれました。それでも、あの日の本音が、今日の判定を
// 支えましたわ」への履行欠落解消。
// 飲み込んだ最後の言葉を、あの日の本音が埋め合わせた失敗として受け取ることも、
// 本音が支えたから飲み込んだことは無かったことにする材料にすることもせず、
// 飲み込んだまま本音は本音のままの選び直し e2588 以降を else 経路だけに
// 挿入し、e1605 へ接続。
// 診断（2026-12-25 11:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ランで then 経路に
// 「届いたまま数えないまま」の受け取りを追加済みで、else 経路は回収台詞から
// 合流点 e1605 へ直行し、合流後の e1605 以降は約束を判定の支えとして
// 請求しない軸で、「飲み込まれました」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：e2564-e2587 が届いた言葉を数・合計にしない軸、
// e1605-e1640 が約束の請求にしない軸であるのに対し、ここでは判定を終えた
// 現在——言えなかった最後の言葉は言えなかったまま残り、あの日の本音は
// その代わりでも埋め合わせでもなく本音として支えた——という
// 飲み込んだことと本音の帰属の軸が別であることを現行テキストで確認して
// 対象にした（「飲み込んだまま」「本音は本音」「埋め合わせ」はセレナ編に未使用）。
// 対応：e1019 の jump を e1605 から新規場面へ付け替え、else 経路だけに
// 挿入した（e1006 の branch 自体は不変。then 経路は e2587 経由で e1605 へ合流）。
// 新規場面では悠太が「本音が、飲み込んだ分を埋めたと言いたいです」と
// 受け取り直し、セレナが「本音は、代わりじゃありませんわ」と小さく衝突する。
// 悠太は飲み込んだことを無かったことにしたかった逃げを認め、セレナの
// 「飲み込んだ日も、本音の日もわたくしですわ」へ
// 「飲み込んだまま、本音は本音のままにします」と選び直す。
// セレナは「じゃあ、飲み込んだまま、本音のままですわね」と受ける。
// 地の文で飲み込んだことを本音の埋め合わせにも本音を飲み込んだことの
// 取り消しにもせず e1605 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1019 へ到達する状態が love<5 のみ・
// e1605 へ到達する状態が love 両型であること、変更後に新規場面へ到達する
// 状態が love<5 のみ・e1605 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最後の言葉は、飲み込まれました。それでも、あの日の本音が、今日の判定を支えましたわ」——セレナはそう言った。でも「それでも」は、飲み込んだ分を本音が埋めたという意味ではなかった。'],
  ['悠太', 'でも、本音が'],
  ['悠太', '飲み込んだ分を'],
  ['悠太', '埋めたと'],
  ['悠太', '言いたいです'],
  ['セレナ', '本音は、', 'serious'],
  ['セレナ', '代わりじゃ', 'serious'],
  ['セレナ', 'ありませんわ', 'serious'],
  ['悠太', '飲み込んだことを'],
  ['悠太', '無かったことに'],
  ['悠太', 'したかっただけ'],
  ['悠太', 'かもしれません'],
  ['セレナ', '飲み込んだ日も、', 'serious'],
  ['セレナ', '本音の日も', 'serious'],
  ['セレナ', 'わたくしですわ', 'serious'],
  ['悠太', '飲み込んだまま、'],
  ['悠太', '本音は本音の'],
  ['悠太', 'ままにします'],
];
const TAIL = [
  ['セレナ', 'じゃあ、飲み込んだ', 'cry'],
  ['セレナ', 'まま、本音の', 'cry'],
  ['セレナ', 'ままですわね', 'cry'],
];
const START = 2588;

const branchNode = g.scenes.find(x => x.id === 'e1006');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'love', min: 5, then: 'e1007', else: 'e1014' })) {
  throw new Error(`e1006 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e1019');
if (!tail || tail.name !== 'セレナ' || tail.text !== '支えましたわ。' || tail.jump !== 'e1605') {
  throw new Error(`e1019 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1605').slice().sort();
if (!predsBefore.includes('e1019') || !predsBefore.includes('e2587')) {
  throw new Error(`e1605 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1014', '最後の言葉は'],
  ['e1015', '飲み込まれました'],
  ['e1017', 'あの日の本音が'],
  ['e1605', '支えましたわ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['飲み込んだまま', '本音は本音', '埋め合わせ']) {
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
  const hits = { ['e' + START]: new Set(), e1019: new Set(), e1605: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`love=${f.love || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e1019.size === 0 || ![...before.hits.e1019].every(s => +s.split('=')[1] < 5)) {
  throw new Error(`e1019 states before mismatch: ${[...before.hits.e1019]}`);
}
if (![...before.hits.e1605].some(s => +s.split('=')[1] >= 5) ||
    ![...before.hits.e1605].some(s => +s.split('=')[1] < 5)) {
  throw new Error(`e1605 states before mismatch: ${[...before.hits.e1605]}`);
}

g.scenes.find(x => x.id === 'e1019').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最後の言葉を飲み込んだことを、「それでも、あの日の本音が、今日の判定を支えましたわ」で本音が飲み込んだ分を埋めた証明にも、飲み込んだことを無かったことにする材料にも、本音を最後の言葉の代わりにもせず、彼女が自分の言葉で「じゃあ、飲み込んだまま、本音のままですわね」と言えるよう、飲み込んだ日も本音の日も彼女のままにするための手だった。セレナは涙をこらえて、まっすぐ俺を見た。', jump: 'e1605' });
const after = explore();
const startHits = after.hits['e' + START];
if (![...startHits].every(s => +s.split('=')[1] < 5) || startHits.size === 0) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1605].some(s => +s.split('=')[1] >= 5) ||
    ![...after.hits.e1605].some(s => +s.split('=')[1] < 5)) {
  throw new Error(`e1605 merge mismatch: ${[...after.hits.e1605]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1605').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1019').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1605 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1019->e${START}, merge e1605; ends=${[...after.endsReached].join(',')}`);
