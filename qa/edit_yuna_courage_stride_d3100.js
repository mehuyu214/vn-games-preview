// W2 質的改善：優奈編 d1598 courage 回収 else 経路（courage<2、
// d1607-d1614）の「私の歩幅で、進めたの。自分の言葉は、まだ
// 直しているの。」への履行欠落解消。
// 私の歩幅で進めたことを、進めた資格の証明にも、まだ直していることを
// 直し終えるまで言えない資格の欠如にもせず、直している私も彼女の
// 歩幅である選び直し d3100-d3119 を else 経路だけに挿入し、合流 d275 へ接続。
// 診断（2026-12-23 06:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1598 courage 回収 else 経路を照合した。
// 回収直前の d2495-d2532 で悠太は「ありがとう」を今日の精算にも明日への
// 預けにもしないと選び直し、d2532 は「自分の言葉は、まだ直しているの」
// と言える今日を精算にしない手として閉じる。then 側は前ランで
// d3080-d3099 の選び直しが入った。だが else 経路では優奈が「急かさず、
// 見守ってくれたの。私の歩幅で、進めたの。自分の言葉は、まだ直している
// の。」（d1607-d1614）と言い切ったまま d275「悠太さん、」へ直行して
// いた。「私の歩幅で、進めた」は今日の事実のはずが、その場で言い直され
// なければ、歩幅が小さいままでは進めた資格がない証明や、直し終えるまで
// 自分の言葉を言えない資格の欠如として閉じてしまう。
// 既存の選び直しとの切り分け：d2495-d2532 がありがとうを精算にも明日への
// 預けにもしない軸、then 側 d3080-d3099 が届かなかった一歩の帰属の軸、
// 下流 d2116 以降が三人で届いたことや明日を決めたことを彼女の言葉が
// 届く保証にしない軸であるのに対し、ここでは回収台詞の中身そのもの——
// 私の歩幅で進めたことを進めた資格の証明にも、まだ直していることを
// 直し終えるまで言えない資格の欠如にもせず、直している私も彼女の歩幅で
// あること——という歩幅の帰属の軸が別であることを現行テキストで確認
// して対象にした（「歩幅が小さい」「私の歩幅なの」「その歩幅の隣で」
// 「直している私」「直し終えれば」「進めた人」は優奈編に未使用）。
// 対応：d1614 の jump を d275 から新規場面へ付け替え、else 経路だけに
// 挿入した（d1598 の branch 自体は不変。then 経路は d1606 から
// d3080-d3099 経由で従来どおり d275 へ合流）。
// 新規場面では悠太が「私の歩幅で進めたんですね」と受け取り直し、優奈が
// 「歩幅が小さい私は、だめ？」と小さく衝突する。悠太は直し終えれば
// 言えると決めていたと認め、優奈の「直している私も私の歩幅なの」へ
// 「その歩幅の隣で待ちます。直している私と決めつけません」と選び直す。
// 優奈は「じゃあ、今日は直している私の歩幅で進むの」と受ける。地の文で
// 進めたことを資格の証明にも直していることを言えない資格の欠如にも
// しないための手として d275 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1614 へ到達する
// 状態が courage 0/1 のみ・d275 へ到達する状態が courage 0/1/2 である
// こと、変更後に新規場面へ到達する状態が courage 0/1 のみ・d275 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3100', '', '「私の歩幅で、進めたの。自分の言葉は、まだ直しているの」——優奈さんはそう言った。でも進めたことと、直し終えたことは、同じではないはずだった。', 'd3101'],
  ['d3101', '悠太', '私の歩幅で', 'd3102'],
  ['d3102', '悠太', '進めたん', 'd3103'],
  ['d3103', '悠太', 'ですね', 'd3104'],
  ['d3104', '優奈', '歩幅が小さい', 'd3105', { face: 'sad', char: true }],
  ['d3105', '優奈', '私は、だめ？', 'd3106', { face: 'sad', char: true }],
  ['d3106', '悠太', '直し終えれば', 'd3107'],
  ['d3107', '悠太', '言えると', 'd3108'],
  ['d3108', '悠太', '決めてました', 'd3109'],
  ['d3109', '優奈', '直している私も', 'd3110', { face: 'serious', char: true }],
  ['d3110', '優奈', '私の歩幅なの', 'd3111', { face: 'serious', char: true }],
  ['d3111', '悠太', 'その歩幅の隣で', 'd3112'],
  ['d3112', '悠太', '待ちます', 'd3113'],
  ['d3113', '悠太', '直している私と', 'd3114'],
  ['d3114', '悠太', '決めつけません', 'd3115'],
  ['d3115', '優奈', 'じゃあ、今日は', 'd3116', { face: 'smile', char: true }],
  ['d3116', '優奈', '直している', 'd3117', { face: 'smile', char: true }],
  ['d3117', '優奈', '私の歩幅で', 'd3118', { face: 'smile', char: true }],
  ['d3118', '優奈', '進むの', 'd3119', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1598');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'courage', min: 2, then: 'd1599', else: 'd1607' })) {
  throw new Error(`d1598 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1614');
if (!tail || tail.name !== '優奈' || tail.text !== '直しているの。' || tail.jump !== 'd275') {
  throw new Error(`d1614 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d275').slice().sort().join(',') !== 'd1614,d3099') {
  throw new Error(`d275 predecessors mismatch: ${JSON.stringify(predsOf('d275'))}`);
}
if (predsOf('d1614').join(',') !== 'd1613') {
  throw new Error(`d1614 predecessors mismatch: ${JSON.stringify(predsOf('d1614'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3100) throw new Error(`unexpected id >= d3100: ${n.id}`);
}
const checks = [
  ['d1610', '私の歩幅で、'],
  ['d1611', '進めたの。'],
  ['d2532', '自分の言葉は、まだ直しているの'],
  ['d3099', '届かなかったことを勇気の不足の証明にも'],
  ['d275', '悠太さん、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['歩幅が小さい', '私の歩幅なの', 'その歩幅の隣で', '直している私', '直し終えれば', '進めた人']) {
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
  const hits = { d3100: new Set(), d1614: new Set(), d275: new Set() };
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
if (before.hits.d1614.size === 0 || ![...before.hits.d1614].every(s => s === 'courage=0' || s === 'courage=1')) {
  throw new Error(`d1614 states before mismatch: ${[...before.hits.d1614]}`);
}
for (const s of ['courage=0', 'courage=1', 'courage=2']) {
  if (!before.hits.d275.has(s)) throw new Error(`d275 states before mismatch: ${[...before.hits.d275]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1614').jump = 'd3100';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3119', name: '', text: '急かさず見守ったことを、「私の歩幅で、進めたの」で進めた資格の証明にしたことにも、「自分の言葉は、まだ直しているの」で直し終えるまで言えない資格の欠如にしたことにもせず、彼女が自分の言葉で「直している私も私の歩幅なの」と言える今日が歩幅の小ささの証明にされず、直していることが進めなかった証明にもされず、直している私も彼女の歩幅のままであるよう、進めたことを資格の証明にも直していることを言えない資格の欠如にもしないための手だった。優奈さんは小さく息を吐き、改めてこちらを見た。', jump: 'd275' });

const after = explore();
if (![...after.hits.d3100].every(s => s === 'courage=0' || s === 'courage=1') || after.hits.d3100.size === 0) {
  throw new Error(`d3100 states mismatch: ${[...after.hits.d3100]}`);
}
for (const s of ['courage=0', 'courage=1', 'courage=2']) {
  if (!after.hits.d275.has(s)) throw new Error(`d275 merge mismatch: ${[...after.hits.d275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d275').slice().sort().join(',') !== 'd3099,d3119') {
  throw new Error(`d275 predecessors after edit mismatch: ${JSON.stringify(predsOf('d275'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3100-d3119 (${SCENE.length + 1} nodes), d1614->d3100, merge d275; ends=${[...after.endsReached].join(',')}`);
