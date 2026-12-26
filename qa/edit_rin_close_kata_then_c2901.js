// W2 質的改善：凛編 c1370 close then 経路の回収台詞
// 「あの夜、肩を貸してくれた。三十分、眠れたの。
// 人に頼れたのに、言葉は残せなかった」への履行欠落解消。
// 眠れた三十分を言葉の代わりにも頼れた証明にも、残せなかった
// 言葉を頼り不足にもせず、貸した肩は肩のまま、残せなかった
// 言葉は残せなかったまま聞く選び直し c2901 以降をこの経路だけに
// 挿入し、c1247 へ接続。
// 診断（2026-12-26 19:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補（c1370 close
// then 経路の照合）を実施した。then 経路 c1371-c1376 は回収台詞を
// 言い切ったまま c1247（時計を取り出す場面）へ直行していた。
// 分岐直前の c2100-c2125 は頼れたことを貸し・借りにせず言葉を
// 返済にしない軸であるのに対し、ここでは眠れた三十分と残せなかった
// 言葉の扱い——眠れたことを言葉の代わりや頼れた証明にせず、
// 残せなかったことを頼り不足にもせず、肩で済ませようとしない——
// という軸が別であることを現行テキストで確認して対象にした
// （「貸した肩」「言葉の代わり」「肩のまま」「残せなかったまま」
// 「三十分は」は凛編に未使用）。
// 対応：c1376 の jump を c1247 から新規場面へ付け替え、この経路だけに
// 挿入した（c1370 の branch 自体は不変。else 経路は従来どおり
// c1382 から c1247 へ合流）。新規場面では悠太が「眠れたなら
// 頼れたんだと思ってました」と受け取り、凛が「三十分は、眠れたの。
// 言葉は、残せなかったの」と小さく衝突する。悠太は肩で済ませ
// たかったのは俺だと認め、凛の「眠れたことを言葉の代わりに
// しないで。残せなかったのは私なの」へ「貸した肩は肩のまま。
// 残せなかった言葉は、そのまま聞きます」と選び直す。凛は
// 「うん、それでいいの」と受ける。地の文で眠れたことを言葉の
// 代わりにも残せなかったことを頼り不足にもせず c1247 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1376 へ到達する状態が
// close>=1 のみ・c1247 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1247 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、肩を貸してくれた。三十分、眠れたの。人に頼れたのに、言葉は残せなかった」——凛さんはそう言った。眠れた三十分と、残せなかった言葉が、並んでいた。'],
  ['悠太', '眠れたなら'], ['悠太', '頼れたんだと'], ['悠太', '思ってました'],
  ['凛', '三十分は、', 'sad'], ['凛', '眠れたの', 'sad'],
  ['凛', '言葉は、', 'serious'], ['凛', '残せなかったの', 'serious'],
  ['悠太', '肩で済ませ'], ['悠太', 'たかったのは'], ['悠太', '俺です'],
  ['凛', '眠れたことを', 'serious'], ['凛', '言葉の代わり', 'serious'],
  ['凛', 'にしないで', 'serious'],
  ['凛', '残せなかった', 'serious'], ['凛', 'のは私なの', 'serious'],
  ['悠太', '貸した肩は'], ['悠太', '肩のまま'],
  ['悠太', '残せなかった'], ['悠太', '言葉は、'], ['悠太', 'そのまま聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2901;

const br = g.scenes.find(x => x.id === 'c1370');
if (!br || !br.branch || br.branch.flag !== 'close' || br.branch.min !== 1 ||
    br.branch.then !== 'c1371' || br.branch.else !== 'c1377') {
  throw new Error(`c1370 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1376');
if (!tail || tail.name !== '凛' || tail.text !== 'なかった。' || tail.jump !== 'c1247') {
  throw new Error(`c1376 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1376,c1382') {
  throw new Error(`c1247 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1371', 'あの夜、肩を'], ['c1374', '人に頼れたのに、'],
  ['c1382', '残せなかった。'], ['c1247', '時計を取り出した'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['貸した肩', '言葉の代わり', '肩のまま', '残せなかったまま', '三十分は']) {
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
  const hits = { ['c' + START]: new Set(), c1376: new Set(), c1247: new Set() };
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
const isTarget = s => s !== 'close=0';
const before = explore();
if (before.hits.c1376.size === 0 || ![...before.hits.c1376].every(isTarget)) {
  throw new Error(`c1376 states before mismatch: ${[...before.hits.c1376]}`);
}
if (![...before.hits.c1247].some(isTarget) || ![...before.hits.c1247].some(s => !isTarget(s))) {
  throw new Error(`c1247 states before mismatch: ${[...before.hits.c1247]}`);
}

g.scenes.find(x => x.id === 'c1376').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '眠れた三十分を言葉の代わりにも頼れた証明にも、残せなかった言葉を頼り不足にもせず、肩で済ませようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、貸した肩は肩のまま、残せなかった言葉は残せなかったまま聞くための手だった。凛さんは発車ベルの中で、静かに息を吐いた。', jump: 'c1247' });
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
const expected = predsBefore.filter(id => id !== 'c1376').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1247 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1376->c${START}, merge c1247; c1376 states=${[...before.hits.c1376].join(' ')}; ends=${[...after.endsReached].join(',')}`);
