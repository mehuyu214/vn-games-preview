// W2 質的改善：優奈編 d1615 together 回収 else 経路（together=0、
// d1622-d1627）の「自分で決めて、届けられたのに。私の言葉だけ、
// 届かないの。」への履行欠落解消。
// 自分で決めて届けられたことを言葉が届く資格の証明にも、届かないことを
// その資格の欠如にもせず、届かない私も彼女の歩みである選び直し
// d3140-d3159 を else 経路だけに挿入し、合流 d276 へ接続。
// 診断（2026-12-23 09:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1615 together 回収 else 経路を照合した。
// 回収直前の d2095-d2115 で悠太は一緒に届けようと言うことも判断を
// 任せることも隣にいたことの証明にせず、d2115 は「届かないの」と
// 言えるよう届かない言葉を受け取る手として閉じる。then 経路は前ランで
// d3120-d3139 を挿入済み。だが else 経路では優奈が「判断に任せると
// 言ってくれた日。自分で決めて、届けられたのに。私の言葉だけ、
// 届かないの。」（d1622-d1627）と言い切ったまま d276 へ直行していた。
// 自分で決めて届けられた日は事実のはずが、その場で言い直されなければ、
// 自分で決めれば言葉は届くはずだという資格の証明や、届かないのは
// 決め方が足りないからだという欠如として閉じてしまう。
// 既存の選び直しとの切り分け：d2095-d2115 が一緒に／任せるを隣に
// いたことの証明にしない軸、then 側 d3120-d3139 が隣にいると言えた
// ことを届く資格の証明にしない軸、下流 d2056-d2085 が調べたこと・
// 聞いたことを祖母の気持ちが届いた証明にしない軸であるのに対し、
// ここでは回収台詞の中身そのもの——自分で決めて届けられたことを
// 言葉が届く資格の証明にも、届かないことをその資格の欠如にもせず、
// 届かない私も彼女の歩みであること——という歩みの帰属の軸が別である
// ことを現行テキストで確認して対象にした（「自分で決めれば」
// 「私の歩み」「その歩みの隣で」「決め直せと」「急かしません」は
// 優奈編に未使用）。
// 対応：d1627 の jump を d276 から新規場面へ付け替え、else 経路だけに
// 挿入した（d1615 の branch 自体は不変。then 経路は d1616-d1621 から
// d3120-d3139 を経て従来どおり d276 へ合流）。
// 新規場面では悠太が「自分で決めて、届けられたのに届かないんですね」と
// 受け取り直し、優奈が「自分で決めれば、届くはず？」と小さく衝突する。
// 悠太は決めれば届くと思っていたと認め、優奈の「届かない私の歩みなの」へ
// 「その歩みの隣で待ちます。決め直せと急かしません」と選び直す。優奈は
// 「じゃあ、今日は届かない私の歩みで決めているの」と受ける。地の文で
// 決めて届けられたことを資格の証明にも届かないことを資格の欠如にも
// しないための手として d276 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1627 へ到達する
// 状態が together=0 のみ・d276 へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together=0 のみ・d276 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3140', '', '「自分で決めて、届けられたのに。私の言葉だけ、届かないの」——優奈さんはそう言った。でも自分で決めて届けられたことと、言葉が届くことは、同じではないはずだった。', 'd3141'],
  ['d3141', '悠太', '自分で決めて、', 'd3142'],
  ['d3142', '悠太', '届けられたのに', 'd3143'],
  ['d3143', '悠太', '届かないんですね', 'd3144'],
  ['d3144', '優奈', '自分で決めれば、', 'd3145', { face: 'sad', char: true }],
  ['d3145', '優奈', '届くはず？', 'd3146', { face: 'sad', char: true }],
  ['d3146', '悠太', '決めれば届くと', 'd3147'],
  ['d3147', '悠太', '思ってました', 'd3148'],
  ['d3148', '優奈', '届かない私の', 'd3149', { face: 'serious', char: true }],
  ['d3149', '優奈', '歩みなの', 'd3150', { face: 'serious', char: true }],
  ['d3150', '悠太', 'その歩みの隣で', 'd3151'],
  ['d3151', '悠太', '待ちます', 'd3152'],
  ['d3152', '悠太', '決め直せと', 'd3153'],
  ['d3153', '悠太', '急かしません', 'd3154'],
  ['d3154', '優奈', 'じゃあ、今日は', 'd3155', { face: 'smile', char: true }],
  ['d3155', '優奈', '届かない', 'd3156', { face: 'smile', char: true }],
  ['d3156', '優奈', '私の歩みで', 'd3157', { face: 'smile', char: true }],
  ['d3157', '優奈', '決めているの', 'd3158', { face: 'smile', char: true }],
  ['d3158', '悠太', 'その決め方で', 'd3159'],
];

const branchNode = g.scenes.find(x => x.id === 'd1615');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1616', else: 'd1622' })) {
  throw new Error(`d1615 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1627');
if (!tail || tail.name !== '優奈' || tail.text !== '届かないの。' || tail.jump !== 'd276') {
  throw new Error(`d1627 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d276').slice().sort().join(',') !== 'd1627,d3139') {
  throw new Error(`d276 predecessors mismatch: ${JSON.stringify(predsOf('d276'))}`);
}
if (predsOf('d1627').join(',') !== 'd1626') {
  throw new Error(`d1627 predecessors mismatch: ${JSON.stringify(predsOf('d1627'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3140) throw new Error(`unexpected id >= d3140: ${n.id}`);
}
const checks = [
  ['d1624', '自分で決めて、'],
  ['d1625', '届けられたのに。'],
  ['d2115', '届かない言葉を受け取るための手'],
  ['d276', '……わたしは、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['自分で決めれば', '私の歩み', 'その歩みの隣で', '決め直せと', '急かしません']) {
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
  const hits = { d3140: new Set(), d1627: new Set(), d276: new Set() };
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
if (before.hits.d1627.size === 0 || ![...before.hits.d1627].every(s => s === 'together=0')) {
  throw new Error(`d1627 states before mismatch: ${[...before.hits.d1627]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d276.has(s)) throw new Error(`d276 states before mismatch: ${[...before.hits.d276]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1627').jump = 'd3140';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3159', name: '', text: '判断に任せると言ったことを、「自分で決めて、届けられたのに」で言葉が届く資格の証明にしたことにも、「私の言葉だけ、届かないの」で届かないことをその資格の欠如にしたことにもせず、彼女が自分の言葉で「届かない私の歩みなの」と言える今日が決めたことの証明にされず、届かないことが決め直しの請求にもされず、届かない私も彼女の歩みのままであるよう、決めて届けられたことを資格の証明にも届かないことを資格の欠如にもしないための手だった。優奈さんは小さく息を吐き、改めてこちらを見た。', jump: 'd276' });

const after = explore();
if (![...after.hits.d3140].every(s => s === 'together=0') || after.hits.d3140.size === 0) {
  throw new Error(`d3140 states mismatch: ${[...after.hits.d3140]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d276.has(s)) throw new Error(`d276 merge mismatch: ${[...after.hits.d276]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d276').slice().sort().join(',') !== 'd3139,d3159') {
  throw new Error(`d276 predecessors after edit mismatch: ${JSON.stringify(predsOf('d276'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3140-d3159 (${SCENE.length + 1} nodes), d1627->d3140, merge d276; ends=${[...after.endsReached].join(',')}`);
