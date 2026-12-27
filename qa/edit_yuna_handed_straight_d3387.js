// W2 質的改善：優奈編 d1525 handed else 経路の回収台詞
// 「最初の日、理由だけ教えてと食い下がってくれた。あの
// 真っ直ぐさが、わたしをここまで連れてきたの。」への履行欠落解消。
// あの真っ直ぐさを、彼女が答えを出さなければならない催促にも、
// 聞き出してよい圧力にもせず、答えるかどうかも答える日も彼女が
// 決めるまま受け取る選び直し d3387 以降をこの経路だけに挿入し、
// d1809 へ接続。
// 診断（2026-12-28 01:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ランで then 経路
// d1526-d1533 に信頼の軸の選び直し d3362-d3386 を入れた対として、
// else 経路 d1534-d1541 が回収台詞を言い切ったまま合流点 d1809
// （榊さんの頷き、明日渡す急ぎの衝突）へ直行していた。分岐直前の
// d2407 は渡したことも食い下がったことも彼女の言葉の手柄にせず、
// ここまでを彼女が歩いた道のままにする軸、then 経路 d3362-d3386 は
// 信頼を明日の約束にも借りにもしない軸、合流直後の d1809 以降は
// 半世紀の手紙を見せ物みたいに急がない軸であるのに対し、ここでは
// 「あの真っ直ぐさが連れてきた」ことの扱い——真っ直ぐに聞いたことが
// 答えを催促する圧力や聞き出す許可になるのではない——という
// 真っ直ぐさの帰属の軸が別であることを現行テキストで確認した
// （新規フレーズは優奈編に未使用であることを機械確認）。
// 対応：d1541 の jump を d1809 から新規場面へ付け替え、この経路
// だけに挿入した（d1525 の branch 自体は不変。then 経路は d3386
// から従来どおり d1809 へ合流）。新規場面では悠太が「真っ直ぐに
// 聞けば、明日答えが出ますね」と受け取り、優奈が「真っ直ぐさを、
// 催促にしないで」と小さく衝突する。悠太は聞き出せる気がして
// 押したかったと認め、優奈の「答える日は、私が決めるの」へ
// 「真っ直ぐさを圧力にしません。答えは優奈さんのものです」と
// 選び直し、優奈は「うん、聞いてくれたことは、嬉しいの」と受ける。
// 地の文で真っ直ぐさを催促にも圧力にもせず d1809 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1541 へ到達する状態が
// handed=0 のみ・d1809 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d1809 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「最初の日、理由だけ教えてと食い下がってくれた。あの真っ直ぐさが、わたしをここまで連れてきたの。」——優奈さんはそう言った。あの真っ直ぐさと、ここまでと、明日が、並んでいた。'],
  ['悠太', '真っ直ぐに'], ['悠太', '聞けば、'],
  ['悠太', '明日答えが'], ['悠太', '出ますね'],
  ['優奈', '真っ直ぐさを、', 'serious'], ['優奈', '催促に', 'serious'],
  ['優奈', 'しないで', 'serious'],
  ['悠太', '聞き出せる'], ['悠太', '気がして、'],
  ['悠太', '押したかった'], ['悠太', 'んです'],
  ['優奈', '答える日は、', 'sad'], ['優奈', '私が', 'sad'],
  ['優奈', '決めるの', 'sad'],
  ['悠太', '真っ直ぐさを'], ['悠太', '圧力にしません'],
  ['悠太', '答えは'], ['悠太', '優奈さんの'], ['悠太', 'ものです'],
];
const TAIL = [
  ['優奈', 'うん、', 'smile'], ['優奈', '聞いてくれた', 'smile'],
  ['優奈', 'ことは、', 'smile'], ['優奈', '嬉しいの', 'smile'],
];
const START = 3387;

const br = g.scenes.find(x => x.id === 'd1525');
if (!br || !br.branch || br.branch.flag !== 'handed' || br.branch.min !== 1 ||
    br.branch.then !== 'd1526' || br.branch.else !== 'd1534') {
  throw new Error(`d1525 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1541');
if (!tail || tail.name !== '優奈' || tail.text !== '連れてきたの。' || tail.jump !== 'd1809') {
  throw new Error(`d1541 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d1809').slice().sort();
if (predsBefore.join(',') !== 'd1541,d3386') {
  throw new Error(`d1809 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1535', '理由だけ教えてと'], ['d1538', 'あの真っ直ぐさが、'],
  ['d1809', '身を乗り出した'],
  ['d2407', 'ここまでを彼女が歩いた道のままに'],
  ['d1816', '急がないで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['催促にしないで', '圧力にしません', '答える日は', '聞き出せる', '真っ直ぐに聞けば', '押したかった', '答えは優奈', '聞いてくれたことは']) {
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
  const hits = { ['d' + START]: new Set(), d1541: new Set(), d1809: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`handed=${f.handed || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.d1541.size === 0 || ![...before.hits.d1541].every(isTarget)) {
  throw new Error(`d1541 states before mismatch: ${[...before.hits.d1541]}`);
}
if (![...before.hits.d1809].some(isTarget) || ![...before.hits.d1809].some(s => !isTarget(s))) {
  throw new Error(`d1809 states before mismatch: ${[...before.hits.d1809]}`);
}

g.scenes.find(x => x.id === 'd1541').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に理由だけ教えてと食い下がったあの真っ直ぐさを、彼女が答えを出さなければならない催促にも、聞き出してよい圧力にもせず、彼女が自分の言葉で「答える日は、私が決めるの」と言えるよう、答えるかどうかも答える日も彼女が決めるまま受け取るための手だった。優奈さんはカウンターの向こうで、小さく息を吐いた。', jump: 'd1809' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d1809].some(isTarget) || ![...after.hits.d1809].some(s => !isTarget(s))) {
  throw new Error(`d1809 merge mismatch: ${[...after.hits.d1809]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d1809').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1541').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d1809 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1541->d${START}, merge d1809; d1541 states=${[...before.hits.d1541].join(' ')}; ends=${[...after.endsReached].join(',')}`);
