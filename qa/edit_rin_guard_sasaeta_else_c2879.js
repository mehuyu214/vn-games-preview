// W2 質的改善：凛編 c1354 guard else 経路の回収台詞
// 「あの日、研究室に残ってくれた。作業を、支えてくれた。
// 支えられたのに、全部は話せなかった」への履行欠落解消。
// 支えたことを残った言葉を片付ける修理にも、話せなかったことを
// 支え切れなかった失敗にもせず、作業は作業のまま、残った言葉は
// 残ったまま聞く選び直し c2879 以降をこの経路だけに挿入し、
// c280 へ接続。
// 診断（2026-12-26 18:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補（c1354 else
// 経路の照合）を実施した。else 経路 c1363-c1369 は回収台詞を
// 言い切ったまま c280（小野寺の台詞）へ直行していた。分岐直前の
// c1774-c1802 は守る／支えるを言葉の請求・借りにしない軸、
// then 経路 c2860-c2878 は守られたことを埋め合わせにも守りが
// 届かなかった証拠にもしない軸であるのに対し、ここでは支えた
// 作業と残った言葉の扱い——支えたことを残った言葉まで片付ける
// 修理にせず、話せなかったことを支え切れなかった失敗にもせず、
// 残りを今ここで言わせようとしない——という軸が別であることを
// 現行テキストで確認して対象にした（「修理」「片付け」
// 「支え切れなかった」「作業のまま」「残った言葉」は凛編に未使用）。
// 対応：c1369 の jump を c280 から新規場面へ付け替え、この経路だけに
// 挿入した（c1354 の branch 自体は不変。then 経路は従来どおり
// c2878 から c280 へ合流）。新規場面では悠太が「支えたつもり
// でした」と受け取り、凛が「作業は、終わったの。言葉は、
// 残ったの」と小さく衝突する。悠太は残りも片付けたかったのは
// 俺だと認め、凛の「直すものじゃないの。話せなかったのは
// 私なの」へ「支えた作業は、作業のまま。残った言葉は、残った
// まま聞きます」と選び直す。凛は「うん、それでいいの」と受ける。
// 地の文で支えたことを修理にも失敗にもせず c280 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1369 へ到達する状態が
// guard=0 のみ・c280 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c280 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、研究室に残ってくれた。作業を、支えてくれた。支えられたのに、全部は話せなかった」——凛さんはそう言った。終わった作業と、残った言葉が、並んでいた。'],
  ['悠太', '支えたつもり'], ['悠太', 'でした'],
  ['凛', '作業は、', 'sad'], ['凛', '終わったの', 'sad'],
  ['凛', '言葉は、', 'serious'], ['凛', '残ったの', 'serious'],
  ['悠太', '残りも片付け'], ['悠太', 'たかったのは'], ['悠太', '俺です'],
  ['凛', '直すものじゃ', 'serious'], ['凛', 'ないの', 'serious'],
  ['凛', '話せなかった', 'serious'], ['凛', 'のは私なの', 'serious'],
  ['悠太', '支えた作業は'], ['悠太', '作業のまま'],
  ['悠太', '残った言葉は'], ['悠太', '残ったまま'], ['悠太', '聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2879;

const br = g.scenes.find(x => x.id === 'c1354');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1355' || br.branch.else !== 'c1363') {
  throw new Error(`c1354 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1369');
if (!tail || tail.name !== '凛' || tail.text !== 'せなかった。' || tail.jump !== 'c280') {
  throw new Error(`c1369 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c280').slice().sort();
if (predsBefore.join(',') !== 'c1369,c2878') {
  throw new Error(`c280 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1363', 'あの日、研究室に'], ['c1367', '支えられたのに、'],
  ['c1362', 'せなかった。'], ['c280', 'せ、先輩！'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['修理', '片付け', '支え切れなかった', '作業のまま', '残った言葉']) {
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
  const hits = { ['c' + START]: new Set(), c1369: new Set(), c280: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`guard=${f.guard || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s === 'guard=0';
const before = explore();
if (before.hits.c1369.size === 0 || ![...before.hits.c1369].every(isTarget)) {
  throw new Error(`c1369 states before mismatch: ${[...before.hits.c1369]}`);
}
if (![...before.hits.c280].some(isTarget) || ![...before.hits.c280].some(s => !isTarget(s))) {
  throw new Error(`c280 states before mismatch: ${[...before.hits.c280]}`);
}

g.scenes.find(x => x.id === 'c1369').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '支えたことを残った言葉を片付ける修理にも、話せなかったことを支え切れなかった失敗にもせず、残りを今ここで言わせようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、作業は作業のまま、残った言葉は残ったまま聞くための手だった。凛さんは街灯の下で、静かに息を吐いた。', jump: 'c280' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c280].some(isTarget) || ![...after.hits.c280].some(s => !isTarget(s))) {
  throw new Error(`c280 merge mismatch: ${[...after.hits.c280]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c280').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1369').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c280 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1369->c${START}, merge c280; c1369 states=${[...before.hits.c1369].join(' ')}; ends=${[...after.endsReached].join(',')}`);
