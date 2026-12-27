// W2 質的改善：凛編 c1306 stand else 経路の回収台詞
// 「あの日、一歩下がって、データを守ってくれた。でも今夜は、
// 隣で聞いてほしいの。」への履行欠落解消。
// データを守ったことを空いた隣の代わりにせず、データはデータの
// まま、空いた隣は空いたまま、今夜の「聞いてほしい」を彼女の
// 言葉のまま受け取る選び直し c3265 以降をこの経路だけに挿入し、
// c2275 へ接続。
// 診断（2026-12-27 21:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン候補の c1306 else 経路
// c1314-c1320 が回収台詞を言い切ったまま合流点 c2275 へ直行して
// いた。分岐直前の c2164-c2200 は隣に立ったこと／一歩下がったことを
// 当然の場所／取り返しにせず数値に逃げない軸、then 経路の
// c3241-c3264 は一緒に頭を下げたことを代わりに謝ったことにしない
// 軸、合流直後の c2275 以降は聞いてほしいを今夜の答えで測らず
// 祝いで流さない軸であるのに対し、ここでは「データを守った」
// ことの扱い——守れたデータで空いた隣を埋めるのではない——と
// いう不在の帰属の軸が別であることを現行テキストで確認した
// （新規フレーズは凛編に未使用。「聞いてほしいは」「そのままです」
// は直近の選び直しへの意図的な回収として再使用）。
// 対応：c1320 の jump を c2275 から新規場面へ付け替え、この経路
// だけに挿入した（c1306 の branch 自体は不変。then 経路は c3264
// から従来どおり c2275 へ合流）。新規場面では悠太が「データを
// 守れたんですね」と受け取り、凛が「データで、隣が空いたこと
// 消えるの？」と小さく衝突する。悠太は守れたデータで空いた隣を
// 埋めたかったと認め、凛の「空いた隣は空いたままよ」へ「データは
// データのまま、空いた隣は空いたまま、聞いてほしいはそのまま
// です」と選び直し、凛は「うん、空いた隣は空いたままで、隣で
// 聞いてほしいの」と受ける。地の文でデータを守ったことを空いた
// 隣の代わりにせず c2275 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1320 へ到達する状態が
// stand=0 のみ・c2275 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c2275 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、一歩下がって、データを守ってくれた。でも今夜は、隣で聞いてほしいの。」——凛さんはそう言った。一歩下がったことと、データと、今夜が、並んでいた。'],
  ['悠太', 'データを守れた'], ['悠太', 'んですね'],
  ['凛', 'データで、', 'serious'], ['凛', '隣が空いたこと', 'serious'],
  ['凛', '消えるの？', 'serious'],
  ['悠太', '守れたデータで'], ['悠太', '空いた隣を'],
  ['悠太', '埋めたかった'], ['悠太', 'んです'],
  ['凛', '空いた隣は', 'sad'], ['凛', '空いたままよ', 'sad'],
  ['悠太', 'データは'], ['悠太', 'データのまま'],
  ['悠太', '空いた隣は'], ['悠太', '空いたまま'],
  ['悠太', '聞いてほしいは'], ['悠太', 'そのままです'],
];
const TAIL = [
  ['凛', 'うん、空いた隣は', 'smile'], ['凛', '空いたままで、', 'smile'],
  ['凛', '隣で聞いて', 'smile'], ['凛', 'ほしいの', 'smile'],
];
const START = 3265;

const br = g.scenes.find(x => x.id === 'c1306');
if (!br || !br.branch || br.branch.flag !== 'stand' || br.branch.min !== 1 ||
    br.branch.then !== 'c1307' || br.branch.else !== 'c1314') {
  throw new Error(`c1306 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1320');
if (!tail || tail.name !== '凛' || tail.text !== 'ほしいの。' || tail.jump !== 'c2275') {
  throw new Error(`c1320 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c2275').slice().sort();
if (predsBefore.join(',') !== 'c1320,c3264') {
  throw new Error(`c2275 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1314', 'あの日、一歩'], ['c1317', 'くれた。'],
  ['c2275', '隣で聞いてほしいの'],
  ['c2200', '当然の場所や取り返しにせず'],
  ['c2164', '一歩下がってデータを守ったことを取り返しにすれば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['データで', '隣が空', '空いた', '消えるの', '埋めたかった', 'データのまま', '空いたまま', '守れたデータで']) {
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
  const hits = { ['c' + START]: new Set(), c1320: new Set(), c2275: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`stand=${f.stand || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.c1320.size === 0 || ![...before.hits.c1320].every(isTarget)) {
  throw new Error(`c1320 states before mismatch: ${[...before.hits.c1320]}`);
}
if (![...before.hits.c2275].some(isTarget) || ![...before.hits.c2275].some(s => !isTarget(s))) {
  throw new Error(`c2275 states before mismatch: ${[...before.hits.c2275]}`);
}

g.scenes.find(x => x.id === 'c1320').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '一歩下がってデータを守ったことを、空いた隣の代わりにせず、彼女が自分の言葉で「空いた隣は空いたままで、隣で聞いてほしいの」と言えるよう、データはデータのまま、空いた隣は空いたまま、今夜の聞いてほしいを彼女の言葉のまま受け取るための手だった。凛さんは会場のざわめきの中で、静かに息を吐いた。', jump: 'c2275' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c2275].some(isTarget) || ![...after.hits.c2275].some(s => !isTarget(s))) {
  throw new Error(`c2275 merge mismatch: ${[...after.hits.c2275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c2275').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1320').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c2275 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1320->c${START}, merge c2275; c1320 states=${[...before.hits.c1320].join(' ')}; ends=${[...after.endsReached].join(',')}`);
