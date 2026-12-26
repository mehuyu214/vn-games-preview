// W2 質的改善：凛編 c1457 open then 経路の回収台詞
// 「真壁先生には、先に開示した。逃げなかった。
// 今は、あなたにも全部言えるの」への履行欠落解消。
// 全部言えることを全部言わなければならない義務にも、
// 言えない日を後退にも、言える今を逃げなかった日の
// 証明にもせず、言える今は今の彼女のまま受け取る
// 選び直し c3159 以降をこの経路だけに挿入し、c264 へ接続。
// 診断（2026-12-27 08:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1457 then 経路
// c1458-c1462 は回収台詞を言い切ったまま c264 へ直行していた。
// 分岐直前の c1865-c1901 は隣を成果にしない軸、c1383 open then 経路
// c2953-c2975 は先に言えたことを順位・後回しにしない軸であるのに対し、
// ここでは「今は、あなたにも全部言えるの」の扱い——全部言えることを
// 全部言わなければならない義務にも、言えない日を後退にもしない——
// という軸が別であることを現行テキストで確認して対象にした
// （「全部言えるなら」「全部言わなきゃ」「全部聞けると」
// 「言えるのは」「言える日も」「言えない日も」「義務にしません」は
// 凛編に未使用）。
// 対応：c1462 の jump を c264 から新規場面へ付け替え、この経路だけに
// 挿入した（c1457 の branch 自体は不変。else 経路は従来どおり
// c1467 から c264 へ合流）。新規場面では悠太が「全部言えるなら
// 聞きたいです」と受け取り、凛が「全部言わなきゃいけないの？」と
// 小さく衝突する。悠太は言えるなら全部聞けると思ったのは俺だと認め、
// 凛の「言えるのは今の私のままなの」へ「言える日も、言えない日も、
// 義務にしません」と選び直し、凛は「うん、それでいいの」と受ける。
// 地の文で全部言えることを義務にも証明にも後退にもせず c264 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1462 へ到達する状態が
// open>=1 のみ・c264 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c264 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「真壁先生には、先に開示した。逃げなかった。今は、あなたにも全部言えるの」——凛さんはそう言った。逃げなかった日と、全部言える今が、並んでいた。'],
  ['悠太', '全部言えるなら'], ['悠太', '聞きたいです'],
  ['凛', '全部言わなきゃ', 'serious'], ['凛', 'いけないの？', 'serious'],
  ['悠太', '言えるなら'], ['悠太', '全部聞けると'],
  ['悠太', '思ったのは'], ['悠太', '俺です'],
  ['凛', '言えるのは', 'sad'], ['凛', '今の私の', 'sad'], ['凛', 'ままなの', 'sad'],
  ['悠太', '言える日も'], ['悠太', '言えない日も'],
  ['悠太', '義務にしません'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3159;

const br = g.scenes.find(x => x.id === 'c1457');
if (!br || !br.branch || br.branch.flag !== 'open' || br.branch.min !== 1 ||
    br.branch.then !== 'c1458' || br.branch.else !== 'c1463') {
  throw new Error(`c1457 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1462');
if (!tail || tail.name !== '凛' || tail.text !== '全部言えるの。' || tail.jump !== 'c264') {
  throw new Error(`c1462 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c264').slice().sort();
if (predsBefore.join(',') !== 'c1462,c1467') {
  throw new Error(`c264 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1458', '真壁先生には'], ['c1460', '逃げなかった'],
  ['c1461', '今は、あなたにも'], ['c264', '帰る場所'],
  ['c1901', '隣を成果にしない'], ['c2975', '順位にも後回しにも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['全部言えるなら', '全部言わなきゃ', '全部聞けると', '言えるのは', '言える日も', '言えない日も', '義務にしません']) {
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
  const hits = { ['c' + START]: new Set(), c1462: new Set(), c264: new Set() };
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
const isTarget = s => s !== 'open=0';
const before = explore();
if (before.hits.c1462.size === 0 || ![...before.hits.c1462].every(isTarget)) {
  throw new Error(`c1462 states before mismatch: ${[...before.hits.c1462]}`);
}
if (![...before.hits.c264].some(isTarget) || ![...before.hits.c264].some(s => !isTarget(s))) {
  throw new Error(`c264 states before mismatch: ${[...before.hits.c264]}`);
}

g.scenes.find(x => x.id === 'c1462').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '全部言えることを全部言わなければならない義務にも、言えない日を後退にも、言える今を逃げなかった日の証明にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、言える今は今の彼女のまま受け取るための手だった。凛さんは静かに息を吐いた。', jump: 'c264' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c264].some(isTarget) || ![...after.hits.c264].some(s => !isTarget(s))) {
  throw new Error(`c264 merge mismatch: ${[...after.hits.c264]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c264').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1462').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c264 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1462->c${START}, merge c264; c1462 states=${[...before.hits.c1462].join(' ')}; ends=${[...after.endsReached].join(',')}`);
