// W2 質的改善：優奈編 d1678 together 回収 else 経路（together=0、
// d1684-d1688）の「あの日、判断は任せるって言ってくれた。自分で
// 決められた。今は、頼れるの。」への履行欠落解消。判断は任せると
// 言ってくれたことを自分で決められた資格の証明にも、今は頼れる
// ことをその完了宣言にもせず、頼れる日も頼れない日も彼女の言葉の
// ままである選び直し d3301-d3320 を else 経路だけに挿入し、
// 合流 d1497 へ接続。
// 診断（2026-12-23 18:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1678 together 回収 else 経路を照合した。
// 回収直前の d2408-d2450 で悠太は頼る理由を俺の願いにせず、
// 「言えるの」「頼れるの」を願いの成果や卒業にしない手として閉じる。
// then 経路は前ランで d3280-d3300 を挿入済み。だが else 経路では
// 優奈が「あの日、判断は任せるって言ってくれた。自分で決められた。
// 今は、頼れるの。」（d1684-d1688）と言い切ったまま d1497「破れた頁は
// 二人の手でつながり…言えない言葉を一人で直す夜は、もう終わって
// いた」へ直行していた。判断は任せると言ってくれたことが自分で
// 決められた資格の証明として閉じたり、「今は頼れる」が頼れない日を
// 後退として閉じる完了宣言になったりする帰属が、その場で言い直され
// ていなかった。
// 既存の選び直しとの切り分け：d2408-d2450 が頼る理由を俺の願いに
// しない軸、d3140-d3159 が自分で決めて届けられたことを言葉が届く
// 資格の証明にしない軸、d3280-d3300 が一緒に届けようと言ったことを
// 隣にいてと言える資格の証明にしない軸であるのに対し、ここでは
// 回収台詞の中身そのもの——あの日の「判断は任せる」と「自分で
// 決められた」、今の「頼れるの」の対比を、資格の証明と完了宣言に
// しないこと——という過去の言葉と今頼れることの帰属の軸が別である
// ことを現行テキストで確認して対象にした（「任せたせい」「頼れる日も」
// 「頼れない日も」「卒業にしません」「頼れるようになれば」
// 「任せた日と今は」「私の言葉でいいの」は優奈編に未使用）。
// 対応：d1688 の jump を d1497 から新規場面へ付け替え、else 経路
// だけに挿入した（d1678 の branch 自体は不変。then 経路は従来どおり
// d3300 から d1497 へ合流）。
// 新規場面では悠太が「判断は任せると言ったのは俺ですね」と受け取り
// 直し、優奈が「頼れるのは任せたせい？」と小さく衝突する。悠太は
// 頼れるようになれば決められた証拠になると思えば楽だと認め、優奈の
// 「任せた日と今は違うの。頼れる日も頼れない日も私の言葉なの」へ
// 「頼れることはあの日の卒業にしません」と選び直す。優奈は「じゃあ、
// 頼れる日も頼れない日も私の言葉でいいの」と受ける。地の文で判断は
// 任せると言ったことを資格の証明にも今頼れることを完了宣言にも
// しないための手として d1497 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1688 へ到達する
// 状態が together=0 のみ・d1497 へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together=0 のみ・d1497 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3301', '', '「あの日、判断は任せるって言ってくれた。自分で決められた。今は、頼れるの」——優奈さんはそう言った。でも判断は任せると言ったことと、自分で決められたことと、今頼れることは、同じではないはずだった。', 'd3302'],
  ['d3302', '悠太', '判断は任せると', 'd3303'],
  ['d3303', '悠太', '言ったのは', 'd3304'],
  ['d3304', '悠太', '俺ですね', 'd3305'],
  ['d3305', '優奈', '頼れるのは', 'd3306', { face: 'sad', char: true }],
  ['d3306', '優奈', '任せたせい？', 'd3307', { face: 'sad', char: true }],
  ['d3307', '悠太', '頼れるようになれば', 'd3308'],
  ['d3308', '悠太', '決められた証拠に', 'd3309'],
  ['d3309', '悠太', 'なると思えば楽です', 'd3310'],
  ['d3310', '優奈', '任せた日と今は', 'd3311', { face: 'serious', char: true }],
  ['d3311', '優奈', '違うの。頼れる日も', 'd3312', { face: 'serious', char: true }],
  ['d3312', '優奈', '頼れない日も', 'd3313', { face: 'serious', char: true }],
  ['d3313', '優奈', '私の言葉なの', 'd3314', { face: 'serious', char: true }],
  ['d3314', '悠太', '頼れることは', 'd3315'],
  ['d3315', '悠太', 'あの日の', 'd3316'],
  ['d3316', '悠太', '卒業にしません', 'd3317'],
  ['d3317', '優奈', 'じゃあ、頼れる日も', 'd3318', { face: 'smile', char: true }],
  ['d3318', '優奈', '頼れない日も', 'd3319', { face: 'smile', char: true }],
  ['d3319', '優奈', '私の言葉でいいの', 'd3320', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1678');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1679', else: 'd1684' })) {
  throw new Error(`d1678 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1688');
if (!tail || tail.name !== '優奈' || tail.text !== '今は、頼れるの。' || tail.jump !== 'd1497') {
  throw new Error(`d1688 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1497').slice().sort().join(',') !== 'd1688,d3300') {
  throw new Error(`d1497 predecessors mismatch: ${JSON.stringify(predsOf('d1497'))}`);
}
if (predsOf('d1688').join(',') !== 'd1687') {
  throw new Error(`d1688 predecessors mismatch: ${JSON.stringify(predsOf('d1688'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3301) throw new Error(`unexpected id >= d3301: ${n.id}`);
}
const checks = [
  ['d1687', '自分で決められた。'],
  ['d2450', '頼る理由を俺の願いにしないため'],
  ['d3159', '決めて届けられたことを資格の証明にも届かないことを資格の欠如にもしな'],
  ['d3300', '一緒に届けようと言ったことを'],
  ['d1497', '破れた頁は二人の手でつながり'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['任せたせい', '頼れる日も', '頼れない日も', '卒業にしません', '頼れるようになれば', '任せた日と今は', '私の言葉でいいの']) {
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
  const hits = { d3301: new Set(), d1688: new Set(), d1497: new Set() };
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
if (before.hits.d1688.size === 0 || ![...before.hits.d1688].every(s => s === 'together=0')) {
  throw new Error(`d1688 states before mismatch: ${[...before.hits.d1688]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d1497.has(s)) throw new Error(`d1497 states before mismatch: ${[...before.hits.d1497]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1688').jump = 'd3301';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3320', name: '', text: '判断は任せると言ったことを、「あの日、判断は任せるって言ってくれた」で自分で決められた資格の証明にしたことにも、「今は、頼れるの」で今頼れることを頼れない日を後退とする完了宣言にしたことにもせず、彼女が自分の言葉で「頼れる日も頼れない日も私の言葉でいいの」と言えるあの日が今の審査にされず、頼れない日が欠如の請求にもされず、頼れる日も頼れない日も彼女の言葉のままであるよう、あの日の言葉を今頼れることの保証にも、今頼れることを卒業にもしないための手だった。優奈さんは糊の蓋をそっと閉じ、改めてこちらを見た。', jump: 'd1497' });

const after = explore();
if (![...after.hits.d3301].every(s => s === 'together=0') || after.hits.d3301.size === 0) {
  throw new Error(`d3301 states mismatch: ${[...after.hits.d3301]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d1497.has(s)) throw new Error(`d1497 merge mismatch: ${[...after.hits.d1497]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1497').slice().sort().join(',') !== 'd3300,d3320') {
  throw new Error(`d1497 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1497'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3301-d3320 (${SCENE.length + 1} nodes), d1688->d3301, merge d1497; ends=${[...after.endsReached].join(',')}`);
