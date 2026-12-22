// W2 質的改善：桜編 film=1 回収（a1024 branch then、a1025-a1031）の
// 「あちらの家で、大事にされてる。真実も、幸せも、守られてるの」への
// 履行欠落解消。見ていない家の様子を守られた証明にすることにも、
// 報告を聞いて安心することにもせず、見えない間も託したままにする
// 選び直し a2190-a2210 を film=1 経路だけに挿入し、合流 a275 へ接続。
// 診断（2026-12-22 17:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（優奈 d158・美咲 b155・セレナ e146 の短い側経路）は
// いずれも両経路に選び直し済みであることを現行テキストで確認したため、
// 全 branch 回収の到達長を再計測した。最短は桜編 a1024 film 回収
// （両側21ノードで ED a527 へ）だった。回収直前の a1421-a1450 で悠太は
// 「返すなら、幸せの証明にせず返します」と約束し、a1450 は「真実と幸せが
// 守られた証明にせず……彼女が自分の言葉で『守られてるの』と言えるよう、
// 灯里へ真実を渡すための手だった」と閉じる。ところが film=1 経路では
// さくらが「あちらの家で、大事にされてる。真実も、幸せも、守られてるの」
// （a1028-a1031）と、見ていない家の様子を断定したまま a275 へ直行して
// いた。a232 film=1 経路の締め a1999 が「『大事にされる』と後で読まれる
// 手にもされず」と明記していたにもかかわらず、回収台詞そのものが
// 「大事にされてる」と後で読んでいた。既存の選び直しとの切り分け：
// a1999 が返すことを軽くすることにも終わらせることにもしない軸、
// a1421-a1450 がフィルムの場所と比喩で幸せを決めない軸であるのに対し、
// ここでは回収台詞の中身そのもの——見ていない家の様子を守られた証明に
// することでも、藤堂家へ報告を聞いて安心することでもなく、見えない間も
// 宝を宝のまま託したままにすると選び直すこと——という託すことの帰属の
// 軸が別であることを現行テキストで確認して対象にした（新規フレーズは
// 桜編に未使用、「大事にされてる」「守られてるの」は回収台詞への意図的な
// 回収として再使用する）。
// 対応：a1031 の jump を a275 から新規場面へ付け替え、film=1 経路だけに
// 挿入した（a1024 の branch 自体は不変。film=0 経路は a1038 から従来
// どおり a275 へ合流）。新規場面では悠太が「見てないのに、守られてる、と
// 言いました」と受け取り直し、さくらが「託したのに、信じないの？」と
// 小さく衝突する。悠太は確かめたくて報告を聞けば楽になると認め、
// さくらの「大事にされてるか聞いて、安心したいの？」へ「宝は、宝のまま
// 見えない間も託したままです。証明にしません」と選び直す。さくらは
// 「じゃあ、見えないまま、託すの。それが、信じることなの」と受ける。
// 地の文で託すことを証明にも安心の報告にもしないための手として a275 へ
// 接続した。合流後の「この先の人生も、現像が楽しみだ」と ED の
// 「わたしたち家族だね」は、見えない家で守られた証明ではなく、
// 見えないまま託し続ける家族の言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a1031 へ到達する
// 状態が film=1 のみ・a275 へ到達する状態が film 0/1 であること、
// 変更後に新規場面へ到達する状態が film=1 のみ・a275 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2190', '', '「あちらの家で、大事にされてる。真実も、幸せも、守られてるの」——さくらはそう言った。でも俺たちは、あちらの家の中を見ていない。託したはずの宝を、見えない場所の言葉で、守られたことにしていた。', 'a2191'],
  ['a2191', '悠太', '見てないのに、', 'a2192'],
  ['a2192', '悠太', '守られてる、と', 'a2193'],
  ['a2193', '悠太', '言いました', 'a2194'],
  ['a2194', 'さくら', '託したのに、', 'a2195', { face: 'sad', char: true }],
  ['a2195', 'さくら', '信じないの？', 'a2196', { face: 'sad', char: true }],
  ['a2196', '悠太', '確かめたくて', 'a2197'],
  ['a2197', '悠太', '報告を聞けば', 'a2198'],
  ['a2198', '悠太', '楽になるから', 'a2199'],
  ['a2199', 'さくら', '大事にされてるか', 'a2200', { face: 'serious', char: true }],
  ['a2200', 'さくら', '聞いて、安心', 'a2201', { face: 'serious', char: true }],
  ['a2201', 'さくら', 'したいの？', 'a2202', { face: 'serious', char: true }],
  ['a2202', '悠太', '宝は、宝のまま', 'a2203'],
  ['a2203', '悠太', '見えない間も', 'a2204'],
  ['a2204', '悠太', '託したままです', 'a2205'],
  ['a2205', '悠太', '証明にしません', 'a2206'],
  ['a2206', 'さくら', 'じゃあ、見えない', 'a2207', { face: 'smile', char: true }],
  ['a2207', 'さくら', 'まま、託すの', 'a2208', { face: 'smile', char: true }],
  ['a2208', 'さくら', 'それが、信じる', 'a2209', { face: 'smile', char: true }],
  ['a2209', 'さくら', 'ことなの', 'a2210', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a1024');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'film', min: 1, then: 'a1025', else: 'a1032' })) {
  throw new Error(`a1024 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1031');
if (!tail || tail.name !== 'さくら' || tail.text !== '守られてるの。' || tail.jump !== 'a275') {
  throw new Error(`a1031 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a275').slice().sort().join(',') !== 'a1031,a1038') {
  throw new Error(`a275 predecessors mismatch: ${JSON.stringify(predsOf('a275'))}`);
}
if (predsOf('a1031').join(',') !== 'a1030') {
  throw new Error(`a1031 predecessors mismatch: ${JSON.stringify(predsOf('a1031'))}`);
}
if (!g.scenes.find(x => x.id === 'a2189')) throw new Error('a2189 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2190) throw new Error(`unexpected id >= a2190: ${n.id}`);
}
const checks = [
  ['a1029', '大事にされてる。'],
  ['a1442', '幸せの証明にせず'],
  ['a1450', '守られた証明にせず'],
  ['a1999', '「大事にされる」と後で読まれる手にもされず'],
  ['a1038', '話せる日が来るの。'],
  ['a390', '現像が楽しみだ'],
  ['a527', 'わたしたち家族だね'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['見てないのに', '信じないの？', '報告を聞けば', '託したままです', '証明にしません', '信じることなの', '手を重ねた']) {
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
  const hits = { a2190: new Set(), a1031: new Set(), a275: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`film=${f.film || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a1031.size === 0 || ![...before.hits.a1031].every(s => s === 'film=1')) {
  throw new Error(`a1031 states before mismatch: ${[...before.hits.a1031]}`);
}
if (!before.hits.a275.has('film=0') || !before.hits.a275.has('film=1')) {
  throw new Error(`a275 states before mismatch: ${[...before.hits.a275]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a1031').jump = 'a2190';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2210', name: '', text: 'フィルムを藤堂家へ返すことを、見ていない家の「大事にされてる」で真実と幸せが守られた証明にすることにも、報告を聞いて安心することにもせず、彼女が自分の言葉で「見えないまま、託すの」と言える宝が俺の「確かめたくて」で確かめる対象にされず、「大事にされてる」と後で読まれる手にもされず、見えない間も宝が宝のまま託されたままであるよう、託すことを証明にも安心の報告にもしないための手だった。さくらはお腹の上の手に、俺の手を重ねた。', jump: 'a275' });

const after = explore();
if (![...after.hits.a2190].every(s => s === 'film=1') || after.hits.a2190.size === 0) {
  throw new Error(`a2190 states mismatch: ${[...after.hits.a2190]}`);
}
if (!after.hits.a275.has('film=0') || !after.hits.a275.has('film=1')) {
  throw new Error(`a275 merge mismatch: ${[...after.hits.a275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a275').slice().sort().join(',') !== 'a1038,a2210') {
  throw new Error(`a275 predecessors after edit mismatch: ${JSON.stringify(predsOf('a275'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2190-a2210 (${SCENE.length + 1} nodes), a1031->a2190, merge a275; ends=${[...after.endsReached].join(',')}`);
