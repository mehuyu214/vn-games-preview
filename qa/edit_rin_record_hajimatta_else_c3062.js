// W2 質的改善：凛編 c1409 record else 経路の回収台詞
// 「あの夜、フォルダは消した。記録は、残らなかった。
// でも、あの夜から、始まったの」への履行欠落解消。
// 始まったことを消してよかった証明にも、記録が残らなかったことの
// 埋め合わせにもせず、始まった私たちと消えた記録を
// どちらかでどちらかを数えずに受け取る選び直し c3062 以降を
// この経路だけに挿入し、c1245 へ接続。
// 診断（2026-12-27 03:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1409 else 経路
// c1416-c1421 は回収台詞を言い切ったまま c1245 へ直行していた。
// 分岐直前の c1747-c1773 は記録を正しさの証明・記憶の言葉で済ませない
// 軸、then 経路 c3041-c3061 は守った主体の帰属（記録だけが守ったことに
// して二人を記録の後ろに隠さない）軸、c1396 else 経路 c3020-c3040 は
// フォルダを消した行為を終わったことにしない軸であるのに対し、
// ここでは始まったことの扱い——始まったことを消してよかった証明や
// 残らなかったことの埋め合わせにせず、始まったからといって消えた
// 記録をなかったことにしない——という軸が別であることを
// 現行テキストで確認して対象にした（「始まったのは」「私たちなの」
// 「消えたのは」「よかったことに」「始まったまま」「消してよかった」
// 「始まってよかった」は凛編に未使用）。
// 対応：c1421 の jump を c1245 から新規場面へ付け替え、この経路だけに
// 挿入した（c1409 の branch 自体は不変。then 経路は従来どおり
// c3061 から c1245 へ合流）。新規場面では悠太が「始まってよかった
// ですね」と受け取り、凛が「始まったのは私たちなの」と小さく衝突する。
// 悠太は始まったなら消したのもよかったことにしたかったのは俺だと認め、
// 凛の「消えたのは記録なのよ」へ「始まったことを消してよかった証明に
// しません。始まったまま、消えた記録はそのまま受け取ります」と
// 選び直す。凛は「うん、それでいいの」と受ける。地の文で始まったことを
// 消してよかった証明にも埋め合わせにもせず c1245 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1421 へ到達する状態が
// record=0 のみ・c1245 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1245 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、フォルダは消した。記録は、残らなかった。でも、あの夜から、始まったの」——凛さんはそう言った。消えた記録と、始まった私たちが、並んでいた。'],
  ['悠太', '始まって'], ['悠太', 'よかったですね'],
  ['凛', '始まったのは', 'serious'], ['凛', '私たちなの', 'serious'],
  ['悠太', '始まったなら'], ['悠太', '消したのも'],
  ['悠太', 'よかったことに'], ['悠太', 'したかった'],
  ['悠太', 'のは俺です'],
  ['凛', '消えたのは', 'sad'], ['凛', '記録なのよ', 'sad'],
  ['悠太', '始まったことを'], ['悠太', '消してよかった'],
  ['悠太', '証明にしません'], ['悠太', '始まったまま'],
  ['悠太', '消えた記録は'], ['悠太', 'そのまま'],
  ['悠太', '受け取ります'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3062;

const br = g.scenes.find(x => x.id === 'c1409');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c1410' || br.branch.else !== 'c1416') {
  throw new Error(`c1409 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1421');
if (!tail || tail.name !== '凛' || tail.text !== '始まったの。' || tail.jump !== 'c1245') {
  throw new Error(`c1421 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1245').slice().sort();
if (predsBefore.join(',') !== 'c1421,c3061') {
  throw new Error(`c1245 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1417', 'フォルダは消した'], ['c1419', '残らなかった'],
  ['c1415', '私たちを守ったの'], ['c1245', 'ふふ、なら'],
  ['c1773', '始まったの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['始まったのは', '私たちなの', '消えたのは', 'よかったことに', '始まったまま', '消してよかった', '始まってよかった']) {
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
  const hits = { ['c' + START]: new Set(), c1421: new Set(), c1245: new Set() };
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
if (before.hits.c1421.size === 0 || ![...before.hits.c1421].every(isTarget)) {
  throw new Error(`c1421 states before mismatch: ${[...before.hits.c1421]}`);
}
if (![...before.hits.c1245].some(isTarget) || ![...before.hits.c1245].some(s => !isTarget(s))) {
  throw new Error(`c1245 states before mismatch: ${[...before.hits.c1245]}`);
}

g.scenes.find(x => x.id === 'c1421').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '始まったことを消してよかった証明にも記録が残らなかったことの埋め合わせにもせず、始まったからといって消えた記録をなかったことにもせず、彼女が自分の言葉で「それでいいの」と言えるよう、始まった私たちは始まったまま、消えた記録は消えたまま受け取るための手だった。凛さんは時計の秒針を見た。', jump: 'c1245' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1245].some(isTarget) || ![...after.hits.c1245].some(s => !isTarget(s))) {
  throw new Error(`c1245 merge mismatch: ${[...after.hits.c1245]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1245').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1421').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1245 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1421->c${START}, merge c1245; c1421 states=${[...before.hits.c1421].join(' ')}; ends=${[...after.endsReached].join(',')}`);
