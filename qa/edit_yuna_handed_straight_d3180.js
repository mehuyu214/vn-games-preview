// W2 質的改善：優奈編 d1628 handed 回収 else 経路（handed=0、
// d1635-d1640）の「最初の日、理由を聞いてくれたのに。あの真っ直ぐさに、
// 私の言葉は、まだ渡せないの。」への履行欠落解消。
// 理由を聞いてくれた真っ直ぐさを言葉を渡せる資格の証明にも、まだ
// 渡せないことをその資格の欠如にもせず、真っ直ぐなまま渡せないままの
// 私でいる選び直し d3180-d3199 を else 経路だけに挿入し、合流 d1745 へ接続。
// 診断（2026-12-23 11:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1628 handed 回収 else 経路を照合した。
// 回収直前の d2026-d2055 で悠太は理由も聞かずに本を渡すことも理由を
// 聞くことも彼女の言葉を見返りにせず、「製本中」の言葉で今日を閉じも
// せず、d2055 は「まだ渡せないの」と言えるよう渡せる日まで受け取る
// 手として閉じる。then 経路は前ランで d3160-d3179 を挿入済み。だが
// else 経路では優奈が「最初の日、理由を聞いてくれたのに。あの
// 真っ直ぐさに、私の言葉は、まだ渡せないの。」（d1635-d1640）と
// 言い切ったまま d1745 へ直行していた。理由を聞いた真っ直ぐさは
// 事実のはずが、その場で言い直されなければ、真っ直ぐに聞かれた分は
// 真っ直ぐに言葉を渡せるはずだという資格の証明や、まだ渡せないのは
// その資格が欠けているからだという欠如として閉じてしまう。
// 既存の選び直しとの切り分け：d2026-d2055 が渡す／聞くを彼女の言葉の
// 見返りにしない軸、d2909 が真っ直ぐさを栞の答え方の型にしない軸、
// d3179 が本を渡してくれたことを貸しの証明／返済の滞りにしない軸で
// あるのに対し、ここでは回収台詞の中身そのもの——理由を聞いてくれた
// 真っ直ぐさを言葉を渡せる資格の証明にも、まだ渡せないことをその
// 資格の欠如にもせず、真っ直ぐなまま渡せないままの私でいること——
// という真っ直ぐさの帰属の軸が別であることを現行テキストで確認して
// 対象にした（「真っ直ぐに返せば」「渡せるはず」「資格じゃ」
// 「真っ直ぐなまま」「渡せないまま」「答えなきゃ」は優奈編に未使用）。
// 対応：d1640 の jump を d1745 から新規場面へ付け替え、else 経路だけに
// 挿入した（d1628 の branch 自体は不変。then 経路は d3160-d3179 から
// 従来どおり d1745 へ合流）。
// 新規場面では悠太が「真っ直ぐに聞いた日ですね」と受け取り直し、
// 優奈が「真っ直ぐに返せば、渡せるはず？」と小さく衝突する。悠太は
// 答えなきゃと思わせていたと認め、優奈の「渡せないままの私なの」へ
// 「真っ直ぐさは資格じゃありません」と選び直す。優奈は「じゃあ、
// 今日は真っ直ぐなまま渡せないままの私でいいの」と受ける。地の文で
// 真っ直ぐさを資格の証明にもまだ渡せないことを資格の欠如にもしない
// ための手として d1745 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1640 へ到達する
// 状態が handed=0 のみ・d1745 へ到達する状態が handed 0/1 である
// こと、変更後に新規場面へ到達する状態が handed=0 のみ・d1745 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3180', '', '「最初の日、理由を聞いてくれたのに。あの真っ直ぐさに、私の言葉は、まだ渡せないの」——優奈さんはそう言った。でも真っ直ぐに聞かれたことと、真っ直ぐに言葉を渡せなければならないことは、同じではないはずだった。', 'd3181'],
  ['d3181', '悠太', '真っ直ぐに', 'd3182'],
  ['d3182', '悠太', '聞いた日ですね', 'd3183'],
  ['d3183', '優奈', '真っ直ぐに返せば、', 'd3184', { face: 'sad', char: true }],
  ['d3184', '優奈', '渡せるはず？', 'd3185', { face: 'sad', char: true }],
  ['d3185', '悠太', '答えなきゃと', 'd3186'],
  ['d3186', '悠太', '思わせてました', 'd3187'],
  ['d3187', '優奈', '渡せないままの', 'd3188', { face: 'serious', char: true }],
  ['d3188', '優奈', '私なの', 'd3189', { face: 'serious', char: true }],
  ['d3189', '悠太', '真っ直ぐさは', 'd3190'],
  ['d3190', '悠太', '資格じゃ', 'd3191'],
  ['d3191', '悠太', 'ありません', 'd3192'],
  ['d3192', '優奈', 'じゃあ、今日は', 'd3193', { face: 'smile', char: true }],
  ['d3193', '優奈', '真っ直ぐなまま', 'd3194', { face: 'smile', char: true }],
  ['d3194', '優奈', '渡せないままの', 'd3195', { face: 'smile', char: true }],
  ['d3195', '優奈', '私でいいの', 'd3196', { face: 'smile', char: true }],
  ['d3196', '悠太', 'そのままで', 'd3197'],
  ['d3197', '悠太', 'いてください', 'd3198'],
  ['d3198', '優奈', 'うん、そのまま', 'd3199', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1628');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'handed', min: 1, then: 'd1629', else: 'd1635' })) {
  throw new Error(`d1628 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1640');
if (!tail || tail.name !== '優奈' || tail.text !== 'まだ渡せないの。' || tail.jump !== 'd1745') {
  throw new Error(`d1640 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1745').slice().sort().join(',') !== 'd1640,d3179') {
  throw new Error(`d1745 predecessors mismatch: ${JSON.stringify(predsOf('d1745'))}`);
}
if (predsOf('d1640').join(',') !== 'd1639') {
  throw new Error(`d1640 predecessors mismatch: ${JSON.stringify(predsOf('d1640'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3180) throw new Error(`unexpected id >= d3180: ${n.id}`);
}
const checks = [
  ['d1638', 'あの真っ直ぐさに、'],
  ['d2055', '渡せる日まで受け取るための手'],
  ['d1745', 'あの日、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['真っ直ぐに返せば', '渡せるはず', '資格じゃ', '真っ直ぐなまま', '渡せないまま', '答えなきゃ']) {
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
  const hits = { d3180: new Set(), d1640: new Set(), d1745: new Set() };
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
if (before.hits.d1640.size === 0 || ![...before.hits.d1640].every(s => s === 'handed=0')) {
  throw new Error(`d1640 states before mismatch: ${[...before.hits.d1640]}`);
}
for (const s of ['handed=0', 'handed=1']) {
  if (!before.hits.d1745.has(s)) throw new Error(`d1745 states before mismatch: ${[...before.hits.d1745]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1640').jump = 'd3180';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3199', name: '', text: '理由を聞いた真っ直ぐさを、「理由を聞いてくれたのに」で言葉を渡せる資格の証明にしたことにも、「私の言葉は、まだ渡せないの」でまだ渡せないことをその資格の欠如にしたことにもせず、彼女が自分の言葉で「渡せないままの私なの」と言える今日が資格の審査にされず、渡せないことが欠如の請求にもされず、真っ直ぐなまま渡せないままの私でいるままであるよう、真っ直ぐさを資格の証明にもまだ渡せないことを資格の欠如にもしないための手だった。優奈さんは修理台の本にそっと手を置き、改めてこちらを見た。', jump: 'd1745' });

const after = explore();
if (![...after.hits.d3180].every(s => s === 'handed=0') || after.hits.d3180.size === 0) {
  throw new Error(`d3180 states mismatch: ${[...after.hits.d3180]}`);
}
for (const s of ['handed=0', 'handed=1']) {
  if (!after.hits.d1745.has(s)) throw new Error(`d1745 merge mismatch: ${[...after.hits.d1745]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1745').slice().sort().join(',') !== 'd3179,d3199') {
  throw new Error(`d1745 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1745'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3180-d3199 (${SCENE.length + 1} nodes), d1640->d3180, merge d1745; ends=${[...after.endsReached].join(',')}`);
