// W2 質的改善：優奈編 d1542 together 回収 then 経路（together>=1、
// d1543-d1549）の「あの日、一緒に届けようと言ってくれた。一人で
// 抱えなくていいんだって思えたの。だから明日も、」への履行欠落解消。
// 一緒に届けようと言ったことを一人で抱えなくていいと思えた許可の
// 証明にも、思えたことを抱えてしまう日を後退とする完了宣言にも
// せず、抱える日も抱えなくていい日も彼女のままである選び直し
// d3321-d3340 を then 経路だけに挿入し、d1549 へ接続。
// 診断（2026-12-23 22:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みで、直近3ランは
// U8演出（実データ適用・冒頭統一・ED統一）だったため W2 を選んだ。
// 全作品の回収分岐を再照合し、優奈編の短い回収のうち d1512 ledger／
// d1585 courage は合流後に両型を受ける選び直し場面（d2451／d2533）が
// あり、d1525 handed は合流直後の d1809 以降の急ぎの軸が受け取りを
// 担うのに対し、d1542 together は合流 d176c が優奈の「悠太さん。
// 明日、隣にいてください」へ直行し、回収台詞への受け取りが現在場面
// に無かった。then 経路では優奈が「あの日、一緒に届けようと言って
// くれた。一人で抱えなくていいんだって思えたの。だから明日も、」
// （d1543-d1549）と言い切ったまま明日への願いへ進んでいた。一緒に
// 言ったことが思えたことの許可の証明として閉じたり、「思えた」が
// 抱えてしまう日を後退として閉じる完了宣言になったりする帰属が、
// その場で言い直されていなかった。なお明日の願いへの返事は
// d2184 が「まだ答えていない」と明記するため、本場面では願いに
// 答えず、思えたことの帰属だけを選び直す。
// 既存の選び直しとの切り分け：回収直前の d2326-d2368 が今日の栞の
// 喜びをあの日の証拠にしない軸、d3280-d3300 が一緒に届けようと
// 言ったことを隣にいてと言える資格の証明にしない軸、d2184 以降が
// 誘ったことを明日の手柄にしない軸であるのに対し、ここでは回収
// 台詞の中身そのもの——あの日の「一緒に届けよう」と今の「一人で
// 抱えなくていいんだって思えたの」の対比を、許可の証明と完了宣言に
// しないこと——という過去の言葉と今思えたことの帰属の軸が別である
// ことを現行テキストで確認して対象にした（「言ったせい」「抱える日も」
// 「抱えなくていい日も」「許可にしません」「思えたなら」
// 「私のままでいいんだ」は優奈編に未使用）。
// 対応：d1548 の jump を d1549 から新規場面へ付け替え、then 経路
// だけに挿入した（d1542 の branch 自体は不変。else 経路は従来どおり
// d1556 から d176c へ合流）。
// 新規場面では悠太が「一緒に届けようと言ったのは俺ですね」と受け取り
// 直し、優奈が「思えたのは言ったせい？」と小さく衝突する。悠太は
// 思えたならもう抱えなくていいと思えば楽だと認め、優奈の「言った日と
// 今は違うの。抱える日も抱えなくていい日も私のままなの」へ「思えた
// ことは抱えなくていい許可にしません」と選び直す。優奈は「じゃあ、
// 抱える日も抱えなくていい日も私のままでいいんだ」と受ける。地の文で
// 一緒に届けようと言ったことを許可の証明にも今思えたことを完了宣言
// にもしないための手として d1549「だから明日も、」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1548 へ到達する
// 状態が together>=1 のみ・d176c へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together>=1 のみ・d176c へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3321', '', '「あの日、一緒に届けようと言ってくれた。一人で抱えなくていいんだって思えたの」——優奈さんはそう言った。でも一緒に届けようと言ったことと、一人で抱えなくていいと思えたことは、同じではないはずだった。', 'd3322'],
  ['d3322', '悠太', '一緒に届けようと', 'd3323'],
  ['d3323', '悠太', '言ったのは', 'd3324'],
  ['d3324', '悠太', '俺ですね', 'd3325'],
  ['d3325', '優奈', '思えたのは', 'd3326', { face: 'sad', char: true }],
  ['d3326', '優奈', '言ったせい？', 'd3327', { face: 'sad', char: true }],
  ['d3327', '悠太', '思えたなら', 'd3328'],
  ['d3328', '悠太', 'もう抱えなくて', 'd3329'],
  ['d3329', '悠太', 'いいと思えば楽です', 'd3330'],
  ['d3330', '優奈', '言った日と今は', 'd3331', { face: 'serious', char: true }],
  ['d3331', '優奈', '違うの。抱える日も', 'd3332', { face: 'serious', char: true }],
  ['d3332', '優奈', '抱えなくていい日も', 'd3333', { face: 'serious', char: true }],
  ['d3333', '優奈', '私のままなの', 'd3334', { face: 'serious', char: true }],
  ['d3334', '悠太', '思えたことは', 'd3335'],
  ['d3335', '悠太', '抱えなくていい', 'd3336'],
  ['d3336', '悠太', '許可にしません', 'd3337'],
  ['d3337', '優奈', 'じゃあ、抱える日も', 'd3338', { face: 'smile', char: true }],
  ['d3338', '優奈', '抱えなくていい日も', 'd3339', { face: 'smile', char: true }],
  ['d3339', '優奈', '私のままでいいんだ', 'd3340', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1542');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1543', else: 'd1550' })) {
  throw new Error(`d1542 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1548');
if (!tail || tail.name !== '優奈' || tail.text !== '思えたの。' || tail.jump !== 'd1549') {
  throw new Error(`d1548 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1549').join(',') !== 'd1548') {
  throw new Error(`d1549 predecessors mismatch: ${JSON.stringify(predsOf('d1549'))}`);
}
if (predsOf('d176c').slice().sort().join(',') !== 'd1549,d1556') {
  throw new Error(`d176c predecessors mismatch: ${JSON.stringify(predsOf('d176c'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3321) throw new Error(`unexpected id >= d3321: ${n.id}`);
}
const checks = [
  ['d1545', '言ってくれた。'],
  ['d1549', 'だから明日も、'],
  ['d2368', '今日の喜びをあの日の返事にしないため'],
  ['d3300', '一緒に届けようと言ったことを'],
  ['d2184', '明日、隣にいてほしいという願いに、俺はまだ答えていない'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言ったせい', '抱える日も', '抱えなくていい日も', '許可にしません', '思えたなら', '私のままでいいんだ']) {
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
  const hits = { d3321: new Set(), d1548: new Set(), d176c: new Set() };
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
if (before.hits.d1548.size === 0 || ![...before.hits.d1548].every(s => s !== 'together=0')) {
  throw new Error(`d1548 states before mismatch: ${[...before.hits.d1548]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d176c.has(s)) throw new Error(`d176c states before mismatch: ${[...before.hits.d176c]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1548').jump = 'd3321';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3340', name: '', text: '一緒に届けようと言ったことを、「一人で抱えなくていいんだって思えたの」で抱えなくていい許可の証明にしたことにも、抱えてしまう日を思えたことへの後退にしたことにもせず、彼女が自分の言葉で「抱える日も抱えなくていい日も私のままでいいんだ」と言えるあの日が今の審査にされず、抱える日が欠如の請求にもされず、抱える日も抱えなくていい日も彼女のままであるよう、あの日の言葉を今思えたことの保証にも、今思えたことを許可にもしないための手だった。優奈さんは栞をそっと握り直し、改めてこちらを見た。', jump: 'd1549' });

const after = explore();
if (![...after.hits.d3321].every(s => s !== 'together=0') || after.hits.d3321.size === 0) {
  throw new Error(`d3321 states mismatch: ${[...after.hits.d3321]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d176c.has(s)) throw new Error(`d176c merge mismatch: ${[...after.hits.d176c]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1549').join(',') !== 'd3340') {
  throw new Error(`d1549 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1549'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3321-d3340 (${SCENE.length + 1} nodes), d1548->d3321, merge d1549; ends=${[...after.endsReached].join(',')}`);
