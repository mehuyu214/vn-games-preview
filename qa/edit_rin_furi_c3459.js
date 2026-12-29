// W2 質的改善：凛編 c173 区間（発表から教授の言葉まで120ノードの
// 区間）の履行欠落解消。
// 高峰教授の「気づかないふりが、一番の指導だよ」「自力で直せた、
// それが答えだ」に対し、凛は何も受け取らないまま小野寺の礼へ
// 進んでいた。気づかないふりを「見守りだった」と美談化して教授を
// 免罪することにも、「放っておかれた」と断定して直した事実を恨みに
// 変えることにもせず、知っていたまま黙っていたことをそのまま聞く
// 選び直し c3459 以降を c660 の直後に挿入し、c195 へ接続する。
// 診断（2026-12-30 03:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン次回候補の凛編
// c173 区間を現行テキストで確認した。区間直後の c2126-c2163 は
// 勝ちを分け前・手柄の証拠にしない軸であるのに対し、ここでは
// 知っていたまま黙っていたことの帰属——見守りだったか放って
// おかれたかを誰が決めるか——という軸が別である
// （新規フレーズは凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c660・c195 へ到達する状態集合が
// 一致すること、変更後に新規場面・c195 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「気づかないふりが、一番の指導だよ」——高峰教授は、そう言った。凛は黙った。知っていたまま黙っていたことは、見守りだったと美談にすることも、放っておかれたと断定することもできた。彼女は、記録の束を抱えたまま、顔を上げた。'],
  ['悠太', '見守ってたんですね'],
  ['凛', '見守りだったかは', 'serious'],
  ['凛', '受け取る側が', 'serious'],
  ['凛', '決めるのよ', 'serious'],
  ['悠太', '放っておかれたと'],
  ['悠太', '思ってました'],
  ['凛', '知っていたまま', 'sad'],
  ['凛', '黙っていたのよ', 'sad'],
  ['悠太', '指導だったと'],
  ['悠太', '決めつけません'],
  ['悠太', '黙っていたまま'],
  ['悠太', '聞きます'],
  ['凛', 'うん、それでいいの', 'smile'],
];
const START = 3459;

const n660 = g.scenes.find(x => x.id === 'c660');
if (!n660 || n660.name !== '高峰' || !(n660.text || '').includes('それが答えだ') || n660.jump !== 'c195') {
  throw new Error(`c660 mismatch: ${JSON.stringify(n660)}`);
}
const checks = [
  ['c194', '気づかないふりが'],
  ['c688', '一番の指導だよ'],
  ['c195', '教授ぅ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['見守りだった', '知っていたまま', '黙っていたまま', '決めつけません', '放っておかれた', '見守ってた', '受け取る側が']) {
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
  const hits = { ['c' + START]: new Set(), c660: new Set(), c195: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (!sameSet(before.hits.c660, before.hits.c195) || before.hits.c660.size === 0) {
  throw new Error(`c660/c195 states before mismatch: ${[...before.hits.c660]} vs ${[...before.hits.c195]}`);
}

n660.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '気づかないふりを見守りだったと美談化して教授を免罪することにも、放っておかれたと断定して直した事実を恨みに変えることにもせず、知っていたまま黙っていたことをそのまま聞くための手だった。凛は、静かに頷いた。', jump: 'c195' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c660)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c195, before.hits.c195)) {
  throw new Error(`c195 merge mismatch: ${[...after.hits.c195]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c660->c${START}, merge c195; states=${before.hits.c660.size} ${[...before.hits.c660].join(' ')}; ends=${ends.join(',')}`);
