// W2 質的改善：凛編 c1291 open 回収 else 経路（open<1、c1299-c1305）の
// 「真壁先生にはまだ言ってない。発表の場で、正面から出す。
// それが私の決めた戦い方よ。付き合って、悠太」への履行欠落解消。
// 「まだ」を遅れ・直すべき未完了として受け取り直すことも、「付き合って」を
// 言わないことへの許可として受け取ることもせず、まだのまま発表で出す
// 選び直し c2732 以降を else 経路だけに挿入し、c171 へ接続。
// 診断（2026-12-25 04:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （凛 c1291 open else 経路）を再照合し、else 経路は回収台詞から
// 発表前日リハーサル c171 へ直行し、「まだ言ってない」「付き合って」
// 自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：分岐直前 c1902-c1936 が開示／言わずに
// 来たことを正面・戦い方の保証や証拠にしない軸、c2475-c2504 が言わない
// ことを悠太の隠し事にしない軸、then 経路 c2701-c2731 が怖さの所有の軸
// であるのに対し、ここでは「まだ」の意味——まだ言っていないことは
// 遅れや直すべき未完了ではなく、付き合っては許可を求める言葉でも
// ない——という軸が別であることを現行テキストで確認して対象にした
// （「まだのまま」「許可」「直したく」「直すもの」「遅れに」
// 「付き合います」「まま行く」「言ってないと」は凛編に未使用）。
// 対応：c1305 の jump を c171 から新規場面へ付け替え、else 経路だけに
// 挿入した（c1291 の branch 自体は不変。then 経路は c2731 から
// 従来どおり c171 へ合流）。
// 新規場面では悠太が「まだ間に合います。先に言えば遅れにはなりません」と
// 受け取り直し、凛が「私のまだを遅れにしないで」と小さく衝突する。
// 悠太は言ってないと聞けば直したくなる逃げを認め、凛の「直すものじゃ
// ないの。発表で出す。それで決めたの」「付き合ってと言ったのは許可が
// 欲しいからじゃない」へ「付き合います。許可じゃなく、まだのまま隣に
// います」と選び直す。凛は「じゃあ、まだのまま行くわよ」と受ける。
// 地の文でまだを遅れや未完了にも付き合ってを許可にもせず c171 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1305 へ到達する状態が open<1 のみ・
// c171 へ到達する状態が open 両型であること、変更後に新規場面へ到達する
// 状態が open<1 のみ・c171 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「真壁先生にはまだ言ってない。発表の場で、正面から出す。それが私の決めた戦い方よ。付き合って、悠太」——凛さんはそう言った。でも「まだ」は、遅れているという意味ではなかった。'],
  ['悠太', 'まだ間に'],
  ['悠太', '合います'],
  ['悠太', '先に言えば'],
  ['悠太', '遅れには'],
  ['悠太', 'なりません'],
  ['凛', '私のまだを', 'sad'],
  ['凛', '遅れに', 'sad'],
  ['凛', 'しないで', 'sad'],
  ['悠太', '言ってないと'],
  ['悠太', '聞けば、'],
  ['悠太', '直したく'],
  ['悠太', 'なります'],
  ['凛', '直すものじゃ', 'serious'],
  ['凛', 'ないの', 'serious'],
  ['凛', '発表で出す', 'serious'],
  ['凛', 'それで決めたの', 'serious'],
  ['凛', '付き合ってと', 'serious'],
  ['凛', '言ったのは', 'serious'],
  ['凛', '許可が欲しい', 'serious'],
  ['凛', 'からじゃない', 'serious'],
  ['悠太', '付き合います'],
  ['悠太', '許可じゃなく'],
  ['悠太', 'まだのまま'],
  ['悠太', '隣にいます'],
];
const TAIL = [
  ['凛', 'じゃあ、まだの', 'smile'],
  ['凛', 'まま行くわよ', 'smile'],
];
const START = 2732;

const branchNode = g.scenes.find(x => x.id === 'c1291');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'open', min: 1, then: 'c1292', else: 'c1299' })) {
  throw new Error(`c1291 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'c1305');
if (!tail || tail.name !== '凛' || tail.text !== '付き合って、悠太' || tail.jump !== 'c171') {
  throw new Error(`c1305 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c171').slice().sort().join(',') !== 'c1305,c2731') {
  throw new Error(`c171 predecessors mismatch: ${JSON.stringify(predsOf('c171'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1299', '真壁先生には'],
  ['c1300', 'まだ言ってない'],
  ['c1302', '正面から出す'],
  ['c1304', '決めた戦い方よ'],
  ['c171', '発表前日'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['まだのまま', '許可', '直したく', '直すもの', '遅れに', '付き合います', 'まま行く', '言ってないと']) {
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
  const hits = { ['c' + START]: new Set(), c1305: new Set(), c171: new Set() };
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
const before = explore();
if (before.hits.c1305.size === 0 || ![...before.hits.c1305].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`c1305 states before mismatch: ${[...before.hits.c1305]}`);
}
if (![...before.hits.c171].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.c171].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c171 states before mismatch: ${[...before.hits.c171]}`);
}

g.scenes.find(x => x.id === 'c1305').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '真壁先生にまだ言っていないことを、「真壁先生にはまだ言ってない。発表の場で、正面から出す。それが私の決めた戦い方よ。付き合って、悠太」で遅れや直すべき未完了にせず、付き合ってを言わないことへの許可として受け取ることもせず、彼女が自分の言葉で「じゃあ、まだのまま行くわよ」と言えるまだのままであるよう、まだを挽回の対象にも、発表で出すことを遅れの言い訳にも、付き合ってを許可の証明にもしないための手だった。凛は発表資料を閉じ、明日の会場の方を見た。', jump: 'c171' });
const after = explore();
const startHits = after.hits['c' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c171].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.c171].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c171 merge mismatch: ${[...after.hits.c171]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c171').slice().sort().join(',') !== 'c2731,' + CLOSE) {
  throw new Error(`c171 predecessors after edit mismatch: ${JSON.stringify(predsOf('c171'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1305->c${START}, merge c171; ends=${[...after.endsReached].join(',')}`);
