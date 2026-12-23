// W2 質的改善：優奈編 d1641 ledger 回収 else 経路（ledger=0、
// d1651-d1659）の「人の声が、祖母の気持ちを届けてくれた。私の声は、
// まだ届いていないの。」への履行欠落解消。
// 人の声を祖母の気持ちそのものにも、まだ届いていないことを声の
// 欠如にもせず、届いていないまま私の声でいる選び直し
// d3220-d3239 を else 経路だけに挿入し、合流 d392 へ接続。
// 診断（2026-12-23 14:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1641 ledger 回収 else 経路を照合した。
// 回収直前の d2056-d2085 で悠太は台帳を調べることも園田さんに聞く
// ことも祖母の気持ちが届いた証明にせず、賞賛で済ませもせず、
// d2085 は「ないの」「いないの」と言えるよう届いていない声を
// 受け取る手として閉じる。then 経路は前ランで d3200-d3219 を
// 挿入済み。だが else 経路では優奈が「人の声が、祖母の気持ちを
// 届けてくれた。私の声は、まだ届いていないの。」（d1651-d1659）と
// 言い切ったまま d392「わたしの言葉は、まだ製本中なんです」へ
// 直行していた。人の声が伝えたのはその人が覚えていることのはずが、
// その場で言い直されなければ、人の声を祖母の気持ちそのものとして
// 閉じたり、まだ届いていない私の声を声として欠けているものとして
// 閉じてしまう。
// 既存の選び直しとの切り分け：d2056-d2085 が調べる／聞くを届いた
// 証明にしない軸、d2932-d2955 が GOOD 側で人の声を気持ちそのものに
// せず「届いたの」を完了宣言にしない軸、d3200-d3219 が記録にない
// ことを気持ちの欠如にしない軸であるのに対し、ここでは回収台詞の
// 中身そのもの——まだ届いていないことを声の欠如にせず、届いて
// いないまま私の声でいること——という未達の帰属の軸が別である
// ことを現行テキストで確認して対象にした（「届いてない」
// 「届けてもらえば」「届かない日は」「届かなくても」
// 「私の声でいい」は優奈編に未使用）。
// 対応：d1659 の jump を d392 から新規場面へ付け替え、else 経路だけに
// 挿入した（d1641 の branch 自体は不変。then 経路は d3200-d3219 から
// 従来どおり d392 へ合流）。
// 新規場面では悠太が「人の声が、届けてくれたんですね」と受け取り
// 直し、優奈が「私の声は、届いてない声なの？」と小さく衝突する。
// 悠太は届けてもらえば届いたと言えて楽だと認め、優奈の「届かない
// 日は、私の声もないの？」へ「届かなくても声はここにあります」と
// 選び直す。優奈は「じゃあ、届いていないまま私の声でいいの」と
// 受ける。地の文で人の声を気持ちそのものにもまだ届いていない
// ことを声の欠如にもしないための手として d392 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1659 へ到達する
// 状態が ledger=0 のみ・d392 へ到達する状態が ledger 0/1 である
// こと、変更後に新規場面へ到達する状態が ledger=0 のみ・d392 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3220', '', '「人の声が、祖母の気持ちを届けてくれた。私の声は、まだ届いていないの」——優奈さんはそう言った。でも人の声に残るのはその人が覚えていることで、届いていないことと、声がないことは、同じではないはずだった。', 'd3221'],
  ['d3221', '悠太', '人の声が、', 'd3222'],
  ['d3222', '悠太', '届けてくれた', 'd3223'],
  ['d3223', '悠太', 'んですね', 'd3224'],
  ['d3224', '優奈', '私の声は、', 'd3225', { face: 'sad', char: true }],
  ['d3225', '優奈', '届いてない', 'd3226', { face: 'sad', char: true }],
  ['d3226', '優奈', '声なの？', 'd3227', { face: 'sad', char: true }],
  ['d3227', '悠太', '届けてもらえば', 'd3228'],
  ['d3228', '悠太', '届いたと言えて', 'd3229'],
  ['d3229', '悠太', '楽なんです', 'd3230'],
  ['d3230', '優奈', '届かない日は、', 'd3231', { face: 'serious', char: true }],
  ['d3231', '優奈', '私の声も', 'd3232', { face: 'serious', char: true }],
  ['d3232', '優奈', 'ないの？', 'd3233', { face: 'serious', char: true }],
  ['d3233', '悠太', '届かなくても', 'd3234'],
  ['d3234', '悠太', '声はここに', 'd3235'],
  ['d3235', '悠太', 'あります', 'd3236'],
  ['d3236', '優奈', 'じゃあ、届いて', 'd3237', { face: 'smile', char: true }],
  ['d3237', '優奈', 'いないまま', 'd3238', { face: 'smile', char: true }],
  ['d3238', '優奈', '私の声でいいの', 'd3239', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1641');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ledger', min: 1, then: 'd1642', else: 'd1651' })) {
  throw new Error(`d1641 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1659');
if (!tail || tail.name !== '優奈' || tail.text !== 'いないの。' || tail.jump !== 'd392') {
  throw new Error(`d1659 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d392').slice().sort().join(',') !== 'd1659,d3219') {
  throw new Error(`d392 predecessors mismatch: ${JSON.stringify(predsOf('d392'))}`);
}
if (predsOf('d1659').join(',') !== 'd1658') {
  throw new Error(`d1659 predecessors mismatch: ${JSON.stringify(predsOf('d1659'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3220) throw new Error(`unexpected id >= d3220: ${n.id}`);
}
const checks = [
  ['d1658', 'まだ届いて'],
  ['d2085', '届いていない声を受け取るための手'],
  ['d3219', '記録のどこにもないまま私の気持ちでいいの'],
  ['d392', 'わたしの言葉は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['届いてない', '届けてもらえば', '届かない日は', '届かなくても', '私の声でいい']) {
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
  const hits = { d3220: new Set(), d1659: new Set(), d392: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ledger=${f.ledger || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1659.size === 0 || ![...before.hits.d1659].every(s => s === 'ledger=0')) {
  throw new Error(`d1659 states before mismatch: ${[...before.hits.d1659]}`);
}
for (const s of ['ledger=0', 'ledger=1']) {
  if (!before.hits.d392.has(s)) throw new Error(`d392 states before mismatch: ${[...before.hits.d392]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1659').jump = 'd3220';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3239', name: '', text: '園田さんに聞きたいと言ったことを、「人の声が、祖母の気持ちを届けてくれた」で人の声を祖母の気持ちそのものにしたことにも、「私の声は、まだ届いていないの」で届いていないことを声の欠如にしたことにもせず、彼女が自分の声で「届いていないまま私の声でいいの」と言える声が届いたかどうかで審査されず、届いていないことが欠如の請求にもされず、届いていないまま彼女の声であるよう、人の声を気持ちそのものにも届いていないことを欠如にもしないための手だった。優奈さんは閉じた頁にそっと手を置き、改めてこちらを見た。', jump: 'd392' });

const after = explore();
if (![...after.hits.d3220].every(s => s === 'ledger=0') || after.hits.d3220.size === 0) {
  throw new Error(`d3220 states mismatch: ${[...after.hits.d3220]}`);
}
for (const s of ['ledger=0', 'ledger=1']) {
  if (!after.hits.d392.has(s)) throw new Error(`d392 merge mismatch: ${[...after.hits.d392]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d392').slice().sort().join(',') !== 'd3219,d3239') {
  throw new Error(`d392 predecessors after edit mismatch: ${JSON.stringify(predsOf('d392'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3220-d3239 (${SCENE.length + 1} nodes), d1659->d3220, merge d392; ends=${[...after.endsReached].join(',')}`);
