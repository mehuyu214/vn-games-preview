// W2 質的改善：優奈編 d1678 together 回収 then 経路（together=1、
// d1679-d1683）の「あの日、一緒に届けようって言ってくれた。今は、
// 隣にいてって言えるの。」への履行欠落解消。一緒に届けようと言って
// くれたことを隣にいてと言える資格の証明にも、今言えることをその
// 完了宣言にもせず、言える日も言えない日も彼女の言葉のままである
// 選び直し d3280-d3300 を then 経路だけに挿入し、合流 d1497 へ接続。
// 診断（2026-12-23 17:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1678 together 回収 then 経路を照合した。
// 回収直前の d2408-d2450 で悠太は頼る理由を俺の願いにせず、
// 「言えるの」「頼れるの」を願いの成果や卒業にしない手として閉じる。
// だが then 経路では優奈が「あの日、一緒に届けようって言ってくれた。
// 今は、隣にいてって言えるの。」（d1679-d1683）と言い切ったまま
// d1497「破れた頁は二人の手でつながり…言えない言葉を一人で直す夜は、
// もう終わっていた」へ直行していた。あの日の言葉が今言えることの
// 資格の証明として閉じたり、「今は言える」が言えない日を後退として
// 閉じる完了宣言になったりする帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：d2408-d2450 が頼る理由を俺の願いに
// しない軸、d3120-d3139 が together 回収（別場面）で隣にいると言えた
// ことを言葉が届く資格の証明にしない軸、d2825-d2844 が任せるを隣で
// 待つことにする軸であるのに対し、ここでは回収台詞の中身そのもの
// ——あの日の「一緒に届けよう」と今の「隣にいてって言える」の対比を、
// 資格の証明と完了宣言にしないこと——という過去の言葉と今言える
// ことの帰属の軸が別であることを現行テキストで確認して対象にした
// （「あの日のせい」「言える日も」「言えない日も」「私のままでいいの」
// 「証明にしません」「言えるようになれば」「あの日と今は」は優奈編に
// 未使用）。
// 対応：d1683 の jump を d1497 から新規場面へ付け替え、then 経路
// だけに挿入した（d1678 の branch 自体は不変。else 経路は従来どおり
// d1688 から d1497 へ合流）。
// 新規場面では悠太が「一緒に届けようと言ったのは俺ですね」と受け取り
// 直し、優奈が「隣にいてって言えるのはあの日のせい？」と小さく衝突
// する。悠太は言えるようになれば隣にいる理由になると思えば楽だと
// 認め、優奈の「あの日と今は違うの。言える日も言えない日も私の言葉
// なの」へ「隣にいてはあの日の証明にしません」と選び直す。優奈は
// 「じゃあ、言える日も言えない日も私のままでいいの」と受ける。地の文
// で一緒に届けようと言ったことを資格の証明にも今言えることを完了
// 宣言にもしないための手として d1497 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1683 へ到達する
// 状態が together=1 のみ・d1497 へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together=1 のみ・d1497 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3280', '', '「あの日、一緒に届けようって言ってくれた。今は、隣にいてって言えるの」——優奈さんはそう言った。でも一緒に届けようと言ったことと、今隣にいてと言えることは、同じではないはずだった。', 'd3281'],
  ['d3281', '悠太', '一緒に届けようと', 'd3282'],
  ['d3282', '悠太', '言ったのは', 'd3283'],
  ['d3283', '悠太', '俺ですね', 'd3284'],
  ['d3284', '優奈', '隣にいてって', 'd3285', { face: 'sad', char: true }],
  ['d3285', '優奈', '言えるのは', 'd3286', { face: 'sad', char: true }],
  ['d3286', '優奈', 'あの日のせい？', 'd3287', { face: 'sad', char: true }],
  ['d3287', '悠太', '言えるようになれば', 'd3288'],
  ['d3288', '悠太', '隣にいる理由に', 'd3289'],
  ['d3289', '悠太', 'なると思えば楽です', 'd3290'],
  ['d3290', '優奈', 'あの日と今は', 'd3291', { face: 'serious', char: true }],
  ['d3291', '優奈', '違うの。言える日も', 'd3292', { face: 'serious', char: true }],
  ['d3292', '優奈', '言えない日も', 'd3293', { face: 'serious', char: true }],
  ['d3293', '優奈', '私の言葉なの', 'd3294', { face: 'serious', char: true }],
  ['d3294', '悠太', '隣にいては', 'd3295'],
  ['d3295', '悠太', 'あの日の', 'd3296'],
  ['d3296', '悠太', '証明にしません', 'd3297'],
  ['d3297', '優奈', 'じゃあ、言える日も', 'd3298', { face: 'smile', char: true }],
  ['d3298', '優奈', '言えない日も', 'd3299', { face: 'smile', char: true }],
  ['d3299', '優奈', '私のままでいいの', 'd3300', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1678');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1679', else: 'd1684' })) {
  throw new Error(`d1678 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1683');
if (!tail || tail.name !== '優奈' || tail.text !== '言えるの。' || tail.jump !== 'd1497') {
  throw new Error(`d1683 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1497').slice().sort().join(',') !== 'd1683,d1688') {
  throw new Error(`d1497 predecessors mismatch: ${JSON.stringify(predsOf('d1497'))}`);
}
if (predsOf('d1683').join(',') !== 'd1682') {
  throw new Error(`d1683 predecessors mismatch: ${JSON.stringify(predsOf('d1683'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3280) throw new Error(`unexpected id >= d3280: ${n.id}`);
}
const checks = [
  ['d1682', '隣にいてって'],
  ['d2450', '頼る理由を俺の願いにしないため'],
  ['d3139', '言えたことを資格の証明にも届かないことを資格の欠如にもしな'],
  ['d1497', '破れた頁は二人の手でつながり'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['あの日のせい', '言える日も', '言えない日も', '私のままでいいの', '証明にしません', '言えるようになれば', 'あの日と今は']) {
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
  const hits = { d3280: new Set(), d1683: new Set(), d1497: new Set() };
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
if (before.hits.d1683.size === 0 || ![...before.hits.d1683].every(s => s === 'together=1')) {
  throw new Error(`d1683 states before mismatch: ${[...before.hits.d1683]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d1497.has(s)) throw new Error(`d1497 states before mismatch: ${[...before.hits.d1497]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1683').jump = 'd3280';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3300', name: '', text: '一緒に届けようと言ったことを、「あの日、一緒に届けようって言ってくれた」で隣にいてと言える資格の証明にしたことにも、「今は、隣にいてって言えるの」で今言えることを言えない日を後退とする完了宣言にしたことにもせず、彼女が自分の言葉で「言える日も言えない日も私のままでいいの」と言えるあの日が今の審査にされず、言えない日が欠如の請求にもされず、言える日も言えない日も彼女の言葉のままであるよう、あの日の言葉を今言えることの保証にも、今言えることを完了にもしないための手だった。優奈さんは糊の蓋をそっと閉じ、改めてこちらを見た。', jump: 'd1497' });

const after = explore();
if (![...after.hits.d3280].every(s => s === 'together=1') || after.hits.d3280.size === 0) {
  throw new Error(`d3280 states mismatch: ${[...after.hits.d3280]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d1497.has(s)) throw new Error(`d1497 merge mismatch: ${[...after.hits.d1497]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1497').slice().sort().join(',') !== 'd1688,d3300') {
  throw new Error(`d1497 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1497'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3280-d3300 (${SCENE.length + 1} nodes), d1683->d3280, merge d1497; ends=${[...after.endsReached].join(',')}`);
