// W2 質的改善：優奈編 d1628 handed 回収 then 経路（handed=1、
// d1629-d1634）の「最初の日、理由も聞かずに本を渡してくれたのに。
// 私の言葉は、まだ渡せないの。」への履行欠落解消。
// 理由も聞かずに本を渡してくれたことを言葉で返すべき貸しの証明にも、
// まだ渡せないことをその返済の滞りにもせず、渡せない私のままで
// 受け取る選び直し d3160-d3179 を then 経路だけに挿入し、合流 d1745 へ接続。
// 診断（2026-12-23 10:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1628 handed 回収 then 経路を照合した。
// 回収直前の d2026-d2055 で悠太は理由も聞かずに本を渡すことも理由を
// 聞くことも彼女の言葉を見返りにせず、「製本中」の言葉で今日を閉じも
// せず、d2055 は「まだ渡せないの」と言えるよう渡せる日まで受け取る
// 手として閉じる。だが then 経路では優奈が「最初の日、理由も聞かずに
// 本を渡してくれたのに。私の言葉は、まだ渡せないの。」（d1629-d1634）
// と言い切ったまま d1745 へ直行していた。理由も聞かずに渡された本は
// 事実のはずが、その場で言い直されなければ、受け取った分は言葉で
// 返すべき貸しだという証明や、まだ渡せないのは返済が滞っているから
// だという欠如として閉じてしまう。
// 既存の選び直しとの切り分け：d2026-d2055 が渡す／聞くを彼女の言葉の
// 見返りにしない軸、d2781 が本を渡すことを疑わない証明／見張ることに
// しない軸であるのに対し、ここでは回収台詞の中身そのもの——理由も
// 聞かずに本を渡してくれたことを言葉で返すべき貸しの証明にも、まだ
// 渡せないことをその返済の滞りにもせず、渡せない私のままで受け取る
// こと——という受け取りの帰属の軸が別であることを現行テキストで
// 確認して対象にした（「言葉で返せば」「返してもらう」「貸しじゃ」
// 「受け取ったままで」「渡せない私の」は優奈編に未使用）。
// 対応：d1634 の jump を d1745 から新規場面へ付け替え、then 経路だけに
// 挿入した（d1628 の branch 自体は不変。else 経路は d1635-d1640 から
// 従来どおり d1745 へ合流）。
// 新規場面では悠太が「理由も聞かずに渡した本ですね」と受け取り直し、
// 優奈が「言葉で返せば、済むはず？」と小さく衝突する。悠太は返して
// もらうつもりだったと認め、優奈の「渡せない私のままなの」へ
// 「受け取ったままでいいんです。貸しじゃありません」と選び直す。優奈は
// 「じゃあ、今日は渡せない私のままで受け取るの」と受ける。地の文で
// 本を渡してくれたことを貸しの証明にもまだ渡せないことを返済の滞り
// にもしないための手として d1745 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1634 へ到達する
// 状態が handed=1 のみ・d1745 へ到達する状態が handed 0/1 である
// こと、変更後に新規場面へ到達する状態が handed=1 のみ・d1745 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3160', '', '「最初の日、理由も聞かずに本を渡してくれたのに。私の言葉は、まだ渡せないの」——優奈さんはそう言った。でも本を受け取ったことと、言葉で返さなければならないことは、同じではないはずだった。', 'd3161'],
  ['d3161', '悠太', '理由も聞かずに', 'd3162'],
  ['d3162', '悠太', '渡した本ですね', 'd3163'],
  ['d3163', '優奈', '言葉で返せば、', 'd3164', { face: 'sad', char: true }],
  ['d3164', '優奈', '済むはず？', 'd3165', { face: 'sad', char: true }],
  ['d3165', '悠太', '返してもらう', 'd3166'],
  ['d3166', '悠太', 'つもりでした', 'd3167'],
  ['d3167', '優奈', '渡せない私の', 'd3168', { face: 'serious', char: true }],
  ['d3168', '優奈', 'ままなの', 'd3169', { face: 'serious', char: true }],
  ['d3169', '悠太', '受け取ったままで', 'd3170'],
  ['d3170', '悠太', 'いいんです', 'd3171'],
  ['d3171', '悠太', '貸しじゃ', 'd3172'],
  ['d3172', '悠太', 'ありません', 'd3173'],
  ['d3173', '優奈', 'じゃあ、今日は', 'd3174', { face: 'smile', char: true }],
  ['d3174', '優奈', '渡せない', 'd3175', { face: 'smile', char: true }],
  ['d3175', '優奈', '私のままで', 'd3176', { face: 'smile', char: true }],
  ['d3176', '優奈', '受け取るの', 'd3177', { face: 'smile', char: true }],
  ['d3177', '悠太', 'そのままで', 'd3178'],
  ['d3178', '悠太', '受け取ってください', 'd3179'],
];

const branchNode = g.scenes.find(x => x.id === 'd1628');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'handed', min: 1, then: 'd1629', else: 'd1635' })) {
  throw new Error(`d1628 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1634');
if (!tail || tail.name !== '優奈' || tail.text !== 'まだ渡せないの。' || tail.jump !== 'd1745') {
  throw new Error(`d1634 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1745').slice().sort().join(',') !== 'd1634,d1640') {
  throw new Error(`d1745 predecessors mismatch: ${JSON.stringify(predsOf('d1745'))}`);
}
if (predsOf('d1634').join(',') !== 'd1633') {
  throw new Error(`d1634 predecessors mismatch: ${JSON.stringify(predsOf('d1634'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3160) throw new Error(`unexpected id >= d3160: ${n.id}`);
}
const checks = [
  ['d1631', '本を渡して'],
  ['d2055', '渡せる日まで受け取るための手'],
  ['d1745', 'あの日、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言葉で返せば', '返してもらう', '貸しじゃ', '受け取ったままで', '渡せない私の']) {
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
  const hits = { d3160: new Set(), d1634: new Set(), d1745: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`handed=${f.handed || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1634.size === 0 || ![...before.hits.d1634].every(s => s === 'handed=1')) {
  throw new Error(`d1634 states before mismatch: ${[...before.hits.d1634]}`);
}
for (const s of ['handed=0', 'handed=1']) {
  if (!before.hits.d1745.has(s)) throw new Error(`d1745 states before mismatch: ${[...before.hits.d1745]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1634').jump = 'd3160';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3179', name: '', text: '理由も聞かずに本を渡したことを、「本を渡してくれたのに」で言葉で返すべき貸しの証明にしたことにも、「私の言葉は、まだ渡せないの」でまだ渡せないことをその返済の滞りにしたことにもせず、彼女が自分の言葉で「渡せない私のままなの」と言える今日が貸しの返済にされず、渡せないことが滞りの請求にもされず、渡せない私のままで受け取るままであるよう、本を渡してくれたことを貸しの証明にもまだ渡せないことを返済の滞りにもしないための手だった。優奈さんは修理台の本にそっと手を置き、改めてこちらを見た。', jump: 'd1745' });

const after = explore();
if (![...after.hits.d3160].every(s => s === 'handed=1') || after.hits.d3160.size === 0) {
  throw new Error(`d3160 states mismatch: ${[...after.hits.d3160]}`);
}
for (const s of ['handed=0', 'handed=1']) {
  if (!after.hits.d1745.has(s)) throw new Error(`d1745 merge mismatch: ${[...after.hits.d1745]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1745').slice().sort().join(',') !== 'd1640,d3179') {
  throw new Error(`d1745 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1745'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3160-d3179 (${SCENE.length + 1} nodes), d1634->d3160, merge d1745; ends=${[...after.endsReached].join(',')}`);
