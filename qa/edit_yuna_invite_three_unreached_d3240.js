// W2 質的改善：優奈編 d1660 invite 回収 then 経路（invite=1、
// d1661-d1669）の「三人で、届けられた。祖母の言葉は、届いたのに。
// 私の言葉は、三人でも、届かないの。」への履行欠落解消。
// 祖母の言葉が届いたことを私の言葉が届くはずの証明にも、三人でも
// 届かないことを人数の不足や言葉の資格の欠如にもせず、届かない
// まま言葉でいる選び直し d3240-d3259 を then 経路だけに挿入し、
// 合流 d275b へ接続。
// 診断（2026-12-23 15:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1660 invite 回収 then 経路を照合した。
// 回収直前の d2119-d2145 で悠太は榊さんも誘うことも明日届けようと
// 決めることも言葉が届く保証にせず、人数や日付に縛られない言葉を
// 受け取る手として閉じる。GOOD 側 d2956-d2976 は三人の日と今夜の
// 二人の切り分け。だが then 経路では優奈が「三人で、届けられた。
// 祖母の言葉は、届いたのに。私の言葉は、三人でも、届かないの。」
// （d1661-d1669）と言い切ったまま d275b「俺は、隣にいただけですよ」
// へ直行していた。三人で届けられたのは祖母の言葉のはずが、その場で
// 言い直されなければ、祖母の言葉の到着を私の言葉が届くはずの証明
// として閉じたり、「三人でも届かない」を人数が足りない・言葉に
// 資格がないこととして閉じてしまう。
// 既存の選び直しとの切り分け：d2119-d2145 が誘う／決めるを届く保証に
// しない軸、d2956-d2976 が GOOD 側で三人の日を今夜の二人の前置きに
// しない軸、d3220-d3239 が届いていないことを声の欠如にしない軸で
// あるのに対し、ここでは回収台詞の中身そのもの——祖母の言葉の到着
// と私の言葉の未達の対比を、届くはずの証明と資格の欠如にしない
// こと——という到着と未達の帰属の軸が別であることを現行テキストで
// 確認して対象にした（「三人いれば」「届くはずと」「思えば楽」
// 「足りないの」「人数では」「数えません」「届かないまま」
// 「言葉でいいの」は優奈編に未使用）。
// 対応：d1669 の jump を d275b から新規場面へ付け替え、then 経路
// だけに挿入した（d1660 の branch 自体は不変。else 経路は従来どおり
// d1677 から d275b へ合流）。
// 新規場面では悠太が「三人で、届けられたんですね」と受け取り直し、
// 優奈が「私の言葉は、三人でも足りないの？」と小さく衝突する。
// 悠太は三人いれば届くはずと思えば楽だと認め、優奈の「祖母の言葉と
// 私の言葉は違うの」へ「あなたの言葉は人数では数えません」と
// 選び直す。優奈は「じゃあ、三人でも届かないまま言葉でいいの」と
// 受ける。地の文で祖母の言葉の到着を届くはずの証明にも三人でも
// 届かないことを欠如にもしないための手として d275b へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1669 へ到達する
// 状態が invite=1 のみ・d275b へ到達する状態が invite 0/1 である
// こと、変更後に新規場面へ到達する状態が invite=1 のみ・d275b へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3240', '', '「あの日、榊さんも誘ってくれた。三人で、届けられた。祖母の言葉は、届いたのに。私の言葉は、三人でも、届かないの」——優奈さんはそう言った。でも三人で届けられたのは祖母の言葉で、届いたことと、私の言葉が届くはずだったことは、同じではないはずだった。', 'd3241'],
  ['d3241', '悠太', '三人で、', 'd3242'],
  ['d3242', '悠太', '届けられた', 'd3243'],
  ['d3243', '悠太', 'んですね', 'd3244'],
  ['d3244', '優奈', '私の言葉は、', 'd3245', { face: 'sad', char: true }],
  ['d3245', '優奈', '三人でも', 'd3246', { face: 'sad', char: true }],
  ['d3246', '優奈', '足りないの？', 'd3247', { face: 'sad', char: true }],
  ['d3247', '悠太', '三人いれば', 'd3248'],
  ['d3248', '悠太', '届くはずと', 'd3249'],
  ['d3249', '悠太', '思えば楽です', 'd3250'],
  ['d3250', '優奈', '祖母の言葉と', 'd3251', { face: 'serious', char: true }],
  ['d3251', '優奈', '私の言葉は', 'd3252', { face: 'serious', char: true }],
  ['d3252', '優奈', '違うの', 'd3253', { face: 'serious', char: true }],
  ['d3253', '悠太', 'あなたの言葉は', 'd3254'],
  ['d3254', '悠太', '人数では', 'd3255'],
  ['d3255', '悠太', '数えません', 'd3256'],
  ['d3256', '優奈', 'じゃあ、三人でも', 'd3257', { face: 'smile', char: true }],
  ['d3257', '優奈', '届かないまま', 'd3258', { face: 'smile', char: true }],
  ['d3258', '優奈', '言葉でいいの', 'd3259', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1660');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1661', else: 'd1670' })) {
  throw new Error(`d1660 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1669');
if (!tail || tail.name !== '優奈' || tail.text !== '届かないの。' || tail.jump !== 'd275b') {
  throw new Error(`d1669 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d275b').slice().sort().join(',') !== 'd1669,d1677') {
  throw new Error(`d275b predecessors mismatch: ${JSON.stringify(predsOf('d275b'))}`);
}
if (predsOf('d1669').join(',') !== 'd1668') {
  throw new Error(`d1669 predecessors mismatch: ${JSON.stringify(predsOf('d1669'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3240) throw new Error(`unexpected id >= d3240: ${n.id}`);
}
const checks = [
  ['d1668', '三人でも、'],
  ['d2145', '人数にも日付にも縛られない言葉を受け取るための手'],
  ['d2976', '三人の日を今夜で閉じず'],
  ['d275b', '俺は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['三人いれば', '届くはずと', '思えば楽', '足りないの', '人数では', '数えません', '届かないまま', '言葉でいいの']) {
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
  const hits = { d3240: new Set(), d1669: new Set(), d275b: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`invite=${f.invite || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1669.size === 0 || ![...before.hits.d1669].every(s => s === 'invite=1')) {
  throw new Error(`d1669 states before mismatch: ${[...before.hits.d1669]}`);
}
for (const s of ['invite=0', 'invite=1']) {
  if (!before.hits.d275b.has(s)) throw new Error(`d275b states before mismatch: ${[...before.hits.d275b]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1669').jump = 'd3240';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3259', name: '', text: '榊さんも誘ったことを、「三人で、届けられた。祖母の言葉は、届いたのに」で祖母の言葉の到着を私の言葉が届くはずの証明にしたことにも、「私の言葉は、三人でも、届かないの」で届かないことを人数の不足や言葉の資格の欠如にしたことにもせず、彼女が自分の言葉で「三人でも届かないまま言葉でいいの」と言える三人の日が届くはずの審査にされず、届かないことが欠如の請求にもされず、届かないまま彼女の言葉であるよう、祖母の言葉の到着を私の言葉の保証にも、三人でも届かないことを欠如にもしないための手だった。優奈さんは棚の本からそっと手を離し、改めてこちらを見た。', jump: 'd275b' });

const after = explore();
if (![...after.hits.d3240].every(s => s === 'invite=1') || after.hits.d3240.size === 0) {
  throw new Error(`d3240 states mismatch: ${[...after.hits.d3240]}`);
}
for (const s of ['invite=0', 'invite=1']) {
  if (!after.hits.d275b.has(s)) throw new Error(`d275b merge mismatch: ${[...after.hits.d275b]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d275b').slice().sort().join(',') !== 'd1677,d3259') {
  throw new Error(`d275b predecessors after edit mismatch: ${JSON.stringify(predsOf('d275b'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3240-d3259 (${SCENE.length + 1} nodes), d1669->d3240, merge d275b; ends=${[...after.endsReached].join(',')}`);
