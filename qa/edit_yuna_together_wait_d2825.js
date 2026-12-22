// W2 質的改善：優奈編 選択肢 d60「優奈さんの判断に任せますと言う」
// （together=0）経路の、選択直前の「任せる、は隣で待つこと」への
// 履行欠落解消。待つことを答えを急かす見張りにも一人にすることにも
// しない選び直し d2825-d2844 を together=0 経路だけに挿入し、
// 合流 d67 へ接続。
// 診断（2026-12-22 12:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。全選択肢の排他ノード数を再計測した結果、最短は優奈編
// d60 の together=0 経路（排他19ノード。together=1 経路には
// d2650-d2677 の選び直しあり）だったため照合した。選択直前に悠太は
// 「決める手は優奈さんの手のままで」（d1884-d1886）「一緒に、は
// 重さの半分を隣で持つこと」（d1887-d1889）「任せる、は隣で待つ
// こと」（d1890-d1891）と約束し、優奈は「隣で、ですね それなら、
// 怖くないです」（d1892-d1894）と受けて d1897「一緒に届けることも、
// 判断を任せることも、彼女の決める手を奪わずに隣へ立つための手
// だった」で d60 へ進む。ところが together=0 経路では優奈が
// 「任せる、だなんて……それは、少しずるいです。決断を、わたしに
// 委ねるなんて」（d64-d1467）と小さく衝突し、悠太が「決めるのは、
// ずっと直してきた人だと思うんです。俺は、その決断に付き合い
// ます」（d65-d1360）と答え、優奈が「……少しだけ、時間を
// ください。考える時間を。心の、製本が終わるまでの時間を」
// （d66-d1262）と頼んだ直後に d67「翌日の午後、園田さんは…」へ
// 直行していた。「隣で待つこと」の履行——製本が終わるまでの時間を
// 俺がどう待ったか、答えを急かす見張りにも、決断を一人へ戻す
// 放置にもなっていないこと——は描かれず、待つ時間そのものが
// 画面から消えていた。下流の together=0 回顧（d1550-d1555「あの日、
// 判断に任せると言ってくれた。任されたから、わたしは自分で
// 決められたの」、d1622-d1625、d1684-d1688「自分で決められた。
// 今は、頼れるの」）は自分で決められたことを根拠にするが、経路上の
// 根拠は「付き合います」と言ったことのみで、待つことが彼女の言葉で
// 受け取られた根拠も示されないままだった。既存の選び直しとの
// 切り分け：選択直前の d1897 が決める手を奪わず隣へ立つ判断の軸、
// together=1 経路の d2677 が言葉を半分にせず渡す手を横取らない軸、
// 下流回顧が自分で決められた結果の軸であるのに対し、ここでは
// 「任せる」の中身そのもの——待つことを、今夜答えが欲しい俺の
// 急かしで見張りにすることでも、「任せた」と言って決断の重さを
// 一人へ戻す放置にすることでもなく、待つのは答えではなく製本の
// 時間だと選び直すこと——という待つことの帰属の軸が別であることを
// 現行テキストで確認して対象にした（新規フレーズは優奈編に未使用、
// 「隣で待つこと」「製本が終わるまでの時間」「自分で決められた」は
// 選択直前の約束と下流回顧への意図的な回収として再使用する）。
// 対応：d1262 の jump を d67 から新規場面へ付け替え、together=0
// 経路だけに挿入した（d60 の選択肢自体は不変。together=1 経路は
// d2677 から従来どおり d67 へ合流）。新規場面では時間を頼まれた
// 悠太が「隣で、待ちます」と言い、優奈が「見てると、急かされる」
// と小さく衝突する。悠太は今夜答えが欲しいのは俺だと認め、優奈は
// 「一人で決めるのと 一人にされるのは 違うの」と本音を口にする。
// 悠太は「待つのは答えじゃありません 製本の時間です 決める手は
// 優奈さんのまま」と選び直し、優奈は「それなら、隣にいて」と
// 受ける。地の文で待つことを見張りにも一人にすることにもしない
// ための手として d67 へ接続した。d67 の翌日の園田さんの場面は、
// 製本の時間を隣で待った日の続きとして、下流回顧の「自分で
// 決められた」は任せっぱなしの結果ではなく隣で待たれた時間の
// 根拠として地続きになった。選択肢・フラグ・既存セーブ互換は
// 不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1262 へ到達する
// 状態が together=0 のみ・d67 へ到達する状態が together 0/1 である
// こと、変更後に新規場面へ到達する状態が together=0 のみ・d67 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2825', '', '「心の、製本が終わるまでの時間を」——優奈さんはそう言った。任せる、は隣で待つこと。そう言ったのは俺だった。でも待つ間、答えを急かす顔をしていないか、自分でも分からなかった。', 'd2826'],
  ['d2826', '悠太', '隣で、', 'd2827'],
  ['d2827', '悠太', '待ちます', 'd2828'],
  ['d2828', '優奈', '見てると、', 'd2829', { face: 'serious', char: true }],
  ['d2829', '優奈', '急かされる', 'd2830', { face: 'serious', char: true }],
  ['d2830', '悠太', '今夜、答えが', 'd2831'],
  ['d2831', '悠太', '欲しいのは', 'd2832'],
  ['d2832', '悠太', '俺です', 'd2833'],
  ['d2833', '優奈', '一人で決めるのと', 'd2834', { face: 'serious', char: true }],
  ['d2834', '優奈', '一人にされるのは', 'd2835', { face: 'serious', char: true }],
  ['d2835', '優奈', '違うの', 'd2836', { face: 'serious', char: true }],
  ['d2836', '悠太', '待つのは答えじゃ', 'd2837'],
  ['d2837', '悠太', 'ありません', 'd2838'],
  ['d2838', '悠太', '製本の時間です', 'd2839'],
  ['d2839', '悠太', '決める手は', 'd2840'],
  ['d2840', '悠太', '優奈さんのまま', 'd2841'],
  ['d2841', '優奈', 'それなら、', 'd2842', { face: 'smile', char: true }],
  ['d2842', '優奈', '隣にいて', 'd2843', { face: 'smile', char: true }],
  ['d2843', '悠太', 'はい。隣で', 'd2844'],
];

