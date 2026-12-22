// W2 質的改善：桜編 film=0 回収（a1024 branch else、a1032-a1038）の
// 「灯里にも、いつか話せる日が来るの」への履行欠落解消。話せる日を
// 来るものと断定して灯里の聞く日まで親の側で決めることにも、
// 約束の期限にして楽になることにもせず、来る日を決めないまま
// 鍵だけ二人で持つ選び直し a2211-a2234 を film=0 経路だけに挿入し、
// 合流 a275 へ接続。
// 診断（2026-12-22 18:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／ANDROID_HOME なし。java のみ
// 存在）と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため
// W2 を選んだ。前ランの次回候補のうち桜編 film=0 回収
// （a1032-a1038「話せる日が来るの」）を照合した。回収直前の
// a1421-a1450 で悠太は「返すなら、幸せの証明にせず返します」と約束し、
// a1450 は「フィルムを藤堂家へ返すことも、館の金庫で守ることも、
// 真実と幸せが守られた証明にせず……彼女が自分の言葉で『守られてるの』
// 『話せる日が来るの』と言えるよう、灯里へ真実を渡すための手だった」と
// 閉じる。film=1 側は前ランで対応済みだが、film=0 経路ではさくらが
// 「館の金庫にあるの。二人で守ってる。鍵は二人で持ってる。灯里にも、
// いつか話せる日が来るの」（a1032-a1038）と、話せる日が来ることを
// 断定したまま a275 へ直行していた。a232 film=0 経路の締め a2027 が
// 「『話せる日が来るの』と後で読まれる手にもされず」と明記していたにも
// かかわらず、回収台詞そのものが「話せる日が来る」と後で読んでいた。
// 既存の選び直しとの切り分け：a2027 が二人で抱えることにも藤堂さんを
// 置き去りにすることにもしない軸、a1421-a1450 がフィルムの場所と比喩で
// 幸せを決めない軸、a2129-a2148 がさくら自身の話す日はさくらが決める
// 軸であるのに対し、ここでは回収台詞の中身そのもの——話せる日を来る
// ものと断定して灯里の聞く日まで親の側で決めることでも、約束の期限に
// して楽になることでもなく、来る日を決めないまま鍵だけ二人で持ち、
// 開けるかどうかは灯里の言葉に委ねると選び直すこと——という聞く日の
// 帰属の軸が別であることを現行テキストで確認して対象にした（新規
// フレーズは桜編に未使用、「話せる日が来るの」は回収台詞への意図的な
// 回収として再使用する）。
// 対応：a1038 の jump を a275 から新規場面へ付け替え、film=0 経路だけに
// 挿入した（a1024 の branch 自体は不変。film=1 経路は a2210 から従来
// どおり a275 へ合流）。新規場面では悠太が「来る、と言い切りました」と
// 受け取り直し、さくらが「来てほしいの、それだけじゃ駄目なの？」と
// 小さく衝突する。悠太は聞く日を決めたくて約束にすれば楽になると認め、
// さくらの「灯里が聞く日、私たちが決めるの？」へ「鍵は二人で持ったまま
// 話せる日は来ると決めず灯里の言葉で開けます」と選び直す。さくらは
// 「じゃあ、来る日を決めないまま鍵だけ、二人で持つの」と受ける。
// 地の文で話せる日を断定にも約束の期限にもしないための手として a275 へ
// 接続した。合流後の「この先の人生も、現像が楽しみだ」と ED の
// 「わたしたち家族だね」は、話せる日が来る保証ではなく、来る日を
// 決めないまま鍵を持ち続ける家族の言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a1038 へ到達する
// 状態が film=0 のみ・a275 へ到達する状態が film 0/1 であること、
// 変更後に新規場面へ到達する状態が film=0 のみ・a275 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2211', '', '「灯里にも、いつか話せる日が来るの」——さくらはそう言った。でも話せる日が来るかどうかは、まだ誰にも分からない。金庫の鍵を二人で持つことが、灯里の聞く日まで決めたことになっていた。', 'a2212'],
  ['a2212', '悠太', '来る、と', 'a2213'],
  ['a2213', '悠太', '言い切りました', 'a2214'],
  ['a2214', 'さくら', '来てほしいの、', 'a2215', { face: 'sad', char: true }],
  ['a2215', 'さくら', 'それだけじゃ', 'a2216', { face: 'sad', char: true }],
  ['a2216', 'さくら', '駄目なの？', 'a2217', { face: 'sad', char: true }],
  ['a2217', '悠太', '聞く日を', 'a2218'],
  ['a2218', '悠太', '決めたくて', 'a2219'],
  ['a2219', '悠太', '約束にすれば', 'a2220'],
  ['a2220', '悠太', '楽だから', 'a2221'],
  ['a2221', 'さくら', '灯里が聞く日、', 'a2222', { face: 'serious', char: true }],
  ['a2222', 'さくら', '私たちが', 'a2223', { face: 'serious', char: true }],
  ['a2223', 'さくら', '決めるの？', 'a2224', { face: 'serious', char: true }],
  ['a2224', '悠太', '鍵は二人で', 'a2225'],
  ['a2225', '悠太', '持ったまま', 'a2226'],
  ['a2226', '悠太', '話せる日は', 'a2227'],
  ['a2227', '悠太', '来ると決めず', 'a2228'],
  ['a2228', '悠太', '灯里の言葉で', 'a2229'],
  ['a2229', '悠太', '開けます', 'a2230'],
  ['a2230', 'さくら', 'じゃあ、来る日を', 'a2231', { face: 'smile', char: true }],
  ['a2231', 'さくら', '決めないまま', 'a2232', { face: 'smile', char: true }],
  ['a2232', 'さくら', '鍵だけ、', 'a2233', { face: 'smile', char: true }],
  ['a2233', 'さくら', '二人で持つの', 'a2234', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a1024');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'film', min: 1, then: 'a1025', else: 'a1032' })) {
  throw new Error(`a1024 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a1038');
if (!tail || tail.name !== 'さくら' || tail.text !== '話せる日が来るの。' || tail.jump !== 'a275') {
  throw new Error(`a1038 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a275').slice().sort().join(',') !== 'a1038,a2210') {
  throw new Error(`a275 predecessors mismatch: ${JSON.stringify(predsOf('a275'))}`);
}
if (predsOf('a1038').join(',') !== 'a1037') {
  throw new Error(`a1038 predecessors mismatch: ${JSON.stringify(predsOf('a1038'))}`);
}
if (!g.scenes.find(x => x.id === 'a2210')) throw new Error('a2210 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2211) throw new Error(`unexpected id >= a2211: ${n.id}`);
}
const checks = [
  ['a1037', '灯里にも、いつか'],
  ['a1442', '幸せの証明にせず'],
  ['a1450', '話せる日が来るの'],
  ['a2027', '「話せる日が来るの」と後で読まれる手にもされず'],
  ['a2138', '話せる日は、'],
  ['a390', '現像が楽しみだ'],
  ['a527', 'わたしたち家族だね'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言い切りました', '来てほしいの', '聞く日を', '約束にすれば', '来ると決めず', '灯里の言葉で', '決めないまま', '握り直した']) {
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
  const hits = { a2211: new Set(), a1038: new Set(), a275: new Set() };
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
if (before.hits.a1038.size === 0 || ![...before.hits.a1038].every(s => s === 'film=0')) {
  throw new Error(`a1038 states before mismatch: ${[...before.hits.a1038]}`);
}
if (!before.hits.a275.has('film=0') || !before.hits.a275.has('film=1')) {
  throw new Error(`a275 states before mismatch: ${[...before.hits.a275]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a1038').jump = 'a2211';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2234', name: '', text: 'フィルムを館の金庫で守ることを、「話せる日が来るの」で灯里の聞く日まで親の側で決めたことにも、約束の期限にして俺の「決めたくて」で楽になることにもせず、彼女が自分の言葉で「来る日を決めないまま」と言える真実が俺の断定で閉じられず、「話せる日が来るの」と後で読まれる手にもされず、開けるかどうかが灯里の言葉に委ねられたままであるよう、守ることを断定にも約束の期限にもしないための手だった。さくらは金庫の鍵を、そっと握り直した。', jump: 'a275' });

const after = explore();
if (![...after.hits.a2211].every(s => s === 'film=0') || after.hits.a2211.size === 0) {
  throw new Error(`a2211 states mismatch: ${[...after.hits.a2211]}`);
}
if (!after.hits.a275.has('film=0') || !after.hits.a275.has('film=1')) {
  throw new Error(`a275 merge mismatch: ${[...after.hits.a275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a275').slice().sort().join(',') !== 'a2210,a2234') {
  throw new Error(`a275 predecessors after edit mismatch: ${JSON.stringify(predsOf('a275'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2211-a2234 (${SCENE.length + 1} nodes), a1038->a2211, merge a275; ends=${[...after.endsReached].join(',')}`);
