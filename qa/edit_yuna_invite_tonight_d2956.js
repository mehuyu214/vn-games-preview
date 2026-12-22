// W2 質的改善：優奈編 invite=1 回収（d1720 branch then、d1721-d1725）の
// 「三人で、届けられたの。今夜は、二人でいいの。」への履行欠落解消。
// 三人で届けた日を今夜二人でいることで終わったことにも、榊さんの
// 場所がなくなったことにもせず、三人の日は三人のまま、今夜は今夜の
// 選択として二人でいる選び直し d2956-d2976 を invite=1 経路だけに
// 挿入し、合流 d253 へ接続。
// 診断（2026-12-22 23:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 invite 回収を照合した。回収直前の
// d2288-d2325 で悠太は「誘うなら、三人で届いた手柄にせず誘います
// 決めるなら、決められた根拠にせず、隣にいます」と選び直し、
// d2325 は隣にいたことを消さないための手として閉じる。だが
// invite=1 経路では優奈が「三人で、届けられたの。今夜は、二人で
// いいの。」（d1723-d1725）と言い切ったまま d253「ねえ、悠太さん。」
// へ直行していた。三人で届けた日があったことと今夜二人でいることは
// 同じではなく、今夜の二人を聞いて「選ばれた」気になれば、三人の日は
// 終わったことになり、榊さんの場所は今夜の形で消えてしまう。
// 既存の選び直しとの切り分け：d2288-d2325 が誘ったことを手柄にせず
// 隣にいた自分を消さない軸、d2713-d2737 が誘うことを優奈の明日を
// 決めることにも榊さんを盾に置くことにもしない軸であるのに対し、
// ここでは回収台詞の中身そのもの——今夜二人でいいことを三人の日の
// 終了にも榊さんの不在にもせず、今夜は今夜の選択として次もまた
// 選べるまま残すこと——という第三者の場所の軸が別であることを
// 現行テキストで確認して対象にした（「選ばれた気」「三人の日」
// 「今夜は今夜」「次は、また」「いないことにしない」「三人のまま」
// 「二人でいます」は優奈編に未使用）。
// 対応：d1725 の jump を d253 から新規場面へ付け替え、invite=1
// 経路だけに挿入した（d1720 の branch 自体は不変。invite=0 経路は
// d1731 から従来どおり d253 へ合流）。新規場面では悠太が「今夜は、
// 二人でいいんですね」と受け取り直し、優奈が「榊さんを、いない
// ことにしないで」と小さく衝突する。悠太は二人でいいと言われて
// 選ばれた気になっていたと認め、優奈の「三人の日は、三人の日なの」
// へ「三人の日は三人のまま、今夜は今夜で二人でいます」と選び直す。
// 優奈は「じゃあ、今夜は二人でいいの。次は、また選ぶの」と受ける。
// 地の文で三人の日を今夜の二人で閉じず、榊さんの場所を消さない
// ための手として d253 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1725 へ到達する
// 状態が invite=1 のみ・d253 へ到達する状態が invite 0/1 であること、
// 変更後に新規場面へ到達する状態が invite=1 のみ・d253 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2956', '', '「三人で、届けられたの。今夜は、二人でいいの」——優奈さんはそう言った。でも三人で届けた日があったことと、今夜二人でいることは同じではない。今夜の二人を、三人の日が終わったことにも、榊さんの場所がなくなったことにもできないはずだった。', 'd2957'],
  ['d2957', '悠太', '今夜は、二人で', 'd2958'],
  ['d2958', '悠太', 'いいんですね', 'd2959'],
  ['d2959', '優奈', '榊さんを、', 'd2960', { face: 'sad', char: true }],
  ['d2960', '優奈', 'いないことに', 'd2961', { face: 'sad', char: true }],
  ['d2961', '優奈', 'しないで', 'd2962', { face: 'sad', char: true }],
  ['d2962', '悠太', '二人でいいと', 'd2963'],
  ['d2963', '悠太', '言われて', 'd2964'],
  ['d2964', '悠太', '選ばれた気に', 'd2965'],
  ['d2965', '悠太', 'なって', 'd2966'],
  ['d2966', '優奈', '三人の日は、', 'd2967', { face: 'serious', char: true }],
  ['d2967', '優奈', '三人の日なの', 'd2968', { face: 'serious', char: true }],
  ['d2968', '悠太', '三人の日は', 'd2969'],
  ['d2969', '悠太', '三人のまま、', 'd2970'],
  ['d2970', '悠太', '今夜は今夜で', 'd2971'],
  ['d2971', '悠太', '二人でいます', 'd2972'],
  ['d2972', '優奈', 'じゃあ、今夜は', 'd2973', { face: 'smile', char: true }],
  ['d2973', '優奈', '二人でいいの', 'd2974', { face: 'smile', char: true }],
  ['d2974', '優奈', '次は、また', 'd2975', { face: 'smile', char: true }],
  ['d2975', '優奈', '選ぶの', 'd2976', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1720');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1721', else: 'd1726' })) {
  throw new Error(`d1720 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1725');
if (!tail || tail.name !== '優奈' || tail.text !== '二人でいいの。' || tail.jump !== 'd253') {
  throw new Error(`d1725 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d253').slice().sort().join(',') !== 'd1725,d1731') {
  throw new Error(`d253 predecessors mismatch: ${JSON.stringify(predsOf('d253'))}`);
}
if (predsOf('d1725').join(',') !== 'd1724') {
  throw new Error(`d1725 predecessors mismatch: ${JSON.stringify(predsOf('d1725'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2956) throw new Error(`unexpected id >= d2956: ${n.id}`);
}
const checks = [
  ['d1723', '三人で、届けられた'],
  ['d1731', '決めたの。'],
  ['d2325', '隣にいたことを消さないための手だった'],
  ['d2737', '盾に置くことにもしないための手だった'],
  ['d253', 'ねえ、悠太さん。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['選ばれた気', '三人の日', '今夜は今夜', '次は、また', 'いないことにしない', '三人のまま', '二人でいます']) {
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
  const hits = { d2956: new Set(), d1725: new Set(), d253: new Set() };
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
if (before.hits.d1725.size === 0 || ![...before.hits.d1725].every(s => s === 'invite=1')) {
  throw new Error(`d1725 states before mismatch: ${[...before.hits.d1725]}`);
}
if (!before.hits.d253.has('invite=0') || !before.hits.d253.has('invite=1')) {
  throw new Error(`d253 states before mismatch: ${[...before.hits.d253]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1725').jump = 'd2956';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2976', name: '', text: '榊さんを誘ったことを、「三人で、届けられたの」で三人の日を今夜の二人の前置きにしたことにも、「今夜は、二人でいいの」で榊さんの場所を消したことにもせず、彼女が自分の言葉で「次は、また選ぶの」と言える今夜が選ばれた証拠にされず、「二人でいいの」と後で読まれる手にもされず、三人の日も今夜の二人もその都度彼女の選択に委ねられたままであるよう、三人の日を今夜で閉じず、榊さんの場所を消さないための手だった。優奈さんは湯気の向こうで、まっすぐ俺を見た。', jump: 'd253' });

const after = explore();
if (![...after.hits.d2956].every(s => s === 'invite=1') || after.hits.d2956.size === 0) {
  throw new Error(`d2956 states mismatch: ${[...after.hits.d2956]}`);
}
if (!after.hits.d253.has('invite=0') || !after.hits.d253.has('invite=1')) {
  throw new Error(`d253 merge mismatch: ${[...after.hits.d253]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d253').slice().sort().join(',') !== 'd1731,d2976') {
  throw new Error(`d253 predecessors after edit mismatch: ${JSON.stringify(predsOf('d253'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2956-d2976 (${SCENE.length + 1} nodes), d1725->d2956, merge d253; ends=${[...after.endsReached].join(',')}`);
