// W2 質的改善：凛編 c1383 open then 経路の回収台詞
// 「真壁先生には、先に開示できた。怖くても、逃げなかった。
// なのに、あなたには開示できないまま」への履行欠落解消。
// 先に言えたことを順位にも後回しにも、言えないままを
// 順番の遅れにもせず、先に言えたまま言えないまま聞く
// 選び直し c2953 以降をこの経路だけに挿入し、c285 へ接続。
// 診断（2026-12-26 21:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合し、
// c1383 の then 経路 c1384-c1389 は回収台詞を言い切ったまま
// c285（悠太の内心）へ直行していた。分岐直前の c1803-c1831 は
// 開示できたことを俺にも言えるはずだという請求・証明にしない軸、
// else 経路は「発表の場では、正面から出せた」で未対応であるのに対し、
// ここでは先に言えた順番の扱い——先生に先に言えたことを俺が
// 後回しだという順位にせず、言えないことを順番の遅れにもせず、
// 先に言えた事実で言えないままを数えようとしない——という軸が
// 別であることを現行テキストで確認して対象にした（「順位」
// 「後回し」「先生だから」「あなただから」「順番の話」は凛編に未使用）。
// 対応：c1389 の jump を c285 から新規場面へ付け替え、この経路だけに
// 挿入した（c1383 の branch 自体は不変。else 経路は従来どおり
// c1395 から c285 へ合流）。新規場面では悠太が「俺は後回しでしたか」
// と受け取り、凛が「順番の話じゃないの」と小さく衝突する。悠太は
// 先に言えたなら俺にも、と数えたかったのは俺だと認め、凛の
// 「先生に言えたのは先生だからなの。あなたに言えないのは
// あなただからなの」へ「順位にしません。後回しにもしません。
// 先に言えたまま、言えないまま聞きます」と選び直す。凛は
// 「うん、それでいいの」と受ける。地の文で先に言えたことを
// 順位にも後回しにもせず c285 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1389 へ到達する状態が
// open=1 のみ・c285 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c285 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「真壁先生には、先に開示できた。怖くても、逃げなかった。なのに、あなたには開示できないまま」——凛さんはそう言った。先に言えたことと、言えないままが、並んでいた。'],
  ['悠太', '俺は後回し'], ['悠太', 'でしたか'],
  ['凛', '順番の', 'serious'], ['凛', '話じゃないの', 'serious'],
  ['悠太', '先に言えたなら'], ['悠太', '俺にも、と'],
  ['悠太', '数えたかった'], ['悠太', 'のは俺です'],
  ['凛', '先生に言えたのは', 'serious'], ['凛', '先生だからなの', 'serious'],
  ['凛', 'あなたに', 'sad'], ['凛', '言えないのは', 'sad'],
  ['凛', 'あなただからなの', 'sad'],
  ['悠太', '順位にしません'], ['悠太', '後回しにも'],
  ['悠太', 'しません'],
  ['悠太', '先に言えたまま'], ['悠太', '言えないまま'],
  ['悠太', '聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2953;

const br = g.scenes.find(x => x.id === 'c1383');
if (!br || !br.branch || br.branch.flag !== 'open' || br.branch.min !== 1 ||
    br.branch.then !== 'c1384' || br.branch.else !== 'c1390') {
  throw new Error(`c1383 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1389');
if (!tail || tail.name !== '凛' || tail.text !== '開示できないまま。' || tail.jump !== 'c285') {
  throw new Error(`c1389 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1389,c1395') {
  throw new Error(`c285 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1384', '真壁先生には'], ['c1386', '怖くても'],
  ['c1390', '発表の場では'], ['c285', '言いたいことは山'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['順位', '後回し', '先生だから', 'あなただから', '順番の話']) {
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
  const hits = { ['c' + START]: new Set(), c1389: new Set(), c285: new Set() };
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
const isTarget = s => s === 'open=1';
const before = explore();
if (before.hits.c1389.size === 0 || ![...before.hits.c1389].every(isTarget)) {
  throw new Error(`c1389 states before mismatch: ${[...before.hits.c1389]}`);
}
if (![...before.hits.c285].some(isTarget) || ![...before.hits.c285].some(s => !isTarget(s))) {
  throw new Error(`c285 states before mismatch: ${[...before.hits.c285]}`);
}

g.scenes.find(x => x.id === 'c1389').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '先に言えたことを順位にも後回しにも、言えないままを順番の遅れにもせず、先に言えた事実で言えないままを数えようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、先に言えたまま、言えないまま聞くための手だった。凛さんは静かに息を吐いた。', jump: 'c285' });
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
const expected = predsBefore.filter(id => id !== 'c1389').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c285 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1389->c${START}, merge c285; c1389 states=${[...before.hits.c1389].join(' ')}; ends=${[...after.endsReached].join(',')}`);
