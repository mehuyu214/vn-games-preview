// W2 質的改善：美咲編 b1656-b1658 多段判定の回収型 b1673
// （s1=1,s2=0）の回収台詞「台帳は、後回しだった。でもあの日と、
// 傘の手紙が、背中を押した。だから、言えた」への履行欠落解消。
// 台帳を後回しにしたことを、あの日と傘の手紙が背中を押したことで
// なかったことにも、言えたことで「後で必ず二人で」（b1905-b1907）の
// 約束が果たされたことにもせず、後回しのまま・押されたままで聞く
// 選び直し b3005 以降をこの経路だけに挿入し、b243 へ接続。
// 診断（2026-12-26 13:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補から b1673 型を
// 対象にした。s2=0 は棚卸しを先にして台帳を後回しにした経路で、
// 選択直前の b1904-b1907 で悠太は「棚卸しなら、後で必ず二人で、
// 約束します」と約束しているが、回収型 b1673-b1678 はその約束に
// 触れず b243（悠太の告白）へ直行していた。分岐直前の b1944-b1971 は
// 五年を手柄にしない・言えたのは私という軸、s1=0 型は守った場所を
// 言えたことの代わりにしない軸、全部型は全部を束ねない軸、傘返却型は
// 返した傘を欠けた一つにしない軸であるのに対し、ここでは後回しの
// 帰属——後回しは後回しのままで、押したのはあの日と手紙、言えたのは
// 彼女、「後で二人で」の約束は言えたことで果たされたことにならない——
// という軸が別であることを現行テキストで確認して対象にした
// （「後回しのまま」「後回しを」「言えたら済む」「果たされた」は
// 美咲編に未使用。「後で二人で」は意図的な回収として再使用）。
// 対応：b1678 の jump を b243 から新規場面へ付け替え、この経路だけに
// 挿入した（b1656-b1658 の branch 自体は不変。他の回収型は従来どおり
// b243 へ合流）。新規場面では悠太が「台帳は後回しでも、言えたんですね」
// と受け取り直し、美咲が「後回しを、言えたから消すの？」と小さく
// 衝突する。悠太は後で二人でと約束したのに言えたら済むと思っていた
// 逃げを認め、美咲の「後回しは、後回しのまま。押したのはあの日と手紙。
// 言えたのは私」へ「後回しのままにします。後で二人でやります」と
// 選び直す。美咲は「じゃあ、後で二人で。押されたまま聞いてね」と受ける。
// 地の文で後回しをなかったことにも約束が果たされたことにもせず
// b243 へ接続した。これで b1656-b1658 の回収4型すべてに対応済み。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1678 へ到達する状態が
// s1=1,s2=0 のみ・b243 へ到達する状態が複数型であること、変更後に
// 新規場面へ到達する状態が同条件のみ・b243 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「台帳は、後回しだった。でもあの日と、傘の手紙が、背中を押した。だから、言えた」——美咲さんはそう言った。でも後回しは、後回しのままだった。'],
  ['悠太', '台帳は後回し'], ['悠太', 'でも、言えた'], ['悠太', 'んですね'],
  ['美咲', '後回しを、', 'sad'], ['美咲', '言えたから', 'sad'], ['美咲', '消すの？', 'sad'],
  ['悠太', '後で二人で、と'], ['悠太', '約束したのに'], ['悠太', '言えたら済むと'], ['悠太', '思っていました'],
  ['美咲', '後回しは、', 'serious'], ['美咲', '後回しのまま。', 'serious'], ['美咲', '押したのは', 'serious'], ['美咲', 'あの日と手紙。', 'serious'], ['美咲', '言えたのは私', 'serious'],
  ['悠太', '後回しのまま'], ['悠太', 'にします。後で'], ['悠太', '二人でやります'],
];
const TAIL = [
  ['美咲', 'じゃあ、後で', 'smile'], ['美咲', '二人で。押された', 'smile'], ['美咲', 'まま聞いてね', 'smile'],
];
const START = 3005;

const brChecks = [
  ['b1656', 's1', 'b1657', 'b1679'],
  ['b1657', 's2', 'b1658', 'b1673'],
  ['b1658', 's3', 'b1659', 'b1667'],
];
for (const [id, flag, then, els] of brChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'b1678');
if (!tail || tail.name !== '美咲' || tail.text !== 'だから、言えた。' || tail.jump !== 'b243') {
  throw new Error(`b1678 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b243').slice().sort();
if (predsBefore.join(',') !== 'b1678,b2954,b2979,b3004') {
  throw new Error(`b243 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1673', '台帳は、'], ['b1674', '後回しだった。'], ['b1676', '傘の手紙が、'],
  ['b1905', '後で必ず'], ['b1906', '二人で、'], ['b243', '美咲さん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['後回しのまま', '後回しを', '言えたら済む', '果たされた']) {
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
  const hits = { ['b' + START]: new Set(), b1678: new Set(), b243: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},s2=${f.s2 || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s.startsWith('s1=1,s2=0,');
const before = explore();
if (before.hits.b1678.size === 0 || ![...before.hits.b1678].every(isTarget)) {
  throw new Error(`b1678 states before mismatch: ${[...before.hits.b1678]}`);
}
if (![...before.hits.b243].some(isTarget) || ![...before.hits.b243].some(s => !isTarget(s))) {
  throw new Error(`b243 states before mismatch: ${[...before.hits.b243]}`);
}

g.scenes.find(x => x.id === 'b1678').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '台帳を後回しにしたことを、あの日と傘の手紙が背中を押したことでなかったことにも、言えたことで「後で必ず二人で」の約束が果たされたことにもせず、彼女が自分の言葉で「じゃあ、後で二人で。押されたまま聞いてね」と言えるよう、後回しは後回しのまま、押された背中は押されたまま聞くための手だった。美咲さんは笑ったまま、まっすぐ俺を見た。', jump: 'b243' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b243].some(isTarget) || ![...after.hits.b243].some(s => !isTarget(s))) {
  throw new Error(`b243 merge mismatch: ${[...after.hits.b243]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b243').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1678').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b243 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1678->b${START}, merge b243; b1678 states=${[...before.hits.b1678].join(' ')}; ends=${[...after.endsReached].join(',')}`);
