// W2 質的改善：凛編 c1396 record else 経路の回収台詞
// 「あの夜、フォルダは消した。記録は、残らなかった。
// 私の気持ちも、残せなかった」への履行欠落解消。
// フォルダを消した行為を気持ちも整理がついた・終わったことと
// みなさず、消したことを残せなかった気持ちの落ち度にもせず、
// 消えたフォルダは消えたまま残せなかったまま聞く選び直し
// c3020 以降をこの経路だけに挿入し、c384 へ接続。
// 診断（2026-12-27 01:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1396 else 経路
// c1403-c1408 は回収台詞を言い切ったまま c384 へ直行していた。
// 分岐直前の c1832-c1864 は記録を心の証拠・代わりにせず消えた記録を
// なかったことにしない軸、then 経路 c3001-c3019 は時刻の正確さを
// 気持ちが残せた量に換算しない軸であるのに対し、ここでは彼女自身が
// 消した行為の扱い——消したなら気持ちも整理がついた・終わったことと
// みなさず、消したことを残せなかった落ち度にもしない——という軸が
// 別であることを現行テキストで確認して対象にした（「消したのは
// フォルダ」「終わったことに」「整理がつい」「消えたまま」
// 「気持ちは消え」「済んだこと」は凛編に未使用）。
// 対応：c1408 の jump を c384 から新規場面へ付け替え、この経路だけに
// 挿入した（c1396 の branch 自体は不変。then 経路は従来どおり
// c3019 から c384 へ合流）。新規場面では悠太が「消したなら整理が
// ついたと」と受け取り、凛が「消したのはフォルダなの」と小さく
// 衝突する。悠太は消したことで済んだことにしたかったのは俺だと
// 認め、凛の「気持ちは消えてないの。残せなかったの」へ
// 「消えたフォルダは消えたまま。残せなかった気持ちは、そのまま
// 聞きます」と選び直す。凛は「うん、それでいいの」と受ける。
// 地の文で消した行為を終わったことにも落ち度にもせず c384 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1408 へ到達する状態が
// record=0 のみ・c384 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c384 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、フォルダは消した。記録は、残らなかった。私の気持ちも、残せなかった」——凛さんはそう言った。消したフォルダと、残せなかった気持ちが、並んでいた。'],
  ['悠太', '消したなら'], ['悠太', '整理がついたと'],
  ['悠太', '思ってました'],
  ['凛', '消したのは', 'serious'], ['凛', 'フォルダなの', 'serious'],
  ['悠太', '消したことで'], ['悠太', '済んだことに'],
  ['悠太', 'したかった'], ['悠太', 'のは俺です'],
  ['凛', '気持ちは', 'sad'], ['凛', '消えてないの', 'sad'],
  ['凛', '残せなかったの', 'sad'],
  ['悠太', '消えたフォルダは'], ['悠太', '消えたまま'],
  ['悠太', '残せなかった'], ['悠太', '気持ちは、そのまま'],
  ['悠太', '聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3020;

const br = g.scenes.find(x => x.id === 'c1396');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c1397' || br.branch.else !== 'c1403') {
  throw new Error(`c1396 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1408');
if (!tail || tail.name !== '凛' || tail.text !== '残せなかった。' || tail.jump !== 'c384') {
  throw new Error(`c1408 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c384').slice().sort();
if (predsBefore.join(',') !== 'c1408,c3019') {
  throw new Error(`c384 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1404', 'フォルダは消した'], ['c1406', '残らなかった'],
  ['c3019', 'それでいいの'], ['c384', 'でも私たち'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['消したのはフォルダ', '終わったことに', '整理がつい', '消えたまま', '気持ちは消え', '済んだこと']) {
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
  const hits = { ['c' + START]: new Set(), c1408: new Set(), c384: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s === 'record=0';
const before = explore();
if (before.hits.c1408.size === 0 || ![...before.hits.c1408].every(isTarget)) {
  throw new Error(`c1408 states before mismatch: ${[...before.hits.c1408]}`);
}
if (![...before.hits.c384].some(isTarget) || ![...before.hits.c384].some(s => !isTarget(s))) {
  throw new Error(`c384 states before mismatch: ${[...before.hits.c384]}`);
}

g.scenes.find(x => x.id === 'c1408').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'フォルダを消した行為を気持ちも整理がついた・終わったこととみなさず、消したことを残せなかった気持ちの落ち度にもせず、消した分だけ気持ちも消えたことにして数えようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、消えたフォルダは消えたまま、残せなかった気持ちは残せなかったまま聞くための手だった。凛さんは静かに息を吐いた。', jump: 'c384' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c384].some(isTarget) || ![...after.hits.c384].some(s => !isTarget(s))) {
  throw new Error(`c384 merge mismatch: ${[...after.hits.c384]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c384').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1408').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c384 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1408->c${START}, merge c384; c1408 states=${[...before.hits.c1408].join(' ')}; ends=${[...after.endsReached].join(',')}`);