const choiceNode = g.scenes.find(x => x.id === 'd60');
const expectedChoice = [
  { text: '「一緒に届けましょう」と言う', jump: 'd61', set: { courage: 2, together: 1 } },
  { text: '「優奈さんの判断に任せます」と言う', jump: 'd64', set: { together: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d60 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd1262');
if (!tail || tail.name !== '優奈' || tail.text !== '終わるまでの時間を' || tail.jump !== 'd67') {
  throw new Error(`d1262 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d67').slice().sort().join(',') !== 'd1262,d2677') {
  throw new Error(`d67 predecessors mismatch: ${JSON.stringify(predsOf('d67'))}`);
}
if (predsOf('d1262').join(',') !== 'd986') {
  throw new Error(`d1262 predecessors mismatch: ${JSON.stringify(predsOf('d1262'))}`);
}
if (!g.scenes.find(x => x.id === 'd2824')) throw new Error('d2824 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2825) throw new Error(`unexpected id >= d2825: ${n.id}`);
}
const checks = [
  ['d1885', '優奈さんの'],
  ['d1888', '重さの半分を'],
  ['d1891', '隣で待つこと'],
  ['d1892', '隣で、ですね'],
  ['d1894', '怖くないです'],
  ['d1897', '彼女の決める手を奪わずに隣へ立つための手だった'],
  ['d64', '任せる、'],
  ['d1217', '少しずるいです。'],
  ['d1360', '付き合います'],
  ['d1262', '終わるまでの時間を'],
  ['d2677', '言葉を半分にすることにも渡す手を横取ることにもしないための手だった'],
  ['d1553', '任されたから、'],
  ['d1555', '決められたの。'],
  ['d1687', '自分で決められた。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['急かされる', '答えを急かす顔', '今夜、答えが', '一人で決めるのと', '一人にされるのは', '待つのは答えじゃ', '製本の時間です', '優奈さんのまま', '見張りにすること', '一人へ戻す放置', '待つことが彼女の言葉で受け取られる', '見張りにも一人にすることにもしない', '修理台の灯りが静かに揺れた']) {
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
  const hits = { d2825: new Set(), d1262: new Set(), d67: new Set() };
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
if (before.hits.d1262.size === 0 || ![...before.hits.d1262].every(s => s === 'together=0')) {
  throw new Error(`d1262 states before mismatch: ${[...before.hits.d1262]}`);
}
if (!before.hits.d67.has('together=0') || !before.hits.d67.has('together=1')) {
  throw new Error(`d67 states before mismatch: ${[...before.hits.d67]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1262').jump = 'd2825';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2844', name: '', text: '判断を任せることを、今夜答えが欲しい俺の急かしで彼女の手元を見張りにすることにも、「任せた」と言って決断の重さを一人へ戻す放置にすることにもせず、彼女が自分の言葉で「一人で決めるのと一人にされるのは違うの」と言える決める手が俺の「付き合います」の手柄にされず、「任されたから、わたしは自分で決められたの」と後で読まれる手にもされず、待つことが彼女の言葉で受け取られるよう、待つことを見張りにも一人にすることにもしないための手だった。修理台の灯りが静かに揺れた。', jump: 'd67' });

const after = explore();
if (![...after.hits.d2825].every(s => s === 'together=0') || after.hits.d2825.size === 0) {
  throw new Error(`d2825 states mismatch: ${[...after.hits.d2825]}`);
}
if (!after.hits.d67.has('together=0') || !after.hits.d67.has('together=1')) {
  throw new Error(`d67 merge mismatch: ${[...after.hits.d67]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d67').slice().sort().join(',') !== 'd2677,d2844') {
  throw new Error(`d67 predecessors after edit mismatch: ${JSON.stringify(predsOf('d67'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2825-d2844 (${SCENE.length + 1} nodes), d1262->d2825, merge d67; ends=${[...after.endsReached].join(',')}`);
