// W2 質的改善：凛編 c1383 open else 経路の回収台詞
// 「発表の場では、正面から出せた。真実は、開示できた。
// なのに、あなたには開示できないまま」への履行欠落解消。
// 公の場で正面から出せたことを二人の場でも言えるはずだという
// 物差しにも、言えないままを場の違いのせいにもせず、
// 出せたまま言えないまま聞く選び直し c2976 以降をこの経路だけに
// 挿入し、c285 へ接続。
// 診断（2026-12-26 23:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1383 else 経路
// c1390-c1395 は回収台詞を言い切ったまま c285（悠太の内心）へ
// 直行していた。分岐直前の c1803-c1831 は開示できたことを俺にも
// 言えるはずだという請求・証明にしない軸、then 経路 c2953-c2975 は
// 先に言えた順番を順位・後回しにしない軸であるのに対し、ここでは
// 場の違いの扱い——みんなの前で出せたことを二人でも言えるはずの
// 物差しにせず、言えないことを場が違うせいにもせず、公の正面で
// 私の気持ちを数えようとしない——という軸が別であることを現行
// テキストで確認して対象にした（「みんなの前」「場の話」「公の場」
// 「物差し」「比べ」「真実なの」「気持ちなの」は凛編に未使用）。
// 対応：c1395 の jump を c285 から新規場面へ付け替え、この経路だけに
// 挿入した（c1383 の branch 自体は不変。then 経路は従来どおり
// c2975 から c285 へ合流）。新規場面では悠太が「みんなの前では
// 出せたのに」と受け取り、凛が「場の話じゃないの」と小さく衝突する。
// 悠太は公の場で出せたなら二人でも、と比べたかったのは俺だと認め、
// 凛の「発表で出したのは真実なの。あなたに言えないのは気持ちなの」へ
// 「場で比べません。公の正面を二人の物差しにしません。出せたまま、
// 言えないまま聞きます」と選び直す。凛は「うん、それでいいの」と
// 受ける。地の文で公の場で出せたことを物差しにも場の違いのせいにも
// せず c285 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1395 へ到達する状態が
// open=0 のみ・c285 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c285 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「発表の場では、正面から出せた。真実は、開示できた。なのに、あなたには開示できないまま」——凛さんはそう言った。正面から出せた場と、開示できないままの今が、並んでいた。'],
  ['悠太', 'みんなの前では'], ['悠太', '出せたのに'],
  ['凛', '場の話じゃ', 'serious'], ['凛', 'ないの', 'serious'],
  ['悠太', '公の場で'], ['悠太', '出せたなら'],
  ['悠太', '二人でも、と'],
  ['悠太', '比べたかった'], ['悠太', 'のは俺です'],
  ['凛', '発表で出したのは', 'serious'], ['凛', '真実なの', 'serious'],
  ['凛', 'あなたに', 'sad'], ['凛', '言えないのは', 'sad'],
  ['凛', '気持ちなの', 'sad'],
  ['悠太', '場で比べません'], ['悠太', '公の正面を'],
  ['悠太', '二人の物差しに'], ['悠太', 'しません'],
  ['悠太', '出せたまま'], ['悠太', '言えないまま'],
  ['悠太', '聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2976;

const br = g.scenes.find(x => x.id === 'c1383');
if (!br || !br.branch || br.branch.flag !== 'open' || br.branch.min !== 1 ||
    br.branch.then !== 'c1384' || br.branch.else !== 'c1390') {
  throw new Error(`c1383 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1395');
if (!tail || tail.name !== '凛' || tail.text !== '開示できないまま。' || tail.jump !== 'c285') {
  throw new Error(`c1395 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c285').slice().sort();
if (predsBefore.join(',') !== 'c1395,c2975') {
  throw new Error(`c285 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1390', '発表の場では'], ['c1392', '真実は'],
  ['c1384', '真壁先生には'], ['c285', '言いたいことは山'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['みんなの前', '場の話', '公の場', '物差し', '比べ', '真実なの', '気持ちなの']) {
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
  const hits = { ['c' + START]: new Set(), c1395: new Set(), c285: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`open=${f.open || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s === 'open=0';
const before = explore();
if (before.hits.c1395.size === 0 || ![...before.hits.c1395].every(isTarget)) {
  throw new Error(`c1395 states before mismatch: ${[...before.hits.c1395]}`);
}
if (![...before.hits.c285].some(isTarget) || ![...before.hits.c285].some(s => !isTarget(s))) {
  throw new Error(`c285 states before mismatch: ${[...before.hits.c285]}`);
}

g.scenes.find(x => x.id === 'c1395').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '発表の場で正面から出せたことを二人の場でも言えるはずだという物差しにも、言えないままを場の違いのせいにもせず、公の正面で私の気持ちを数えようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、出せたまま、言えないまま聞くための手だった。凛さんは静かに息を吐いた。', jump: 'c285' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c285].some(isTarget) || ![...after.hits.c285].some(s => !isTarget(s))) {
  throw new Error(`c285 merge mismatch: ${[...after.hits.c285]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c285').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1395').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c285 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1395->c${START}, merge c285; c1395 states=${[...before.hits.c1395].join(' ')}; ends=${[...after.endsReached].join(',')}`);
