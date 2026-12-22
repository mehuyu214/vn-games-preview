// W2 質的改善：優奈編 d1615 together 回収 then 経路（together>=1、
// d1616-d1621）の「隣にいる、と言えたのに。私の言葉だけ、
// 届かないの。」への履行欠落解消。
// 隣にいると言えたことを言葉が届く資格の証明にも、届かないことを
// その資格の欠如にもせず、届かない私も彼女の言葉である選び直し
// d3120-d3139 を then 経路だけに挿入し、合流 d276 へ接続。
// 診断（2026-12-23 08:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1615 together 回収を照合した。
// 回収直前の d2095-d2115 で悠太は一緒に届けようと言うことも判断を
// 任せることも隣にいたことの証明にせず、d2115 は「届かないの」と
// 言えるよう届かない言葉を受け取る手として閉じる。だが then 経路では
// 優奈が「一緒に届けようと言ってくれた日。隣にいる、と言えたのに。
// 私の言葉だけ、届かないの。」（d1616-d1621）と言い切ったまま
// d276「……わたしは、」へ直行していた。「隣にいる、と言えた」は
// あの日の事実のはずが、その場で言い直されなければ、隣にいれば
// 言葉は届くはずだという資格の証明や、届かないのは彼女の言葉に
// 資格がないからだという欠如として閉じてしまう。
// 既存の選び直しとの切り分け：d2095-d2115 が一緒に／任せるを隣に
// いたことの証明にしない軸、下流 d2056-d2085 が調べたこと・聞いた
// ことを祖母の気持ちが届いた証明にしない軸であるのに対し、ここでは
// 回収台詞の中身そのもの——隣にいると言えたことを言葉が届く資格の
// 証明にも、届かないことをその資格の欠如にもせず、届かない私も
// 彼女の言葉であること——という言葉の帰属の軸が別であることを
// 現行テキストで確認して対象にした（「隣にいれば」「届かない私も」
// 「私の言葉なの」「その言葉の隣で」「届かない人」は優奈編に未使用）。
// 対応：d1621 の jump を d276 から新規場面へ付け替え、then 経路だけに
// 挿入した（d1615 の branch 自体は不変。else 経路は d1622-d1627 から
// 従来どおり d276 へ合流）。
// 新規場面では悠太が「隣にいる、と言えたのに届かないんですね」と
// 受け取り直し、優奈が「隣にいれば、届くはず？」と小さく衝突する。
// 悠太は隣にいれば届くと決めていたと認め、優奈の「届かない私も
// 私の言葉なの」へ「その言葉の隣で待ちます。届かない人と
// 決めつけません」と選び直す。優奈は「じゃあ、今日は届かない私の
// 言葉で隣にいるの」と受ける。地の文で言えたことを資格の証明にも
// 届かないことを資格の欠如にもしないための手として d276 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1621 へ到達する
// 状態が together>=1 のみ・d276 へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together>=1 のみ・d276 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3120', '', '「隣にいる、と言えたのに。私の言葉だけ、届かないの」——優奈さんはそう言った。でも隣にいると言えたことと、言葉が届くことは、同じではないはずだった。', 'd3121'],
  ['d3121', '悠太', '隣にいる、と', 'd3122'],
  ['d3122', '悠太', '言えたのに', 'd3123'],
  ['d3123', '悠太', '届かないんですね', 'd3124'],
  ['d3124', '優奈', '隣にいれば、', 'd3125', { face: 'sad', char: true }],
  ['d3125', '優奈', '届くはず？', 'd3126', { face: 'sad', char: true }],
  ['d3126', '悠太', '隣にいれば', 'd3127'],
  ['d3127', '悠太', '届くと', 'd3128'],
  ['d3128', '悠太', '決めてました', 'd3129'],
  ['d3129', '優奈', '届かない私も', 'd3130', { face: 'serious', char: true }],
  ['d3130', '優奈', '私の言葉なの', 'd3131', { face: 'serious', char: true }],
  ['d3131', '悠太', 'その言葉の隣で', 'd3132'],
  ['d3132', '悠太', '待ちます', 'd3133'],
  ['d3133', '悠太', '届かない人と', 'd3134'],
  ['d3134', '悠太', '決めつけません', 'd3135'],
  ['d3135', '優奈', 'じゃあ、今日は', 'd3136', { face: 'smile', char: true }],
  ['d3136', '優奈', '届かない', 'd3137', { face: 'smile', char: true }],
  ['d3137', '優奈', '私の言葉で', 'd3138', { face: 'smile', char: true }],
  ['d3138', '優奈', '隣にいるの', 'd3139', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1615');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1616', else: 'd1622' })) {
  throw new Error(`d1615 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1621');
if (!tail || tail.name !== '優奈' || tail.text !== '届かないの。' || tail.jump !== 'd276') {
  throw new Error(`d1621 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d276').slice().sort().join(',') !== 'd1621,d1627') {
  throw new Error(`d276 predecessors mismatch: ${JSON.stringify(predsOf('d276'))}`);
}
if (predsOf('d1621').join(',') !== 'd1620') {
  throw new Error(`d1621 predecessors mismatch: ${JSON.stringify(predsOf('d1621'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3120) throw new Error(`unexpected id >= d3120: ${n.id}`);
}
const checks = [
  ['d1618', '隣にいる、'],
  ['d1619', 'と言えたのに。'],
  ['d2115', '届かない言葉を受け取るための手'],
  ['d276', '……わたしは、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['隣にいれば', '届かない私も', '私の言葉なの', 'その言葉の隣で', '届かない人']) {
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
  const hits = { d3120: new Set(), d1621: new Set(), d276: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`together=${f.together || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1621.size === 0 || ![...before.hits.d1621].every(s => s !== 'together=0')) {
  throw new Error(`d1621 states before mismatch: ${[...before.hits.d1621]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d276.has(s)) throw new Error(`d276 states before mismatch: ${[...before.hits.d276]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1621').jump = 'd3120';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3139', name: '', text: '一緒に届けようと言ったことを、「隣にいる、と言えたのに」で言葉が届く資格の証明にしたことにも、「私の言葉だけ、届かないの」で届かないことをその資格の欠如にしたことにもせず、彼女が自分の言葉で「届かない私も私の言葉なの」と言える今日が隣にいることの証明にされず、届かないことが言えなかった証明にもされず、届かない私も彼女の言葉のままであるよう、言えたことを資格の証明にも届かないことを資格の欠如にもしないための手だった。優奈さんは小さく息を吐き、改めてこちらを見た。', jump: 'd276' });

const after = explore();
if (![...after.hits.d3120].every(s => s !== 'together=0') || after.hits.d3120.size === 0) {
  throw new Error(`d3120 states mismatch: ${[...after.hits.d3120]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d276.has(s)) throw new Error(`d276 merge mismatch: ${[...after.hits.d276]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d276').slice().sort().join(',') !== 'd1627,d3139') {
  throw new Error(`d276 predecessors after edit mismatch: ${JSON.stringify(predsOf('d276'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3120-d3139 (${SCENE.length + 1} nodes), d1621->d3120, merge d276; ends=${[...after.endsReached].join(',')}`);
