// W2 質的改善：優奈編 invite=0 回収（d1720 branch else、d1726-d1731）の
// 「あの日、明日届けようと言ってくれた。決められたの。今夜は、今日を
// 決めたの。」への履行欠落解消。決められたことを彼女が決めたことの
// 代わりにも、今夜決めたことを明日の分まで決めた完了にもせず、
// 今日は今日、明日は明日また決める選び直し d2977-d2997 を
// invite=0 経路だけに挿入し、合流 d253 へ接続。
// 診断（2026-12-23 00:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 invite=0 回収を照合した。回収直前の
// d2288-d2325 で悠太は「決めるなら、決められた根拠にせず、隣に
// います」と選び直し、d2325 は隣にいたことを消さないための手として
// 閉じる。だが invite=0 経路では優奈が「決められたの。今夜は、今日を
// 決めたの。」（d1729-d1731）と言い切ったまま d253「ねえ、悠太さん。」
// へ直行していた。「決められた」は悠太の言葉で決まった受け身の形で、
// 決めたのが優奈自身であることがその場で言い直されず、「今日を
// 決めた」で今夜が完了宣言のように閉じれば、明日の分まで決まった
// ことになってしまう。
// 既存の選び直しとの切り分け：d2288-d2325 が決めたことを手柄にせず
// 隣にいた自分を消さない軸、反対経路 d2956-d2976 が三人の日を今夜の
// 二人で閉じず榊さんの場所を消さない軸であるのに対し、ここでは
// 回収台詞の中身そのもの——決められたことを彼女が決めたことの
// 代わりにせず、今夜決めたことを明日の分までの完了にせず、今日は
// 今日、明日は明日また決めること——という決定の帰属と期限の軸が
// 別であることを現行テキストで確認して対象にした（「決められた気」
// 「明日の分」「決め直す」「決めたまま」「今日は今日」「明日は明日」
// は優奈編に未使用）。
// 対応：d1731 の jump を d253 から新規場面へ付け替え、invite=0
// 経路だけに挿入した（d1720 の branch 自体は不変。invite=1 経路は
// d2956-d2976 から従来どおり d253 へ合流）。新規場面では悠太が
// 「決められた、んですね」と受け取り直し、優奈が「決めたのは、
// 私なの」と小さく衝突する。悠太は明日と言えば決まると思っていたと
// 認め、優奈の「今日は、今日なの。明日は、明日」へ「今日は今日で
// 隣にいます。明日の分まで決めたままにしません」と選び直す。優奈は
// 「じゃあ、今夜は今日を決めたの。明日は、また決めるの」と受ける。
// 地の文で決められたことを彼女の決定の代わりにせず、今夜の決定を
// 明日までの完了にしないための手として d253 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1731 へ到達する
// 状態が invite=0 のみ・d253 へ到達する状態が invite 0/1 であること、
// 変更後に新規場面へ到達する状態が invite=0 のみ・d253 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2977', '', '「決められたの。今夜は、今日を決めたの」——優奈さんはそう言った。でも決められたことと、彼女が決めたことは同じではない。今夜決めたことを、明日の分まで決まったことにもできないはずだった。', 'd2978'],
  ['d2978', '悠太', '決められた、', 'd2979'],
  ['d2979', '悠太', 'んですね', 'd2980'],
  ['d2980', '優奈', '決めたのは、', 'd2981', { face: 'sad', char: true }],
  ['d2981', '優奈', '私なの', 'd2982', { face: 'sad', char: true }],
  ['d2982', '悠太', '明日と言えば', 'd2983'],
  ['d2983', '悠太', '決まると', 'd2984'],
  ['d2984', '悠太', '思ってました', 'd2985'],
  ['d2985', '優奈', '今日は、', 'd2986', { face: 'serious', char: true }],
  ['d2986', '優奈', '今日なの', 'd2987', { face: 'serious', char: true }],
  ['d2987', '優奈', '明日は、明日', 'd2988', { face: 'serious', char: true }],
  ['d2988', '悠太', '今日は今日で', 'd2989'],
  ['d2989', '悠太', '隣にいます', 'd2990'],
  ['d2990', '悠太', '明日の分まで', 'd2991'],
  ['d2991', '悠太', '決めたままに', 'd2992'],
  ['d2992', '悠太', 'しません', 'd2993'],
  ['d2993', '優奈', 'じゃあ、今夜は', 'd2994', { face: 'smile', char: true }],
  ['d2994', '優奈', '今日を決めたの', 'd2995', { face: 'smile', char: true }],
  ['d2995', '優奈', '明日は、また', 'd2996', { face: 'smile', char: true }],
  ['d2996', '優奈', '決めるの', 'd2997', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1720');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1721', else: 'd1726' })) {
  throw new Error(`d1720 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1731');
if (!tail || tail.name !== '優奈' || tail.text !== '決めたの。' || tail.jump !== 'd253') {
  throw new Error(`d1731 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d253').slice().sort().join(',') !== 'd1731,d2976') {
  throw new Error(`d253 predecessors mismatch: ${JSON.stringify(predsOf('d253'))}`);
}
if (predsOf('d1731').join(',') !== 'd1730') {
  throw new Error(`d1731 predecessors mismatch: ${JSON.stringify(predsOf('d1731'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2977) throw new Error(`unexpected id >= d2977: ${n.id}`);
}
const checks = [
  ['d1729', '決められたの。'],
  ['d1730', '今夜は、今日を'],
  ['d2325', '隣にいたことを消さないための手だった'],
  ['d2976', '榊さんの場所を消さないための手だった'],
  ['d253', 'ねえ、悠太さん。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['決められた気', '明日の分', '決め直す', '決めたまま', '今日は今日', '明日は明日']) {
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
  const hits = { d2977: new Set(), d1731: new Set(), d253: new Set() };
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
if (before.hits.d1731.size === 0 || ![...before.hits.d1731].every(s => s === 'invite=0')) {
  throw new Error(`d1731 states before mismatch: ${[...before.hits.d1731]}`);
}
if (!before.hits.d253.has('invite=0') || !before.hits.d253.has('invite=1')) {
  throw new Error(`d253 states before mismatch: ${[...before.hits.d253]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1731').jump = 'd2977';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2997', name: '', text: '明日届けようと言ったことを、「決められたの」で彼女が決めたことの代わりにしたことにも、「今夜は、今日を決めたの」で明日の分まで決めた完了にしたことにもせず、彼女が自分の言葉で「明日は、また決めるの」と言える今夜が決められた証拠にされず、「今日を決めたの」と後で読まれる手にもされず、今日の決定も明日の決定もその都度彼女の選択に委ねられたままであるよう、決められたことを彼女の決定の代わりにせず、今夜の決定を明日までの完了にしないための手だった。優奈さんは湯気の向こうで、まっすぐ俺を見た。', jump: 'd253' });

const after = explore();
if (![...after.hits.d2977].every(s => s === 'invite=0') || after.hits.d2977.size === 0) {
  throw new Error(`d2977 states mismatch: ${[...after.hits.d2977]}`);
}
if (!after.hits.d253.has('invite=0') || !after.hits.d253.has('invite=1')) {
  throw new Error(`d253 merge mismatch: ${[...after.hits.d253]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d253').slice().sort().join(',') !== 'd2976,d2997') {
  throw new Error(`d253 predecessors after edit mismatch: ${JSON.stringify(predsOf('d253'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2977-d2997 (${SCENE.length + 1} nodes), d1731->d2977, merge d253; ends=${[...after.endsReached].join(',')}`);
