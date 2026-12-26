// W2 質的改善：凛編 c1354 guard then 経路の回収台詞
// 「あの日、廊下で真壁先生を追ってくれた。守る側に回ってくれた。
// 守られたのに、全部は話せなかった」への履行欠落解消。
// 守られたことを話せなかった分の埋め合わせにも、守りが
// 届かなかった証拠にもせず、守られたまま話せなかったまま聞く
// 選び直し c2860 以降をこの経路だけに挿入し、c280 へ接続。
// 診断（2026-12-26 17:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合し、
// c1354 の then 経路 c1355-c1362 は回収台詞を言い切ったまま
// c280（小野寺の台詞）へ直行していた。分岐直前の c1778-c1802 は
// 守る／支えるを言葉の請求・借りにしない軸、else 経路は
// 「支えられたのに、全部は話せなかった」で未対応であるのに対し、
// ここでは守られた事実と話せなかった事実の扱い——守られたことを
// 話せなかった分の埋め合わせにも、話せなかったことを守りが
// 届かなかった証拠にもせず、残りを今ここで言わせようとしない——
// という軸が別であることを現行テキストで確認して対象にした
// （「埋め合わせ」「届かなかった」「守られたまま」
// 「話せなかったまま」は凛編に未使用）。
// 対応：c1362 の jump を c280 から新規場面へ付け替え、この経路だけに
// 挿入した（c1354 の branch 自体は不変。else 経路は従来どおり
// c1369 から c280 へ合流）。新規場面では悠太が「全部は、
// 話せなかった」と受け取り、凛が「守りが、届かなかった？」と
// 小さく衝突する。悠太は守れたなら全部聞けたと思えば楽だと認め、
// 凛の「守られたのは本当。でも話せなかったのも本当なの」へ
// 「守られたまま、話せなかったまま聞きます」と選び直す。凛は
// 「うん、そのままでいいの」と受ける。地の文で守られたことを
// 埋め合わせにも届かなかった証拠にもせず c280 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1362 へ到達する状態が
// guard>=1 のみ・c280 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c280 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、廊下で真壁先生を追ってくれた。守る側に回ってくれた。守られたのに、全部は話せなかった」——凛さんはそう言った。守られた日と、話せなかった今が、並んでいた。'],
  ['悠太', '全部は、'], ['悠太', '話せなかった'],
  ['凛', '守りが、', 'sad'], ['凛', '届かなかった？', 'sad'],
  ['悠太', '守れたなら、'], ['悠太', '全部聞けたと'], ['悠太', '思えば楽です'],
  ['凛', '守られたのは', 'serious'], ['凛', '本当。でも', 'serious'], ['凛', '話せなかった', 'serious'], ['凛', 'のも本当なの', 'serious'],
  ['悠太', '守られたまま、'], ['悠太', '話せなかった'], ['悠太', 'まま聞きます'],
];
const TAIL = [
  ['凛', 'うん、', 'smile'], ['凛', 'そのままで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 2860;

const br = g.scenes.find(x => x.id === 'c1354');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1355' || br.branch.else !== 'c1363') {
  throw new Error(`c1354 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1362');
if (!tail || tail.name !== '凛' || tail.text !== 'せなかった。' || tail.jump !== 'c280') {
  throw new Error(`c1362 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1362,c1369') {
  throw new Error(`c280 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1355', 'あの日、廊下で'], ['c1360', '守られたのに、'],
  ['c1369', 'せなかった。'], ['c280', 'せ、先輩！'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['埋め合わせ', '届かなかった', '守られたまま', '話せなかったまま']) {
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
  const hits = { ['c' + START]: new Set(), c1362: new Set(), c280: new Set() };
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
const isTarget = s => s !== 'guard=0';
const before = explore();
if (before.hits.c1362.size === 0 || ![...before.hits.c1362].every(isTarget)) {
  throw new Error(`c1362 states before mismatch: ${[...before.hits.c1362]}`);
}
if (![...before.hits.c280].some(isTarget) || ![...before.hits.c280].some(s => !isTarget(s))) {
  throw new Error(`c280 states before mismatch: ${[...before.hits.c280]}`);
}

g.scenes.find(x => x.id === 'c1362').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '守られたことを話せなかった分の埋め合わせにも、話せなかったことを守りが届かなかった証拠にもせず、残りを今ここで言わせようともせず、彼女が自分の言葉で「そのままでいいの」と言えるよう、守られたまま話せなかったまま聞くための手だった。凛さんは街灯の下で、静かに息を吐いた。', jump: 'c280' });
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
const expected = predsBefore.filter(id => id !== 'c1362').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c280 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1362->c${START}, merge c280; c1362 states=${[...before.hits.c1362].join(' ')}; ends=${[...after.endsReached].join(',')}`);
