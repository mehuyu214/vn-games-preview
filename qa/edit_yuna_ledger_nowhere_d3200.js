// W2 質的改善：優奈編 d1641 ledger 回収 then 経路（ledger=1、
// d1642-d1650）の「記録が、祖母の気持ちを教えてくれた。私の気持ちは、
// 記録のどこにもないの。」への履行欠落解消。
// 記録を祖母の気持ちそのものにも、記録にないことを気持ちの欠如にも
// せず、記録のどこにもないまま私の気持ちでいる選び直し
// d3200-d3219 を then 経路だけに挿入し、合流 d392 へ接続。
// 診断（2026-12-23 12:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1641 ledger 回収 then 経路を照合した。
// 回収直前の d2056-d2085 で悠太は台帳を調べることも園田さんに聞く
// ことも祖母の気持ちが届いた証明にせず、賞賛で済ませもせず、
// d2085 は「ないの」「いないの」と言えるよう届いていない声を
// 受け取る手として閉じる。だが then 経路では優奈が「記録が、祖母の
// 気持ちを教えてくれた。私の気持ちは、記録のどこにもないの。」
// （d1642-d1650）と言い切ったまま d392「わたしの言葉は、まだ
// 製本中なんです」へ直行していた。記録が教えてくれたのは貸出の
// 事実のはずが、その場で言い直されなければ、記録を祖母の気持ち
// そのものとして閉じたり、記録のどこにもない私の気持ちは
// 気持ちとして欠けているものとして閉じてしまう。
// 既存の選び直しとの切り分け：d2845-d2865 が記録を罪の断定／楽な
// 答えにしない軸、d2910-d2931 が GOOD 側で記録を気持ちそのものに
// せず「言葉にできた」を完了宣言にしない軸、d2056-d2085 が調べる／
// 聞くを届いた証明にしない軸であるのに対し、ここでは回収台詞の
// 中身そのもの——記録にないことを気持ちの欠如にせず、記録の
// どこにもないまま私の気持ちでいること——という不在の帰属の軸が
// 別であることを現行テキストで確認して対象にした（「記録にない」
// 「書かれてない」「記録になくても」「どこにもないまま」
// 「台帳に書けば」は優奈編に未使用）。
// 対応：d1650 の jump を d392 から新規場面へ付け替え、then 経路だけに
// 挿入した（d1641 の branch 自体は不変。else 経路は d1651-d1659 から
// 従来どおり d392 へ合流）。
// 新規場面では悠太が「記録のどこにもない、ですね」と受け取り直し、
// 優奈が「記録にない気持ちは、ないの？」と小さく衝突する。悠太は
// 台帳に書けばあると言えて楽だと認め、優奈の「書かれてない日は、
// 気持ちもないの？」へ「記録になくても気持ちはここにあります」と
// 選び直す。優奈は「じゃあ、記録のどこにもないまま私の気持ちで
// いいの」と受ける。地の文で記録を気持ちそのものにも記録にない
// ことを欠如にもしないための手として d392 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1650 へ到達する
// 状態が ledger=1 のみ・d392 へ到達する状態が ledger 0/1 である
// こと、変更後に新規場面へ到達する状態が ledger=1 のみ・d392 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3200', '', '「記録が、祖母の気持ちを教えてくれた。私の気持ちは、記録のどこにもないの」——優奈さんはそう言った。でも記録に残るのは貸出の事実で、記録にないことと、気持ちがないことは、同じではないはずだった。', 'd3201'],
  ['d3201', '悠太', '記録のどこにも', 'd3202'],
  ['d3202', '悠太', 'ない、ですね', 'd3203'],
  ['d3203', '優奈', '記録にない', 'd3204', { face: 'sad', char: true }],
  ['d3204', '優奈', '気持ちは、', 'd3205', { face: 'sad', char: true }],
  ['d3205', '優奈', 'ないの？', 'd3206', { face: 'sad', char: true }],
  ['d3206', '悠太', '台帳に書けば', 'd3207'],
  ['d3207', '悠太', 'あると言えて', 'd3208'],
  ['d3208', '悠太', '楽なんです', 'd3209'],
  ['d3209', '優奈', '書かれてない', 'd3210', { face: 'serious', char: true }],
  ['d3210', '優奈', '日は、気持ちも', 'd3211', { face: 'serious', char: true }],
  ['d3211', '優奈', 'ないの？', 'd3212', { face: 'serious', char: true }],
  ['d3212', '悠太', '記録になくても', 'd3213'],
  ['d3213', '悠太', '気持ちは', 'd3214'],
  ['d3214', '悠太', 'ここにあります', 'd3215'],
  ['d3215', '優奈', 'じゃあ、記録の', 'd3216', { face: 'smile', char: true }],
  ['d3216', '優奈', 'どこにもないまま', 'd3217', { face: 'smile', char: true }],
  ['d3217', '優奈', '私の気持ちで', 'd3218', { face: 'smile', char: true }],
  ['d3218', '優奈', 'いいの', 'd3219', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1641');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ledger', min: 1, then: 'd1642', else: 'd1651' })) {
  throw new Error(`d1641 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1650');
if (!tail || tail.name !== '優奈' || tail.text !== 'ないの。' || tail.jump !== 'd392') {
  throw new Error(`d1650 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d392').slice().sort().join(',') !== 'd1650,d1659') {
  throw new Error(`d392 predecessors mismatch: ${JSON.stringify(predsOf('d392'))}`);
}
if (predsOf('d1650').join(',') !== 'd1649') {
  throw new Error(`d1650 predecessors mismatch: ${JSON.stringify(predsOf('d1650'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3200) throw new Error(`unexpected id >= d3200: ${n.id}`);
}
const checks = [
  ['d1649', '記録のどこにも'],
  ['d2085', '届いていない声を受け取るための手'],
  ['d392', 'わたしの言葉は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['記録にない', '書かれてない', '記録になくても', 'どこにもないまま', '台帳に書けば']) {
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
  const hits = { d3200: new Set(), d1650: new Set(), d392: new Set() };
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
if (before.hits.d1650.size === 0 || ![...before.hits.d1650].every(s => s === 'ledger=1')) {
  throw new Error(`d1650 states before mismatch: ${[...before.hits.d1650]}`);
}
for (const s of ['ledger=0', 'ledger=1']) {
  if (!before.hits.d392.has(s)) throw new Error(`d392 states before mismatch: ${[...before.hits.d392]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1650').jump = 'd3200';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3219', name: '', text: '台帳を調べたいと言ったことを、「記録が、祖母の気持ちを教えてくれた」で記録を祖母の気持ちそのものにしたことにも、「私の気持ちは、記録のどこにもないの」で記録にないことを気持ちの欠如にしたことにもせず、彼女が自分の言葉で「記録のどこにもないまま私の気持ちでいいの」と言える気持ちが記録の有無で審査されず、ないことが欠如の請求にもされず、記録のどこにもないまま彼女の気持ちであるよう、記録を気持ちそのものにも記録にないことを欠如にもしないための手だった。優奈さんは閉じた頁にそっと手を置き、改めてこちらを見た。', jump: 'd392' });

const after = explore();
if (![...after.hits.d3200].every(s => s === 'ledger=1') || after.hits.d3200.size === 0) {
  throw new Error(`d3200 states mismatch: ${[...after.hits.d3200]}`);
}
for (const s of ['ledger=0', 'ledger=1']) {
  if (!after.hits.d392.has(s)) throw new Error(`d392 merge mismatch: ${[...after.hits.d392]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d392').slice().sort().join(',') !== 'd1659,d3219') {
  throw new Error(`d392 predecessors after edit mismatch: ${JSON.stringify(predsOf('d392'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3200-d3219 (${SCENE.length + 1} nodes), d1650->d3200, merge d392; ends=${[...after.endsReached].join(',')}`);
