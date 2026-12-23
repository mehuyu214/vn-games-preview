// W2 質的改善：優奈編 d1660 invite 回収 else 経路（invite=0、
// d1670-d1677）の「明日届けようと言ってくれた。決められたから、
// 届けられたのに。私の言葉は、明日を決められないの。」への履行
// 欠落解消。明日を決められたことを私の言葉が届く資格の証明にも、
// 明日を決められないことをその資格の欠如にもせず、決められない
// まま言葉でいる選び直し d3260-d3279 を else 経路だけに挿入し、
// 合流 d275b へ接続。
// 診断（2026-12-23 16:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1660 invite 回収 else 経路を照合した。
// 回収直前の d2119-d2145 で悠太は榊さんも誘うことも明日届けようと
// 決めることも言葉が届く保証にせず、人数や日付に縛られない言葉を
// 受け取る手として閉じる。then 経路は前ランで d3240-d3259 を挿入
// 済み。だが else 経路では優奈が「明日届けようと言ってくれた。
// 決められたから、届けられたのに。私の言葉は、明日を
// 決められないの。」（d1670-d1677）と言い切ったまま d275b「俺は、
// 隣にいただけですよ」へ直行していた。明日を決めて届けられたのは
// 祖母の言葉のはずが、その場で言い直されなければ、明日を決められた
// ことを私の言葉が届く資格の証明として閉じたり、「明日を
// 決められない」を言葉に資格がないこととして閉じてしまう。
// 既存の選び直しとの切り分け：d2119-d2145 が誘う／決めるを届く保証に
// しない軸、d3240-d3259 が then 経路で祖母の言葉の到着と私の言葉の
// 未達の対比を届くはずの証明と資格の欠如にしない軸、d2977 以降が
// GOOD 側で今夜決めたことを明日の分まで決まったことにしない軸で
// あるのに対し、ここでは回収台詞の中身そのもの——明日を決められた
// ことと私の言葉の明日を決められないことの対比を、資格の証明と
// 資格の欠如にしないこと——という決定と未決定の帰属の軸が別である
// ことを現行テキストで確認して対象にした（「明日を決めれば」
// 「届けられた日と」「日付では」「測りません」「決められないまま」
// 「そのままでいいの」「決められないの？」は優奈編に未使用）。
// 対応：d1677 の jump を d275b から新規場面へ付け替え、else 経路
// だけに挿入した（d1660 の branch 自体は不変。then 経路は従来どおり
// d1669 から d3240 を経て d275b へ合流）。
// 新規場面では悠太が「明日届けようと言ったのは俺ですね」と受け取り
// 直し、優奈が「私の言葉は、明日を決められないの？」と小さく衝突
// する。悠太は明日を決めれば届くはずと思えば楽だと認め、優奈の
// 「届けられた日と私の言葉は違うの」へ「あなたの言葉は日付では
// 測りません」と選び直す。優奈は「じゃあ、明日を決められないまま
// そのままでいいの」と受ける。地の文で明日を決められたことを資格の
// 証明にも明日を決められないことを欠如にもしないための手として
// d275b へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1677 へ到達する
// 状態が invite=0 のみ・d275b へ到達する状態が invite 0/1 である
// こと、変更後に新規場面へ到達する状態が invite=0 のみ・d275b へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3260', '', '「あの日、明日届けようと言ってくれた。決められたから、届けられたのに。私の言葉は、明日を決められないの」——優奈さんはそう言った。でも明日を決めて届けられたのは祖母の言葉で、決められたことと、私の言葉に明日が決まるはずだったことは、同じではないはずだった。', 'd3261'],
  ['d3261', '悠太', '明日届けようと', 'd3262'],
  ['d3262', '悠太', '言ったのは', 'd3263'],
  ['d3263', '悠太', '俺ですね', 'd3264'],
  ['d3264', '優奈', '私の言葉は、', 'd3265', { face: 'sad', char: true }],
  ['d3265', '優奈', '明日を', 'd3266', { face: 'sad', char: true }],
  ['d3266', '優奈', '決められないの？', 'd3267', { face: 'sad', char: true }],
  ['d3267', '悠太', '明日を決めれば', 'd3268'],
  ['d3268', '悠太', '届くはずと', 'd3269'],
  ['d3269', '悠太', '思えば楽です', 'd3270'],
  ['d3270', '優奈', '届けられた日と', 'd3271', { face: 'serious', char: true }],
  ['d3271', '優奈', '私の言葉は', 'd3272', { face: 'serious', char: true }],
  ['d3272', '優奈', '違うの', 'd3273', { face: 'serious', char: true }],
  ['d3273', '悠太', 'あなたの言葉は', 'd3274'],
  ['d3274', '悠太', '日付では', 'd3275'],
  ['d3275', '悠太', '測りません', 'd3276'],
  ['d3276', '優奈', 'じゃあ、明日を', 'd3277', { face: 'smile', char: true }],
  ['d3277', '優奈', '決められないまま', 'd3278', { face: 'smile', char: true }],
  ['d3278', '優奈', 'そのままでいいの', 'd3279', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1660');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1661', else: 'd1670' })) {
  throw new Error(`d1660 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1677');
if (!tail || tail.name !== '優奈' || tail.text !== '決められないの。' || tail.jump !== 'd275b') {
  throw new Error(`d1677 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d275b').slice().sort().join(',') !== 'd1677,d3259') {
  throw new Error(`d275b predecessors mismatch: ${JSON.stringify(predsOf('d275b'))}`);
}
if (predsOf('d1677').join(',') !== 'd1676') {
  throw new Error(`d1677 predecessors mismatch: ${JSON.stringify(predsOf('d1677'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3260) throw new Error(`unexpected id >= d3260: ${n.id}`);
}
const checks = [
  ['d1676', '明日を'],
  ['d2145', '人数にも日付にも縛られない言葉を受け取るための手'],
  ['d2977', '今夜決めたことを、明日の分まで決まったことにもできない'],
  ['d3259', '三人でも届かないことを欠如にもしないための手'],
  ['d275b', '俺は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['明日を決めれば', '届けられた日と', '日付では', '測りません', '決められないまま', 'そのままでいいの', '決められないの？']) {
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
  const hits = { d3260: new Set(), d1677: new Set(), d275b: new Set() };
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
if (before.hits.d1677.size === 0 || ![...before.hits.d1677].every(s => s === 'invite=0')) {
  throw new Error(`d1677 states before mismatch: ${[...before.hits.d1677]}`);
}
for (const s of ['invite=0', 'invite=1']) {
  if (!before.hits.d275b.has(s)) throw new Error(`d275b states before mismatch: ${[...before.hits.d275b]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1677').jump = 'd3260';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3279', name: '', text: '明日届けようと決めたことを、「決められたから、届けられたのに」で明日を決められたことを私の言葉が届く資格の証明にしたことにも、「私の言葉は、明日を決められないの」で決められないことをその資格の欠如にしたことにもせず、彼女が自分の言葉で「明日を決められないままそのままでいいの」と言える決められた日が届く資格の審査にされず、決められないことが欠如の請求にもされず、決められないまま彼女の言葉であるよう、明日を決められたことを私の言葉の保証にも、明日を決められないことを欠如にもしないための手だった。優奈さんは棚の本からそっと手を離し、改めてこちらを見た。', jump: 'd275b' });

const after = explore();
if (![...after.hits.d3260].every(s => s === 'invite=0') || after.hits.d3260.size === 0) {
  throw new Error(`d3260 states mismatch: ${[...after.hits.d3260]}`);
}
for (const s of ['invite=0', 'invite=1']) {
  if (!after.hits.d275b.has(s)) throw new Error(`d275b merge mismatch: ${[...after.hits.d275b]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d275b').slice().sort().join(',') !== 'd3259,d3279') {
  throw new Error(`d275b predecessors after edit mismatch: ${JSON.stringify(predsOf('d275b'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3260-d3279 (${SCENE.length + 1} nodes), d1677->d3260, merge d275b; ends=${[...after.endsReached].join(',')}`);
