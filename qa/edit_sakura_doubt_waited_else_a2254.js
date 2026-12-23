// W2 質的改善：桜編 a856 doubt 回収 else 経路（doubt=0、a864-a870）の
// 「あの時、聞かずに待ってくれたね。何も言わず、隣にいてくれた。だから今、
// こうして話せてるの」への履行欠落解消。聞かずに待って隣にいたことを
// 分かっていた証明にも、今話せてることを黙る日を後退とする完了宣言にも
// せず、黙る日も話す日も彼女の間合いのままである選び直し a2254-a2272 を
// else 経路だけに挿入し、a868 へ接続。
// 診断（2026-12-24 01:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の a856 doubt 回収 else 経路を確認した。else 経路では
// さくらが「あの時、聞かずに待ってくれたね。何も言わず、隣にいてくれた。
// だから今、こうして話せてるの」（a864-a870）と言い切ったまま合流 a1737
// へ直行し、回収台詞への受け取りが現在場面に無かった。「待ってくれた。
// だから話せてる」という因果が、待った側の分かっていた証明や、今話せてる
// ことが黙る日を後退として閉じる完了宣言になる帰属が、その場で言い直され
// ていなかった。
// 既存の選び直しとの切り分け：then 経路 a2235-a2253 が嘘を聞いて向き合った
// ことを話せる資格にしない軸、合流後の a1737 以降が今話せてることを本当の
// ことを言える鍵にしない軸であるのに対し、ここでは回収台詞の中身そのもの
// ——あの日の「聞かずに待って、何も言わず隣にいた」と今の「だから話せてる」
// の因果を、分かった証明と話せる資格にしないこと——という過去の沈黙と
// 今話せてることの帰属の軸が別であることを現行テキストで確認して対象に
// した（「黙る日も」「話す日も」「私の間合い」「分かった証明」「待ったことは」
// は桜編に未使用）。
// 対応：a867 の jump を a868 から新規場面へ付け替え、else 経路だけに
// 挿入した（a856 の branch 自体は不変。then 経路は従来どおり a2235-a2253 を
// 経て a861 から a863・a1737 へ合流）。
// 新規場面では悠太が「聞かずに待ったのは俺ですけど」と受け取り直し、
// さくらが「待ってくれたから話せてるの？」と小さく衝突する。悠太は
// 分かってたと思えば楽だと認め、さくらの「あの日と今は違うよ。黙る日も
// 話す日も私の間合いだよ」へ「待ったことは分かった証明にしません」と
// 選び直す。さくらは「じゃあ、黙る日も話す日も私の間合いでいいの」と
// 受ける。地の文で待ったことを分かっていた証明にも今話せてることを
// 完了宣言にもしないための手として a868「だから今、」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a867 へ到達する
// 状態が doubt=0 のみ・a1737 へ到達する状態が doubt 0/1 であること、
// 変更後に新規場面へ到達する状態が doubt=0 のみ・a1737 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2254', '', '「あの時、聞かずに待ってくれたね。何も言わず、隣にいてくれた」——さくらはそう言った。でも聞かずに待ったことと、今話せてることは、同じではないはずだった。', 'a2255'],
  ['a2255', '悠太', '聞かずに待ったのは', 'a2256'],
  ['a2256', '悠太', '俺ですけど', 'a2257'],
  ['a2257', 'さくら', '待ってくれたから', 'a2258', { face: 'sad', char: true }],
  ['a2258', 'さくら', '話せてるの？', 'a2259', { face: 'sad', char: true }],
  ['a2259', '悠太', '分かってたと', 'a2260'],
  ['a2260', '悠太', '思えば楽です', 'a2261'],
  ['a2261', 'さくら', 'あの日と今は', 'a2262', { face: 'serious', char: true }],
  ['a2262', 'さくら', '違うよ。黙る', 'a2263', { face: 'serious', char: true }],
  ['a2263', 'さくら', '日も話す日も', 'a2264', { face: 'serious', char: true }],
  ['a2264', 'さくら', '私の間合いだよ', 'a2265', { face: 'serious', char: true }],
  ['a2265', '悠太', '待ったことは', 'a2266'],
  ['a2266', '悠太', '分かった証明に', 'a2267'],
  ['a2267', '悠太', 'しません', 'a2268'],
  ['a2268', 'さくら', 'じゃあ、黙る', 'a2269', { face: 'smile', char: true }],
  ['a2269', 'さくら', '日も話す日も', 'a2270', { face: 'smile', char: true }],
  ['a2270', 'さくら', '私の間合いで', 'a2271', { face: 'smile', char: true }],
  ['a2271', 'さくら', 'いいの', 'a2272', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a856');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a857', else: 'a864' })) {
  throw new Error(`a856 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a867');
if (!tail || tail.name !== 'さくら' || tail.text !== '隣にいてくれた' || tail.jump !== 'a868') {
  throw new Error(`a867 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a868').join(',') !== 'a867') {
  throw new Error(`a868 predecessors mismatch: ${JSON.stringify(predsOf('a868'))}`);
}
if (predsOf('a1737').slice().sort().join(',') !== 'a863,a870') {
  throw new Error(`a1737 predecessors mismatch: ${JSON.stringify(predsOf('a1737'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2254) throw new Error(`unexpected id >= a2254: ${n.id}`);
}
const checks = [
  ['a865', '待ってくれたね'],
  ['a868', 'だから今、'],
  ['a870', '話せてるの'],
  ['a1737', '話せてるから、本当のことも言える'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['黙る日も', '話す日も', '私の間合い', '分かった証明', '待ったことは']) {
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
  const hits = { a2254: new Set(), a867: new Set(), a1737: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`doubt=${f.doubt || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a867.size === 0 || ![...before.hits.a867].every(s => s === 'doubt=0')) {
  throw new Error(`a867 states before mismatch: ${[...before.hits.a867]}`);
}
for (const s of ['doubt=0', 'doubt=1']) {
  if (!before.hits.a1737.has(s)) throw new Error(`a1737 states before mismatch: ${[...before.hits.a1737]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a867').jump = 'a2254';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2272', name: '', text: '聞かずに待って隣にいたことを、「だから今、こうして話せてるの」で分かっていた証明にしたことにも、黙る日を話せてることへの後退にしたことにもせず、彼女が自分の言葉で「黙る日も話す日も私の間合いでいいの」と言えるあの日の沈黙が今の審査にされず、黙る日が欠如の請求にもされず、黙る日も話す日も彼女の間合いのままであるよう、あの日の待ち方を今話せてることの保証にも、今話せてることを待った証明にもしないための手だった。さくらは写真に手を添えたまま、改めてこちらを見た。', jump: 'a868' });

const after = explore();
if (![...after.hits.a2254].every(s => s === 'doubt=0') || after.hits.a2254.size === 0) {
  throw new Error(`a2254 states mismatch: ${[...after.hits.a2254]}`);
}
for (const s of ['doubt=0', 'doubt=1']) {
  if (!after.hits.a1737.has(s)) throw new Error(`a1737 merge mismatch: ${[...after.hits.a1737]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a868').join(',') !== 'a2272') {
  throw new Error(`a868 predecessors after edit mismatch: ${JSON.stringify(predsOf('a868'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2254-a2272 (${SCENE.length + 1} nodes), a867->a2254, merge a868; ends=${[...after.endsReached].join(',')}`);
