// W2 質的改善：優奈編 d1542 together 回収 else 経路（together=0、
// d1550-d1556）の「あの日、判断に任せると言ってくれた。任されたから、
// わたしは自分で決められたの。だから明日は、」への履行欠落解消。
// 任せたことを自分で決められた資格の証明にも、決められたことを
// 決められない日を後退とする完了宣言にもせず、決められる日も
// 決められない日も彼女の決め方のままである選び直し d3341-d3361 を
// else 経路だけに挿入し、d1556 へ接続。
// 診断（2026-12-23 23:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の d1542 together 回収 else 経路を確認した。else
// 経路では優奈が「あの日、判断に任せると言ってくれた。任されたから、
// わたしは自分で決められたの。だから明日は、」（d1550-d1556）と
// 言い切ったまま合流 d176c の明日への願いへ直行し、回収台詞への
// 受け取りが現在場面に無かった。「任されたから決められた」という
// 因果が、任せたことが決められた資格の証明として閉じたり、
// 「決められた」が決められない日を後退として閉じる完了宣言に
// なったりする帰属が、その場で言い直されていなかった。なお明日の
// 願いへの返事は d2184 が「まだ答えていない」と明記するため、
// 本場面では願いに答えず、決められたことの帰属だけを選び直す。
// 既存の選び直しとの切り分け：d3301-d3320 が判断は任せると言った
// ことを今頼れることの卒業にしない軸、d3321-d3340（then 経路）が
// 一緒に届けようと言ったことを抱えなくていい許可の証明にしない軸、
// d2184 以降が誘ったことを明日の手柄にしない軸であるのに対し、
// ここでは回収台詞の中身そのもの——あの日の「判断に任せる」と
// 今の「任されたから、自分で決められたの」の因果を、資格の証明と
// 完了宣言にしないこと——という過去の言葉と今決められたことの
// 帰属の軸が別であることを現行テキストで確認して対象にした
// （「任されたせい」「決められたのは」「決められる日も」
// 「決められない日も」「私の決め方」「任せた証明」は優奈編に未使用）。
// 対応：d1555 の jump を d1556 から新規場面へ付け替え、else 経路
// だけに挿入した（d1542 の branch 自体は不変。then 経路は従来どおり
// d1548 から d3321-d3340 を経て d1549 へ合流）。
// 新規場面では悠太が「判断に任せると言ったのは俺ですね」と受け取り
// 直し、優奈が「決められたのは任されたせい？」と小さく衝突する。
// 悠太は決められたなら任せてよかったと思えば楽だと認め、優奈の
// 「任された日と今は違うの。決められる日も決められない日も私の
// 決め方なの」へ「決められたことは任せた証明にしません」と選び直す。
// 優奈は「じゃあ、決められる日も決められない日も私の決め方で
// いいの」と受ける。地の文で任せたことを資格の証明にも今決められた
// ことを完了宣言にもしないための手として d1556「だから明日は、」へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1555 へ到達する
// 状態が together=0 のみ・d176c へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together=0 のみ・d176c へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3341', '', '「あの日、判断に任せると言ってくれた。任されたから、わたしは自分で決められたの」——優奈さんはそう言った。でも判断に任せると言ったことと、自分で決められたことは、同じではないはずだった。', 'd3342'],
  ['d3342', '悠太', '判断に任せると', 'd3343'],
  ['d3343', '悠太', '言ったのは', 'd3344'],
  ['d3344', '悠太', '俺ですね', 'd3345'],
  ['d3345', '優奈', '決められたのは', 'd3346', { face: 'sad', char: true }],
  ['d3346', '優奈', '任されたせい？', 'd3347', { face: 'sad', char: true }],
  ['d3347', '悠太', '決められたなら', 'd3348'],
  ['d3348', '悠太', '任せてよかったと', 'd3349'],
  ['d3349', '悠太', '思えば楽です', 'd3350'],
  ['d3350', '優奈', '任された日と今は', 'd3351', { face: 'serious', char: true }],
  ['d3351', '優奈', '違うの。決められる', 'd3352', { face: 'serious', char: true }],
  ['d3352', '優奈', '日も決められない', 'd3353', { face: 'serious', char: true }],
  ['d3353', '優奈', '日も私の決め方なの', 'd3354', { face: 'serious', char: true }],
  ['d3354', '悠太', '決められたことは', 'd3355'],
  ['d3355', '悠太', '任せた証明に', 'd3356'],
  ['d3356', '悠太', 'しません', 'd3357'],
  ['d3357', '優奈', 'じゃあ、決められる', 'd3358', { face: 'smile', char: true }],
  ['d3358', '優奈', '日も決められない', 'd3359', { face: 'smile', char: true }],
  ['d3359', '優奈', '日も私の決め方', 'd3360', { face: 'smile', char: true }],
  ['d3360', '優奈', 'でいいの', 'd3361', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1542');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'together', min: 1, then: 'd1543', else: 'd1550' })) {
  throw new Error(`d1542 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1555');
if (!tail || tail.name !== '優奈' || tail.text !== '決められたの。' || tail.jump !== 'd1556') {
  throw new Error(`d1555 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1556').join(',') !== 'd1555') {
  throw new Error(`d1556 predecessors mismatch: ${JSON.stringify(predsOf('d1556'))}`);
}
if (predsOf('d176c').slice().sort().join(',') !== 'd1549,d1556') {
  throw new Error(`d176c predecessors mismatch: ${JSON.stringify(predsOf('d176c'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3341) throw new Error(`unexpected id >= d3341: ${n.id}`);
}
const checks = [
  ['d1552', '言ってくれた。'],
  ['d1556', 'だから明日は、'],
  ['d3320', '判断は任せると言ったことを'],
  ['d3340', '一緒に届けようと言ったことを'],
  ['d2184', '明日、隣にいてほしいという願いに、俺はまだ答えていない'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['任されたせい', '決められたのは', '決められる日も', '決められない日も', '私の決め方', '任せた証明']) {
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
  const hits = { d3341: new Set(), d1555: new Set(), d176c: new Set() };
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
if (before.hits.d1555.size === 0 || ![...before.hits.d1555].every(s => s === 'together=0')) {
  throw new Error(`d1555 states before mismatch: ${[...before.hits.d1555]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!before.hits.d176c.has(s)) throw new Error(`d176c states before mismatch: ${[...before.hits.d176c]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1555').jump = 'd3341';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3361', name: '', text: '判断に任せると言ったことを、「任されたから、わたしは自分で決められたの」で自分で決められた資格の証明にしたことにも、決められない日を決められたことへの後退にしたことにもせず、彼女が自分の言葉で「決められる日も決められない日も私の決め方でいいの」と言えるあの日が今の審査にされず、決められない日が欠如の請求にもされず、決められる日も決められない日も彼女の決め方のままであるよう、あの日の言葉を今決められたことの保証にも、今決められたことを任せた証明にもしないための手だった。優奈さんは栞をそっと握り直し、改めてこちらを見た。', jump: 'd1556' });

const after = explore();
if (![...after.hits.d3341].every(s => s === 'together=0') || after.hits.d3341.size === 0) {
  throw new Error(`d3341 states mismatch: ${[...after.hits.d3341]}`);
}
for (const s of ['together=0', 'together=1']) {
  if (!after.hits.d176c.has(s)) throw new Error(`d176c merge mismatch: ${[...after.hits.d176c]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1556').join(',') !== 'd3361') {
  throw new Error(`d1556 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1556'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3341-d3361 (${SCENE.length + 1} nodes), d1555->d3341, merge d1556; ends=${[...after.endsReached].join(',')}`);
