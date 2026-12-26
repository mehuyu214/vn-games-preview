// W2 質的改善：凛編 c1370 close else 経路の回収台詞
// 「あの夜、熱いコーヒーを淹れてくれた。起きていられたのに、
// 言葉は残せなかった」への履行欠落解消。
// 起きていられたことを大丈夫だった証明にも言葉にしたことにも、
// 残せなかった言葉を頼り不足にもせず、淹れたコーヒーは
// コーヒーのまま、残せなかった言葉はそのまま聞く選び直し
// c2925 以降をこの経路だけに挿入し、c1247 へ接続。
// 診断（2026-12-26 20:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補（c1370 close
// else 経路の照合）を実施した。else 経路 c1377-c1382 は回収台詞を
// 言い切ったまま c1247（時計を取り出す場面）へ直行していた。
// 分岐直前の c2125 は頼れたことを貸し・借りにしない軸、then 経路
// c2901-c2924 は眠れた三十分を言葉の代わり・頼れた証明にしない軸で
// あるのに対し、ここでは起きていられたことの扱い——起きていた
// ことを大丈夫だった証明や言葉にしたことにせず、一杯で済ませ
// ようとしない——という軸が別であることを現行テキストで確認して
// 対象にした（「コーヒーのまま」「一杯で済ませ」「言葉にした」
// 「大丈夫だった」は凛編に未使用）。
// 対応：c1382 の jump を c1247 から新規場面へ付け替え、この経路だけに
// 挿入した（c1370 の branch 自体は不変。then 経路は従来どおり
// c2924 から c1247 へ合流）。新規場面では悠太が「起きていられた
// なら大丈夫だったと思ってました」と受け取り、凛が「起きては
// いられたの。言葉は、残せなかったの」と小さく衝突する。悠太は
// 一杯で済ませたかったのは俺だと認め、凛の「起きていたことを
// 言葉にしたことにしないで。残せなかったのは私なの」へ「淹れた
// コーヒーはコーヒーのまま。残せなかった言葉は、そのまま
// 聞きます」と選び直す。凛は「うん、それでいいの」と受ける。
// 地の文で起きていられたことを大丈夫だった証明にも言葉にした
// ことにもせず c1247 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1382 へ到達する状態が
// close=0 のみ・c1247 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1247 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、熱いコーヒーを淹れてくれた。起きていられたのに、言葉は残せなかった」——凛さんはそう言った。起きていられた夜と、残せなかった言葉が、並んでいた。'],
  ['悠太', '起きていられた'], ['悠太', 'なら大丈夫'], ['悠太', 'だったと'],
  ['悠太', '思ってました'],
  ['凛', '起きては', 'sad'], ['凛', 'いられたの', 'sad'],
  ['凛', '言葉は、', 'serious'], ['凛', '残せなかったの', 'serious'],
  ['悠太', '一杯で済ませ'], ['悠太', 'たかったのは'], ['悠太', '俺です'],
  ['凛', '起きていた', 'serious'], ['凛', 'ことを', 'serious'],
  ['凛', '言葉にした', 'serious'], ['凛', 'ことに', 'serious'],
  ['凛', 'しないで', 'serious'],
  ['凛', '残せなかった', 'serious'], ['凛', 'のは私なの', 'serious'],
  ['悠太', '淹れた'], ['悠太', 'コーヒーは'], ['悠太', 'コーヒーのまま'],
  ['悠太', '残せなかった'], ['悠太', '言葉は、'], ['悠太', 'そのまま聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2925;

const br = g.scenes.find(x => x.id === 'c1370');
if (!br || !br.branch || br.branch.flag !== 'close' || br.branch.min !== 1 ||
    br.branch.then !== 'c1371' || br.branch.else !== 'c1377') {
  throw new Error(`c1370 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1382');
if (!tail || tail.name !== '凛' || tail.text !== '残せなかった。' || tail.jump !== 'c1247') {
  throw new Error(`c1382 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1247').slice().sort();
if (predsBefore.join(',') !== 'c1382,c2924') {
  throw new Error(`c1247 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1377', 'あの夜、熱い'], ['c1380', '起きていられた'],
  ['c2924', '貸した肩は肩のまま'], ['c1247', '時計を取り出した'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['コーヒーのまま', '一杯で済ませ', '言葉にした', '大丈夫だった']) {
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
  const hits = { ['c' + START]: new Set(), c1382: new Set(), c1247: new Set() };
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
const isTarget = s => s === 'close=0';
const before = explore();
if (before.hits.c1382.size === 0 || ![...before.hits.c1382].every(isTarget)) {
  throw new Error(`c1382 states before mismatch: ${[...before.hits.c1382]}`);
}
if (![...before.hits.c1247].some(isTarget) || ![...before.hits.c1247].some(s => !isTarget(s))) {
  throw new Error(`c1247 states before mismatch: ${[...before.hits.c1247]}`);
}

g.scenes.find(x => x.id === 'c1382').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '起きていられたことを大丈夫だった証明にも言葉にしたことにも、残せなかった言葉を頼り不足にもせず、一杯で済ませようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、淹れたコーヒーはコーヒーのまま、残せなかった言葉は残せなかったまま聞くための手だった。凛さんは発車ベルの中で、静かに息を吐いた。', jump: 'c1247' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1247].some(isTarget) || ![...after.hits.c1247].some(s => !isTarget(s))) {
  throw new Error(`c1247 merge mismatch: ${[...after.hits.c1247]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1247').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1382').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1247 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1382->c${START}, merge c1247; c1382 states=${[...before.hits.c1382].join(' ')}; ends=${[...after.endsReached].join(',')}`);
