// W2 質的改善：優奈編 invite=0 回収（d1557 branch else、d1565-d1571）の
// 「榊さんにも、向き合えるの。」への履行欠落解消。向き合えることを
// 明日榊さんと対峙できる資格の完了宣言にも、向き合えなかった日が
// あった証明にもせず、向き合うかどうかはその日の彼女が決める
// 選び直し d3018-d3037 を invite=0 経路だけに挿入し、合流 d178 へ接続。
// 診断（2026-12-23 02:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1557 invite=0 回収を照合した。回収直前の
// d2195-d2220 で悠太は誘ったことも明日と言ったことも手柄にせず明日の
// 隣で待つと選び直し、d2220 は手柄にせず今夜を閉じもしないための手
// として閉じる。だが invite=0 経路では優奈が「決められたの。榊さん
// にも、向き合えるの。」（d1569-d1571）と言い切ったまま d178「配達を
// 翌日に控えた夕方、館長室に全員が集まった」へ直行していた。
// 「向き合えるの」は明日の彼女の言葉のはずが、その場で言い直され
// なければ、明日向き合う資格が今夜もう確定した完了宣言や、昨日まで
// 向き合えなかった人だという証明として閉じてしまう。
// 既存の選び直しとの切り分け：d2195-d2220 が誘いと明日の言葉を手柄に
// しない軸、d2977-d2997 が決められたことを彼女の決定の代わりにせず
// 今日の決定を明日までの完了にしない軸、d2998-d3017 が三人で届ける
// ことを言える条件にしない声の帰属の軸であるのに対し、ここでは回収
// 台詞の中身そのもの——向き合えることを明日の対峙の資格の確定にも
// 向き合えなかった日の証明にもせず、向き合うかどうかはその日の
// 彼女が決めること——という向き合いの帰属の軸が別であることを
// 現行テキストで確認して対象にした（「向き合える人」「向き合えない日」
// 「明日の私なの」「その日の私なの」「私の決めた日なの」「その日の隣で」
// は優奈編に未使用）。
// 対応：d1571 の jump を d178 から新規場面へ付け替え、invite=0 経路
// だけに挿入した（d1557 の branch 自体は不変。invite=1 経路は
// d1558-d1564 から d2998-d3017 を経て従来どおり d178 へ合流）。
// 新規場面では悠太が「榊さんにも、向き合えるんですね」と受け取り直し、
// 優奈が「向き合える、は明日の私なの」と小さく衝突する。悠太は
// 明日なら向き合えると決めていたと認め、優奈の「向き合うかは
// その日の私なの」へ「その日の隣で待ちます。向き合える人と
// 決めつけません」と選び直す。優奈は「じゃあ、明日は榊さんにも、
// 向き合うの。私の決めた日なの」と受ける。地の文で向き合えることを
// 明日の資格の確定にも向き合えなかった日の証明にもしないための手
// として d178 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1571 へ到達する
// 状態が invite=0 のみ・d178 へ到達する状態が invite 0/1 であること、
// 変更後に新規場面へ到達する状態が invite=0 のみ・d178 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3018', '', '「榊さんにも、向き合えるの」——優奈さんはそう言った。でも明日向き合えることと、今夜のうちに明日向き合う資格が確定することは、同じではないはずだった。', 'd3019'],
  ['d3019', '悠太', '榊さんにも、', 'd3020'],
  ['d3020', '悠太', '向き合える', 'd3021'],
  ['d3021', '悠太', 'んですね', 'd3022'],
  ['d3022', '優奈', '向き合える、は', 'd3023', { face: 'sad', char: true }],
  ['d3023', '優奈', '明日の私なの', 'd3024', { face: 'sad', char: true }],
  ['d3024', '悠太', '明日なら', 'd3025'],
  ['d3025', '悠太', '向き合えると', 'd3026'],
  ['d3026', '悠太', '決めてました', 'd3027'],
  ['d3027', '優奈', '向き合うかは', 'd3028', { face: 'serious', char: true }],
  ['d3028', '優奈', 'その日の私なの', 'd3029', { face: 'serious', char: true }],
  ['d3029', '悠太', 'その日の隣で', 'd3030'],
  ['d3030', '悠太', '待ちます', 'd3031'],
  ['d3031', '悠太', '向き合える人と', 'd3032'],
  ['d3032', '悠太', '決めつけません', 'd3033'],
  ['d3033', '優奈', 'じゃあ、明日は', 'd3034', { face: 'smile', char: true }],
  ['d3034', '優奈', '榊さんにも、', 'd3035', { face: 'smile', char: true }],
  ['d3035', '優奈', '向き合うの', 'd3036', { face: 'smile', char: true }],
  ['d3036', '優奈', '私の決めた日なの', 'd3037', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1557');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1558', else: 'd1565' })) {
  throw new Error(`d1557 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1571');
if (!tail || tail.name !== '優奈' || tail.text !== '向き合えるの。' || tail.jump !== 'd178') {
  throw new Error(`d1571 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d178').slice().sort().join(',') !== 'd1571,d3017') {
  throw new Error(`d178 predecessors mismatch: ${JSON.stringify(predsOf('d178'))}`);
}
if (predsOf('d1571').join(',') !== 'd1570') {
  throw new Error(`d1571 predecessors mismatch: ${JSON.stringify(predsOf('d1571'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3018) throw new Error(`unexpected id >= d3018: ${n.id}`);
}
const checks = [
  ['d1569', '決められたの。'],
  ['d1570', '榊さんにも、'],
  ['d2220', '手柄にせず'],
  ['d2997', '今日の決定も明日の決定も'],
  ['d3017', '明日の声は彼女の声のまま'],
  ['d178', '配達を翌日に控えた夕方'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['向き合える人', '向き合えない日', '明日の私なの', 'その日の私なの', '私の決めた日なの', 'その日の隣で']) {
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
  const hits = { d3018: new Set(), d1571: new Set(), d178: new Set() };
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
if (before.hits.d1571.size === 0 || ![...before.hits.d1571].every(s => s === 'invite=0')) {
  throw new Error(`d1571 states before mismatch: ${[...before.hits.d1571]}`);
}
if (!before.hits.d178.has('invite=0') || !before.hits.d178.has('invite=1')) {
  throw new Error(`d178 states before mismatch: ${[...before.hits.d178]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1571').jump = 'd3018';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3037', name: '', text: '明日届けようと言ったことを、「榊さんにも、向き合えるの」で明日向き合う資格が今夜確定した完了宣言にしたことにも、向き合えなかった日があった証明にしたことにもせず、彼女が自分の言葉で「私の決めた日なの」と言える明日が今夜の言葉の成果にされず、「向き合えるの」と後で読まれる証明にもされず、向き合うかどうかはその日の彼女に委ねられたままであるよう、向き合えることを明日の資格の確定にも向き合えなかった日の証明にもしないための手だった。配達を翌日に控えた夕方の光の中で、優奈さんはまっすぐ前を見た。', jump: 'd178' });

const after = explore();
if (![...after.hits.d3018].every(s => s === 'invite=0') || after.hits.d3018.size === 0) {
  throw new Error(`d3018 states mismatch: ${[...after.hits.d3018]}`);
}
if (!after.hits.d178.has('invite=0') || !after.hits.d178.has('invite=1')) {
  throw new Error(`d178 merge mismatch: ${[...after.hits.d178]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d178').slice().sort().join(',') !== 'd3017,d3037') {
  throw new Error(`d178 predecessors after edit mismatch: ${JSON.stringify(predsOf('d178'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3018-d3037 (${SCENE.length + 1} nodes), d1571->d3018, merge d178; ends=${[...after.endsReached].join(',')}`);
