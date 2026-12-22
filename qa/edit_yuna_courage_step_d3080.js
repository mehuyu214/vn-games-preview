// W2 質的改善：優奈編 d1598 courage 回収 then 経路（courage==2、
// d1599-d1606）の「最後の一歩が、今日は届かなかったの。それでも、
// ありがとう。」への履行欠落解消。
// 最後の一歩が届かなかったことを、勇気の不足の証明にも、何度も背中を
// 押せば届くはずだった資格の欠如にもせず、届かなかった日も一歩は
// 彼女の一歩である選び直し d3080-d3099 を then 経路だけに挿入し、
// 合流 d275 へ接続。
// 診断（2026-12-23 05:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1598 courage 回収を照合した。回収直前の
// d2495-d2532 で悠太は「ありがとう」を届かなかった今日の精算にも
// 明日の置き場所への預けにもしないと選び直し、d2532 は別れ際の
// ありがとうを今日の精算にしないための手として閉じる。だが then 経路
// では優奈が「何度も、背中を押してくれたの。最後の一歩が、今日は
// 届かなかったの。それでも、ありがとう。」（d1599-d1606）と言い切った
// まま d275「悠太さん、」へ直行していた。「届かなかった」は今日の
// 事実のはずが、その場で言い直されなければ、彼女の勇気が足りなかった
// 証明や、何度も押したのだから届くはずだったという資格の欠如として
// 閉じてしまう。
// 既存の選び直しとの切り分け：d2495-d2532 がありがとうを精算にも
// 明日への預けにもしない軸、下流 d2116 以降が三人で届いたことや
// 明日を決めたことを彼女の言葉が届く保証にしない軸であるのに対し、
// ここでは回収台詞の中身そのもの——最後の一歩が届かなかったことを
// 勇気の不足の証明にも押した回数で届く資格の欠如にもせず、届かな
// かった日も一歩は彼女の一歩であること——という一歩の帰属の軸が別で
// あることを現行テキストで確認して対象にした（「勇気がない」
// 「私の一歩なの」「その一歩の隣で」「届かなかった人」「何度も押せば」
// 「届かなかった私」は優奈編に未使用）。
// 対応：d1606 の jump を d275 から新規場面へ付け替え、then 経路
// だけに挿入した（d1598 の branch 自体は不変。else 経路は
// d1607-d1614 から従来どおり d275 へ合流）。
// 新規場面では悠太が「最後の一歩が届かなかったんですね」と受け取り
// 直し、優奈が「届かなかった日は、勇気がないの？」と小さく衝突する。
// 悠太は何度も押せば届くと決めていたと認め、優奈の「押してくれた日も
// 私の一歩なの」へ「その一歩の隣で待ちます。届かなかった人と決めつけ
// ません」と選び直す。優奈は「じゃあ、今日は届かなかった私で、
// ありがとうなの」と受ける。地の文で届かなかったことを勇気の不足の
// 証明にも押した回数で届く資格の欠如にもしないための手として d275 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1606 へ到達する
// 状態が courage=2 のみ・d275 へ到達する状態が courage 0/1/2 である
// こと、変更後に新規場面へ到達する状態が courage=2 のみ・d275 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3080', '', '「最後の一歩が、今日は届かなかったの。それでも、ありがとう」——優奈さんはそう言った。でも届かなかったことと、勇気が足りなかったことは、同じではないはずだった。', 'd3081'],
  ['d3081', '悠太', '最後の一歩が', 'd3082'],
  ['d3082', '悠太', '届かなかった', 'd3083'],
  ['d3083', '悠太', 'んですね', 'd3084'],
  ['d3084', '優奈', '届かなかった日は', 'd3085', { face: 'sad', char: true }],
  ['d3085', '優奈', '勇気がないの？', 'd3086', { face: 'sad', char: true }],
  ['d3086', '悠太', '何度も押せば', 'd3087'],
  ['d3087', '悠太', '届くと', 'd3088'],
  ['d3088', '悠太', '決めてました', 'd3089'],
  ['d3089', '優奈', '押してくれた日も', 'd3090', { face: 'serious', char: true }],
  ['d3090', '優奈', '私の一歩なの', 'd3091', { face: 'serious', char: true }],
  ['d3091', '悠太', 'その一歩の隣で', 'd3092'],
  ['d3092', '悠太', '待ちます', 'd3093'],
  ['d3093', '悠太', '届かなかった人と', 'd3094'],
  ['d3094', '悠太', '決めつけません', 'd3095'],
  ['d3095', '優奈', 'じゃあ、今日は', 'd3096', { face: 'smile', char: true }],
  ['d3096', '優奈', '届かなかった', 'd3097', { face: 'smile', char: true }],
  ['d3097', '優奈', '私で、', 'd3098', { face: 'smile', char: true }],
  ['d3098', '優奈', 'ありがとうなの', 'd3099', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1598');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'courage', min: 2, then: 'd1599', else: 'd1607' })) {
  throw new Error(`d1598 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1606');
if (!tail || tail.name !== '優奈' || tail.text !== 'ありがとう。' || tail.jump !== 'd275') {
  throw new Error(`d1606 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d275').slice().sort().join(',') !== 'd1606,d1614') {
  throw new Error(`d275 predecessors mismatch: ${JSON.stringify(predsOf('d275'))}`);
}
if (predsOf('d1606').join(',') !== 'd1605') {
  throw new Error(`d1606 predecessors mismatch: ${JSON.stringify(predsOf('d1606'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3080) throw new Error(`unexpected id >= d3080: ${n.id}`);
}
const checks = [
  ['d1602', '最後の一歩が、'],
  ['d1604', '届かなかったの。'],
  ['d2532', '別れ際のありがとうを今日の精算にしない'],
  ['d2116', '彼女の言葉が届く保証ではない'],
  ['d275', '悠太さん、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['勇気がない', '私の一歩なの', 'その一歩の隣で', '届かなかった人', '何度も押せば', '届かなかった私']) {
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
  const hits = { d3080: new Set(), d1606: new Set(), d275: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`courage=${f.courage || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1606.size === 0 || ![...before.hits.d1606].every(s => s === 'courage=2')) {
  throw new Error(`d1606 states before mismatch: ${[...before.hits.d1606]}`);
}
for (const s of ['courage=0', 'courage=1', 'courage=2']) {
  if (!before.hits.d275.has(s)) throw new Error(`d275 states before mismatch: ${[...before.hits.d275]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1606').jump = 'd3080';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3099', name: '', text: '何度も背中を押したことを、「最後の一歩が、今日は届かなかったの」で勇気が足りなかった証明にしたことにも、押した回数だけ届くはずだった資格の欠如にしたことにもせず、彼女が自分の言葉で「私の一歩なの」と言える今日が勇気の不足の証明にされず、「それでも、ありがとう」と後で読まれる精算にもされず、届かなかった日も一歩は彼女の一歩のままであるよう、届かなかったことを勇気の不足の証明にも押した回数で届く資格の欠如にもしないための手だった。優奈さんは小さく息を吐き、改めてこちらを見た。', jump: 'd275' });

const after = explore();
if (![...after.hits.d3080].every(s => s === 'courage=2') || after.hits.d3080.size === 0) {
  throw new Error(`d3080 states mismatch: ${[...after.hits.d3080]}`);
}
for (const s of ['courage=0', 'courage=1', 'courage=2']) {
  if (!after.hits.d275.has(s)) throw new Error(`d275 merge mismatch: ${[...after.hits.d275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d275').slice().sort().join(',') !== 'd1614,d3099') {
  throw new Error(`d275 predecessors after edit mismatch: ${JSON.stringify(predsOf('d275'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3080-d3099 (${SCENE.length + 1} nodes), d1606->d3080, merge d275; ends=${[...after.endsReached].join(',')}`);
