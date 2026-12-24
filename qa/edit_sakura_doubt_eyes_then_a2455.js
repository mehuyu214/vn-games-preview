// W2 質的改善：桜編 a959 doubt 回収 then 経路（doubt>=1、a960-a965）の
// 「嘘を聞かれた日、怖かった。でも逃げなかったね。その目が、今も
// まっすぐなの。だから言えるの。」への履行欠落解消。
// 目がまっすぐであることを彼女が言える資格の証明にも、目が揺れる日を
// 言えない日の証明にもせず、目が揺れる日も私の言葉である
// 選び直し a2455-a2473 を then 経路だけに挿入し、a246 へ接続。
// 診断（2026-12-24 17:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（桜 a959 doubt／a973 todo、セレナ e966 confess／
// e1006 love／e1074 serious）を再照合した。
// a959 then 経路の「その目が、今もまっすぐなの。だから言えるの」
// 自体への受け取りは現在場面に無く、合流後 a246 の告白場面へ
// 直行していた。直前の a1813 の地の文は言えることを目や優しさの
// 成果にしない枠組みを示すが、目の状態が言える資格の判定になる
// 帰属は、会話の中でその場で言い直されていなかった。
// 既存の選び直しとの切り分け：a2235 以降が嘘を聞いて向き合ったことを
// 今話せてることの証明にしない軸、a2436 以降が渡した日も私の
// ありがとうである軸であるのに対し、ここでは目の状態の所有——
// まっすぐな日も目が揺れる日も彼女の言葉のままで言えること——
// という軸が別であることを現行テキストで確認して対象にした
// （「目が揺れる日」「まっすぐな日」「まっすぐなまま」「目が揺れたら」
// 「逃げなかったのは」は桜編に未使用）。
// 対応：a965 の jump を a246 から新規場面へ付け替え、then 経路だけに
// 挿入した（a959 の branch 自体は不変。else 経路は従来どおり
// a972 から a246 へ合流）。
// 新規場面では悠太が「その目をまっすぐなまま守りたいです」と
// 受け取り直し、さくらが「目が揺れたら言えなくなるの？」と小さく
// 衝突する。悠太は揺れたら言えなくなると思っていた気持ちを認め、
// さくらの「まっすぐな日も目が揺れる日も私の言葉」へ
// 「逃げなかったのはまっすぐでいるためじゃありません」と選び直す。
// さくらは「じゃあ揺れる日も私の言葉でいいの」と受ける。地の文で
// 目がまっすぐであることを言える資格の証明にも今言えることを
// 逃げなかったことの成果の証明にもせず言葉が彼女のままであるよう
// a246「悠太。わたし、」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a965 へ到達する
// 状態が doubt>=1 のみ・a246 へ到達する状態が doubt 両型であること、
// 変更後に新規場面へ到達する状態が doubt>=1 のみ・a246 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2455', '', '「嘘を聞かれた日、怖かった。でも逃げなかったね。その目が、今もまっすぐなの。だから言えるの」——さくらはそう言った。でも目がまっすぐであることと、彼女が言えることが目の状態の判定になることは、同じではなかった。', 'a2456'],
  ['a2456', '悠太', 'その目を', 'a2457'],
  ['a2457', '悠太', 'まっすぐなまま', 'a2458'],
  ['a2458', '悠太', '守りたいです', 'a2459'],
  ['a2459', 'さくら', '目が揺れたら', 'a2460', { face: 'serious', char: true }],
  ['a2460', 'さくら', '言えなくなるの？', 'a2461', { face: 'serious', char: true }],
  ['a2461', '悠太', '揺れたら', 'a2462'],
  ['a2462', '悠太', '言えなくなると', 'a2463'],
  ['a2463', '悠太', '思ってました', 'a2464'],
  ['a2464', 'さくら', 'まっすぐな日も', 'a2465', { face: 'serious', char: true }],
  ['a2465', 'さくら', '目が揺れる日も', 'a2466', { face: 'serious', char: true }],
  ['a2466', 'さくら', '私の言葉', 'a2467', { face: 'serious', char: true }],
  ['a2467', '悠太', '逃げなかったのは', 'a2468'],
  ['a2468', '悠太', 'まっすぐでいる', 'a2469'],
  ['a2469', '悠太', 'ためじゃありません', 'a2470'],
  ['a2470', 'さくら', 'じゃあ揺れる日も', 'a2471', { face: 'smile', char: true }],
  ['a2471', 'さくら', '私の言葉で', 'a2472', { face: 'smile', char: true }],
  ['a2472', 'さくら', 'いいの', 'a2473', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a959');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a960', else: 'a966' })) {
  throw new Error(`a959 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a965');
if (!tail || tail.name !== 'さくら' || tail.text !== 'だから言えるの。' || tail.jump !== 'a246') {
  throw new Error(`a965 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a246').slice().sort().join(',') !== 'a965,a972') {
  throw new Error(`a246 predecessors mismatch: ${JSON.stringify(predsOf('a246'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2455) throw new Error(`unexpected id >= a2455: ${n.id}`);
}
const checks = [
  ['a962', '逃げなかったね'],
  ['a964', 'まっすぐなの'],
  ['a972', '言えるの'],
  ['a246', '悠太。わたし、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['目が揺れる日', 'まっすぐな日', 'まっすぐなまま', '目が揺れたら', '逃げなかったのは']) {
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
  const hits = { a2455: new Set(), a965: new Set(), a246: new Set() };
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
if (before.hits.a965.size === 0 || ![...before.hits.a965].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`a965 states before mismatch: ${[...before.hits.a965]}`);
}
if (![...before.hits.a246].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a246].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a246 states before mismatch: ${[...before.hits.a246]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a965').jump = 'a2455';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2473', name: '', text: '嘘を聞かれた日に怖かったと言ったことを、「その目が、今もまっすぐなの。だから言えるの」で目がまっすぐであることが言える資格の証明にせず、その目をまっすぐなまま守りたい気持ちを彼女の言葉で帳消しにもせず、彼女が自分の言葉で「じゃあ揺れる日も私の言葉でいいの」と言える言葉が彼女のままであるよう、目がまっすぐであることを言える資格の証明にも、今言えることを逃げなかったことの成果の証明にもしないための手だった。さくらはあの夏の写真の前で、小さく息を吐いた。', jump: 'a246' });
const after = explore();
if (![...after.hits.a2455].every(s => +s.split('=')[1] >= 1) || after.hits.a2455.size === 0) {
  throw new Error(`a2455 states mismatch: ${[...after.hits.a2455]}`);
}
if (![...after.hits.a246].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a246].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a246 merge mismatch: ${[...after.hits.a246]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a246').slice().sort().join(',') !== 'a2473,a972') {
  throw new Error(`a246 predecessors after edit mismatch: ${JSON.stringify(predsOf('a246'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2455-a2473 (${SCENE.length + 1} nodes), a965->a2455, merge a246; ends=${[...after.endsReached].join(',')}`);
