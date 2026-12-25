// W2 質的改善：凛編 c1276 close 回収 else 経路（close<1、c1284-c1290）の
// 「あの夜、熱いコーヒーを淹れてくれた。起きていられた。あなたのおかげ。
// だから今夜、話したいの」への履行欠落解消。
// おかげを話せる資格・返す借りにすることも、起きていられた夜を悠太の
// 手柄にすることもせず、起きていたのは彼女でありコーヒーはその隣に
// あったままの選び直し c2760 以降を else 経路だけに挿入し、c2164 へ接続。
// 診断（2026-12-25 14:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの
// 地の文「ための手」の有無を全件計測）、c1276 else 経路が回収台詞から
// 合流点 c2164 へ直行し、「あなたのおかげ」自体への現在場面の受け取りが
// 無いことを現行テキストで確認した。分岐直前の汎用選び直し（c1973 で
// 閉じる場面）は肩を貸す／コーヒーを淹れることを手柄にせず話す勇気を
// 支え方の成果にしない軸、合流後の c2164 以降は隣に立ったことを今夜の
// 当然の場所や取り返しにしない軸であるのに対し、ここでは話したい今夜——
// おかげは話せる資格でも返す借りでもなく、起きていたのは彼女自身で
// コーヒーはその隣にあった——というおかげの帰属の軸が別であることを
// 確認して対象にした（「おかげのまま」「話せる資格」「おかげを借り」
// 「その隣にあった」は凛編に未使用）。
// 対応：c1290 の jump を c2164 から新規場面へ付け替え、else 経路だけに
// 挿入した（c1276 の branch 自体は不変。then 経路は c1283 から従来どおり
// c2164 へ合流）。
// 新規場面では悠太が「おかげなら、話せる理由だと言いたいです」と
// 受け取り直し、凛が「おかげを、話す資格にしないで」と小さく衝突する。
// 悠太はおかげと言われて安心したかった逃げを認め、凛の
// 「起きていたのは私よ。コーヒーはその隣にあったの」へ
// 「おかげを借りにしません。話す理由は凛さんのままにします」と選び直す。
// 凛は「じゃあ、おかげのまま、今夜は話すわ」と受ける。
// 地の文でおかげを話せる資格にも返す借りにもせず c2164 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1290 へ到達する状態が close<1 のみ・
// c2164 へ到達する状態が close 両型であること、変更後に新規場面へ到達する
// 状態が close<1 のみ・c2164 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、熱いコーヒーを淹れてくれた。起きていられた。あなたのおかげ。だから今夜、話したいの」——凛はそう言った。でも「あなたのおかげ」は、話す理由を俺に預けたという意味ではなかった。'],
  ['悠太', 'おかげなら、'],
  ['悠太', '話せる理由だと'],
  ['悠太', '言いたいです'],
  ['凛', 'おかげを、話す', 'sad'],
  ['凛', '資格にしないで', 'sad'],
  ['悠太', 'おかげと言われて'],
  ['悠太', '安心したかった'],
  ['悠太', 'だけかもしれません'],
  ['凛', '起きていたのは', 'serious'],
  ['凛', '私よ。コーヒーは', 'serious'],
  ['凛', 'その隣にあったの', 'serious'],
  ['悠太', 'おかげを借りに'],
  ['悠太', 'しません。話す'],
  ['悠太', '理由は凛さんの'],
  ['悠太', 'ままにします'],
];
const TAIL = [
  ['凛', 'じゃあ、おかげの', 'serious'],
  ['凛', 'まま、今夜は', 'serious'],
  ['凛', '話すわ', 'serious'],
];
const START = 2760;

const branchNode = g.scenes.find(x => x.id === 'c1276');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'close', min: 1, then: 'c1277', else: 'c1284' })) {
  throw new Error(`c1276 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'c1290');
if (!tail || tail.name !== '凛' || tail.text !== '話したいの' || tail.jump !== 'c2164') {
  throw new Error(`c1290 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c2164').slice().sort();
if (predsBefore.join(',') !== 'c1283,c1290') {
  throw new Error(`c2164 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1285', 'コーヒーを'],
  ['c1287', '起きていられた'],
  ['c1288', 'あなたのおかげ'],
  ['c2164', '凛はまっすぐ俺を見ていた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['おかげのまま', '話せる資格', 'おかげを借り', 'その隣にあった']) {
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
  const hits = { ['c' + START]: new Set(), c1290: new Set(), c2164: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`close=${f.close || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c1290.size === 0 || ![...before.hits.c1290].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`c1290 states before mismatch: ${[...before.hits.c1290]}`);
}
if (![...before.hits.c2164].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.c2164].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c2164 states before mismatch: ${[...before.hits.c2164]}`);
}

g.scenes.find(x => x.id === 'c1290').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜熱いコーヒーを淹れて起きていられたことを、「あなたのおかげ。だから今夜、話したいの」で話せる資格にも、おかげを借りとして返す材料にも、起きていた夜を俺の手柄として帳消しにする材料にもせず、彼女が自分の言葉で「じゃあ、おかげのまま、今夜は話すわ」と言えるよう、起きていたのは彼女でありコーヒーはその隣にあったままにするための手だった。凛はまっすぐ俺を見て、小さく息を吐いた。', jump: 'c2164' });
const after = explore();
const startHits = after.hits['c' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c2164].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.c2164].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c2164 merge mismatch: ${[...after.hits.c2164]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c2164').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1290').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c2164 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1290->c${START}, merge c2164; ends=${[...after.endsReached].join(',')}`);
