// W2 質的改善：凛編 c18 選択肢「待ってください。消す理由を
// 聞かせて」（record=1）経路の履行欠落解消。理由を聞くまで
// 消さないと粘ったことを、彼女に「全部話す」と言わせた・
// 引き出した成果にも、「情けないこと」と言った彼女の
// 情けなさが話すことで消えたことにもせず、話すと決めたのは
// 彼女・聞く側は俺のまま情けなさは残ったまま聞く選び直し
// c3382 以降をこの経路だけに挿入し、共通場面 c32 へ接続。
// 診断（2026-12-29 17:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン次回候補の凛編 c18 choice0 経路は39ノードで、
// 長地の文を持つ選び直しが無く、凛の「覚悟して。」c983 から
// 共通場面 c32 へ直行していた（choice1 経路は c2505-c2536 で
// 対応済み）。choice1 経路は消えたフォルダを消えた事にも
// 貸しにもしない軸、合流直後の c32 以降は図3の貼り間違いの
// 説明であるのに対し、ここでは粘って言わせたことと情けなさ
// の帰属という軸が別であることを現行テキストで確認した
// （新規フレーズ「粘った」「情けなさ」「話すと決め」「聞く側」
// 「引き出した」「言わせた」「決めたのは私」は凛編に未使用で
// あることを機械確認）。
// 対応：c983 の jump を c32 から新規場面へ付け替え、この
// 経路だけに挿入した（c18 の選択肢自体は不変。choice1 経路
// は c2536 から従来どおり c32 へ合流）。凛の「言わせた、ね」
// 「話しても情けなさは残るわよ」「話すと決めたのは私。聞く側
// はあなたよ」へ「残ったまま聞きます」「引き出した成果に
// しません」と選び直す。地の文で粘ったことを成果にも情け
// なさを消えたことにもせず c32 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c983 へ到達する状態が
// record=1 のみ・c32 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c32 へ両経路
// が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「全部話す。椅子に座って、悠太。長くなるわよ、覚悟して」——凛さんはそう言った。理由を聞くまで消さないと粘った俺が、彼女に言わせた気がした。「情けないこと」と言った彼女の恥ずかしさまで、話すことで消えたことにしてしまいそうだった。'],
  ['悠太', '凛さん、全部'],
  ['悠太', '話すと決めたのは'],
  ['凛', '私よ。何、急に'],
  ['悠太', '粘った俺が'],
  ['悠太', '言わせたみたいで'],
  ['凛', '言わせた、ね'],
  ['凛', '強情だったのは'],
  ['凛', '確かだけど'],
  ['悠太', '情けないことと'],
  ['悠太', '言いました'],
  ['凛', '言ったわ。それが'],
  ['凛', '何'],
  ['悠太', '話せば情けなさが'],
  ['悠太', '消えたことに'],
  ['悠太', 'したくないんです'],
  ['凛', '……話しても'],
  ['凛', '情けなさは'],
  ['凛', '残るわよ'],
  ['悠太', '残ったまま'],
  ['悠太', '聞きます'],
  ['凛', '話すと決めたのは'],
  ['凛', '私。聞く側は'],
  ['凛', 'あなたよ'],
  ['悠太', 'はい。引き出した'],
  ['悠太', '成果にしません'],
  ['凛', 'じゃあ座って。'],
  ['凛', '話すわよ'],
];
const START = 3382;

const ch = g.scenes.find(x => x.id === 'c18');
if (!ch || !ch.choice || ch.choice.length !== 2 ||
    ch.choice[0].jump !== 'c24' || ch.choice[0].set.record !== 1 ||
    ch.choice[1].jump !== 'c19' || ch.choice[1].set.record !== 0) {
  throw new Error(`c18 choice mismatch: ${JSON.stringify(ch)}`);
}
const tail = g.scenes.find(x => x.id === 'c983');
if (!tail || tail.name !== '凛' || tail.text !== '覚悟して。' || tail.jump !== 'c32') {
  throw new Error(`c983 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c32').slice().sort();
if (predsBefore.join(',') !== 'c2536,c983') {
  throw new Error(`c32 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1180', '情けないこと。'],
  ['c1092', '全部話す。'],
  ['c32', '凛は深く息を吐き'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['粘った', '情けなさ', '話すと決め', '聞く側', '引き出した', '言わせた', '決めたのは私']) {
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
  const hits = { ['c' + START]: new Set(), c983: new Set(), c32: new Set() };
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
const before = explore();
if ([...before.hits.c983].join(',') !== 'record=1') {
  throw new Error(`c983 states before mismatch: ${[...before.hits.c983]}`);
}
if (!before.hits.c32.has('record=0') || !before.hits.c32.has('record=1')) {
  throw new Error(`c32 states before mismatch: ${[...before.hits.c32]}`);
}

g.scenes.find(x => x.id === 'c983').jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '理由を聞くまで消さないと粘ったことを、彼女に「全部話す」と言わせた・引き出した成果にも、「情けないこと」と言った彼女の情けなさが話すことで消えたことにもせず、話すと決めたのは彼女、聞く側は俺のまま、情けなさは残ったまま聞くための手だった。俺は椅子に座った。', jump: 'c32' });
const after = explore();
if ([...after.hits['c' + START]].join(',') !== 'record=1') {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!after.hits.c32.has('record=0') || !after.hits.c32.has('record=1')) {
  throw new Error(`c32 merge mismatch: ${[...after.hits.c32]}`);
}
const ends = [...after.endsReached].sort();
if (ends.length !== 2) {
  throw new Error(`ends mismatch: ${ends}`);
}
const predsAfter = predsOf('c32').slice().sort();
const expected = predsBefore.filter(id => id !== 'c983').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c32 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c983->c${START}, merge c32; c983 states=${[...before.hits.c983].join(' ')}; ends=${ends.join(',')}`);
