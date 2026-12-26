// W2 質的改善：美咲編 b1656-b1658 多段判定の回収型 b1667
// （s1=1,s2=1,s3=0）の回収台詞「傘はそのまま、返したけど。
// あの日と台帳、二つが背中を押してくれた。だから、言えた」への
// 履行欠落解消。返した傘を欠けた一つにせず、二つを「二つで足りた」
// 足し算にもせず、返したまま・押されたままで聞く選び直し
// b2980 以降をこの経路だけに挿入し、b243 へ接続。
// 診断（2026-12-26 12:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補から b1667 型を
// 対象にした。分岐直前の b1944-b1971 は五年を手柄にしない・言えたのは
// 私という軸、s1=0 型は守った場所を言えたことの代わりにしない軸、
// s1=s2=s3=1 型は全部を束ねない軸、合流直後の b243 以降は悠太の告白で、
// ここでは返したものの帰属——そのまま返した傘は欠けた一つではなく、
// あの日と台帳の二つも足りた数ではなく、押されたまま言ったのは彼女——
// という軸が別であることを現行テキストで確認して対象にした
// （「返したまま」「欠けたまま」「二つで」「足りた」は美咲編に未使用）。
// 対応：b1672 の jump を b243 から新規場面へ付け替え、この経路だけに
// 挿入した（b1656-b1658 の branch 自体は不変。他の回収型は従来どおり
// b243 へ合流）。新規場面では悠太が「傘は返したままでも、二つで
// 足りたんですね」と受け取り直し、美咲が「返した傘を、欠けたままに
// するの？」と小さく衝突する。悠太は傘もあれば全部そろうと思って
// いた逃げを認め、美咲の「傘は返したまま。あの日と台帳が押しただけ。
// 言えたのは私だよ」へ「返したままにします。二つもそのまま聞きます」
// と選び直す。美咲は「じゃあ、返したまま、二つに押されたまま聞いてね」
// と受ける。地の文で返した傘を欠けた一つにも二つで足りた足し算にも
// せず b243 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1672 へ到達する状態が
// s1=1,s2=1,s3=0 のみ・b243 へ到達する状態が複数型であること、変更後に
// 新規場面へ到達する状態が同条件のみ・b243 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「傘はそのまま、返したけど。あの日と台帳、二つが背中を押してくれた。だから、言えた」——美咲さんはそう言った。でも返した傘は、欠けた一つではなかった。'],
  ['悠太', '傘は返した'], ['悠太', 'ままでも、'], ['悠太', '二つで足り'], ['悠太', 'たんですね'],
  ['美咲', '返した傘を、', 'sad'], ['美咲', '欠けたまま', 'sad'], ['美咲', 'にするの？', 'sad'],
  ['悠太', '傘もあれば、'], ['悠太', '全部そろうと'], ['悠太', '思っていました'],
  ['美咲', '傘は返した', 'serious'], ['美咲', 'まま。あの日と', 'serious'], ['美咲', '台帳が押した', 'serious'], ['美咲', 'だけ。言えた', 'serious'], ['美咲', 'のは私だよ', 'serious'],
  ['悠太', '返したまま'], ['悠太', 'にします。'], ['悠太', '二つもその'], ['悠太', 'まま聞きます'],
];
const TAIL = [
  ['美咲', 'じゃあ、返した', 'smile'], ['美咲', 'まま、二つに', 'smile'], ['美咲', '押されたまま', 'smile'], ['美咲', '聞いてね', 'smile'],
];
const START = 2980;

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
const tail = g.scenes.find(x => x.id === 'b1672');
if (!tail || tail.name !== '美咲' || tail.text !== 'だから、言えた。' || tail.jump !== 'b243') {
  throw new Error(`b1672 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'b1672,b1678,b2954,b2979') {
  throw new Error(`b243 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1667', '傘はそのまま、'], ['b1669', 'あの日と台帳、'], ['b1671', '押してくれた。'], ['b243', '美咲さん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['返したまま', '欠けたまま', '二つで', '足りた']) {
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
  const hits = { ['b' + START]: new Set(), b1672: new Set(), b243: new Set() };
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
const isTarget = s => s === 's1=1,s2=1,s3=0';
const before = explore();
if (before.hits.b1672.size === 0 || ![...before.hits.b1672].every(isTarget)) {
  throw new Error(`b1672 states before mismatch: ${[...before.hits.b1672]}`);
}
if (![...before.hits.b243].some(isTarget) || ![...before.hits.b243].some(s => !isTarget(s))) {
  throw new Error(`b243 states before mismatch: ${[...before.hits.b243]}`);
}

g.scenes.find(x => x.id === 'b1672').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '傘をそのまま返したことを欠けた一つにも、あの日と台帳の二つを二つで足りたという足し算にもせず、彼女が自分の言葉で「じゃあ、返したまま、二つに押されたまま聞いてね」と言えるよう、返した傘は返したまま、二つに押された背中は押されたまま聞くための手だった。美咲さんは笑ったまま、まっすぐ俺を見た。', jump: 'b243' });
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
const expected = predsBefore.filter(id => id !== 'b1672').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b243 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1672->b${START}, merge b243; ends=${[...after.endsReached].join(',')}`);
