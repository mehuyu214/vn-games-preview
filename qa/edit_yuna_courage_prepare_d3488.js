// W2 質的改善：優奈編 d1585 courage else 経路の回収台詞
// 「作戦を練ろうと言ってくれた。手紙は、無事に届けられたの。
// 私の言葉は、まだ準備が要るの。」への履行欠落解消。
// 「作戦／準備」を、作戦通りに言えなければ言ってはいけない
// 台本にも、準備が要るから今日は何も言わなくていい先延ばしにも
// せず、準備の途中の言葉を彼女の言葉として受け取る選び直し
// d3488 以降をこの経路だけに挿入し、d2533 へ接続。
// 診断（2026-12-28 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン候補の優奈編
// d1585 courage else 経路 d1592-d1597 は回収台詞6ノードのみで
// 合流点 d2533 へ直行していた。分岐直前の d2494 は祖母の届いた
// 結果で今日を決めない軸、対経路 d3468-d3487 は背中を押したことを
// 恩返しにしない軸、合流直後の d2533 以降は今日を今日の約束に
// しない／片付けで流さない軸であるのに対し、ここでは
// 「作戦を練ろうと言ってくれた」「まだ準備が要るの」の扱い——
// 作戦が台本になるのでも、準備が先延ばしになるのでもない——
// という準備の帰属の軸が別であることを現行テキストで確認した
// （新規フレーズは優奈編に未使用）。
// 対応：d1597 の jump を d2533 から新規場面へ付け替え、この経路
// だけに挿入した（d1585 の branch 自体は不変。then 経路は
// d3487 から従来どおり d2533 へ合流）。新規場面では優奈が
// 「準備って、逃げてるみたい」と小さく衝突し、作戦通りに
// 言えなきゃと思うと認める。悠太は「作戦は台本じゃありません」
// 「準備は先延ばしじゃありません」と受け、優奈は「準備の
// 途中でも、私の言葉よ」と選び直す。地の文で作戦／準備を
// 台本にも先延ばしにもせず d2533 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1597 へ到達する状態が
// courage<3 のみ・d2533 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d2533 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「作戦を練ろうと言ってくれた。手紙は、無事に届けられたの。私の言葉は、まだ準備が要るの。」——優奈さんはそう言った。練った作戦と、届いた手紙と、準備の要る言葉が、並んでいた。'],
  ['優奈', '準備って、', 'sad'], ['優奈', '逃げてるみたい', 'sad'],
  ['悠太', '作戦は'], ['悠太', '台本じゃ'], ['悠太', 'ありません'],
  ['優奈', '作戦通りに', 'sad'], ['優奈', '言えなきゃ、', 'sad'],
  ['優奈', 'って思うの', 'sad'],
  ['悠太', '準備は'], ['悠太', '先延ばしじゃ'], ['悠太', 'ありません'],
];
const TAIL = [
  ['優奈', 'じゃあ、準備の', 'smile'], ['優奈', '途中でも、', 'smile'],
  ['優奈', '私の言葉よ', 'smile'],
  ['悠太', 'はい。整って'], ['悠太', 'からじゃなくて'], ['悠太', '大丈夫です'],
  ['優奈', 'うん、今日は', 'smile'], ['優奈', '準備中なの', 'smile'],
];
const START = 3488;

const br = g.scenes.find(x => x.id === 'd1585');
if (!br || !br.branch || br.branch.flag !== 'courage' || br.branch.min !== 3 ||
    br.branch.then !== 'd1586' || br.branch.else !== 'd1592') {
  throw new Error(`d1585 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1597');
if (!tail || tail.name !== '優奈' || tail.text !== 'まだ準備が要るの。' || tail.jump !== 'd2533') {
  throw new Error(`d1597 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d2533').slice().sort();
if (predsBefore.join(',') !== 'd1597,d3487') {
  throw new Error(`d2533 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1592', '作戦を練ろうと'], ['d1595', '届けられたの。'],
  ['d2494', '祖母の届いた結果で彼女の今日を決めない'],
  ['d2533', '「今日」を今日の約束として先取りすること'],
  ['d3487', '今日も届けなければならない恩返しにも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['逃げてるみたい', '台本じゃ', '作戦通りに', '先延ばしじゃ', '準備の途中', '私の言葉よ', '準備中なの']) {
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
  const hits = { ['d' + START]: new Set(), d1597: new Set(), d2533: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`courage=${f.courage || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) < 3;
const before = explore();
if (before.hits.d1597.size === 0 || ![...before.hits.d1597].every(isTarget)) {
  throw new Error(`d1597 states before mismatch: ${[...before.hits.d1597]}`);
}
if (![...before.hits.d2533].some(isTarget) || ![...before.hits.d2533].some(s => !isTarget(s))) {
  throw new Error(`d2533 states before mismatch: ${[...before.hits.d2533]}`);
}

g.scenes.find(x => x.id === 'd1597').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '作戦を練ろうと言ったことも、手紙が無事に届けられたことも、「私の言葉は、まだ準備が要るの」を作戦通りに言えなければ言ってはいけない台本にも、準備が要るから今日は何も言わなくていい先延ばしにも、準備って逃げてるみたいな日を届けられない理由にもせず、彼女が自分の言葉で「準備の途中でも、私の言葉よ」と言えるよう、準備の途中の言葉を彼女の言葉として受け取るための手だった。優奈さんは小さく息を吐き、まっすぐ俺を見た。', jump: 'd2533' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d2533].some(isTarget) || ![...after.hits.d2533].some(s => !isTarget(s))) {
  throw new Error(`d2533 merge mismatch: ${[...after.hits.d2533]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d2533').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1597').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d2533 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1597->d${START}, merge d2533; d1597 states=${[...before.hits.d1597].join(' ')}; ends=${[...after.endsReached].join(',')}`);
