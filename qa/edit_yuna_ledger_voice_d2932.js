// W2 質的改善：優奈編 ledger=0 回収（d1702 branch else、d1712-d1719）の
// 「人の声が、祖母の気持ちを届けてくれたの。私の声は、今、届いたの」
// への履行欠落解消。園田さんの声を祖母の気持ちそのものが届いたものに
// することにも、声が届いたことを届き続けることの完了宣言にすること
// にもせず、声は声のまま、彼女の声は届かない日も含めてその都度
// 言い直せるものとして残す選び直し d2932-d2953 を ledger=0 経路だけに
// 挿入し、合流 d243 へ接続。
// 診断（2026-12-22 22:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 ledger=0 回収を照合した。回収直前の
// d2005-d2025 で悠太は「答えるなら、理由は俺の言葉で言います
// 告白は、そのまま、受けます」と約束し、d2025 は「彼女が自分の
// 言葉で告白の理由を言えるよう正面で受けるための手だった」と閉じる。
// だが ledger=0 経路では優奈が「人の声が、祖母の気持ちを届けて
// くれたの。私の声は、今、届いたの」（d1715-d1719）と、園田さんの
// 声が祖母の気持ちそのものを運んできたことと、自分の声が届いて
// 完了したことを言い切ったまま d243「……はい。喜んで。」へ直行
// していた。園田さんの声に残るのは園田さんが覚えていることであって
// 祖母の気持ちそのものではなく、今日届いたことと声がこれからも
// 届き続けることも同じではない。言い切ることが、祖母の気持ちを
// 人の声の側で決め、彼女の声を今日で閉じることになっていた。
// 既存の選び直しとの切り分け：d2287 が聞き方を祖母の気持ちの成果に
// しない軸、d2451-d2480 が祖母の届いた結果で彼女の今日を決めない軸、
// d2610-d2649 が園田さんの声を記録の証拠にしない軸、反対経路
// d2910-d2931 が記録を祖母の気持ちそのものにも言葉にできたことを
// 完了宣言にもしない軸であるのに対し、ここでは回収台詞の中身
// そのもの——人の声を祖母の気持ちそのものが届いたことにすることでも、
// 届いたことを終わったことにして楽になることでもなく、声は声のまま
// 置き、彼女の声は届かない日も含めてその都度彼女の声に委ねると
// 選び直すこと——という声の帰属の軸が別であることを現行テキストで
// 確認して対象にした（「そのまま届いた」「届いた日も」「声が届いた日」
// 「届かない日」「声は声のまま」「何度でも言えます」は優奈編に未使用。
// 「届けてくれたの」「届いたの」は回収台詞への意図的な回収として
// 再使用する）。
// 対応：d1719 の jump を d243 から新規場面へ付け替え、ledger=0
// 経路だけに挿入した（d1702 の branch 自体は不変。ledger=1 経路は
// d2910-d2931 から従来どおり d243 へ合流）。新規場面では悠太が
// 「祖母の気持ちが、そのまま届いた、ですね」と受け取り直し、優奈が
// 「人の声が届けてくれたの、違うの？」と小さく衝突する。悠太は
// 園田さんの声を祖母の声にしたくて、届いたと言えば終わりにできると
// 認め、優奈の「声が届いた日は、終わりなの？」へ「声は声のまま、
// 優奈さんの声は届かない日も何度でも言えます」と選び直す。優奈は
// 「じゃあ、届いた日も言い直すの」と受ける。地の文で人の声を祖母の
// 気持ちそのものにも、届いたことを完了宣言にもしないための手として
// d243 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1719 へ到達する
// 状態が ledger=0 のみ・d243 へ到達する状態が ledger 0/1 であること、
// 変更後に新規場面へ到達する状態が ledger=0 のみ・d243 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2932', '', '「人の声が、祖母の気持ちを届けてくれたの。私の声は、今、届いたの」——優奈さんはそう言った。でも園田さんの声に残るのは園田さんが覚えていることで、祖母の気持ちそのものが運ばれてきたわけではない。今日届いたことと、声がこれからも届き続けることも同じではなかった。', 'd2933'],
  ['d2933', '悠太', '祖母の気持ちが、', 'd2934'],
  ['d2934', '悠太', 'そのまま届いた、', 'd2935'],
  ['d2935', '悠太', 'ですね', 'd2936'],
  ['d2936', '優奈', '人の声が届けて', 'd2937', { face: 'sad', char: true }],
  ['d2937', '優奈', 'くれたの、', 'd2938', { face: 'sad', char: true }],
  ['d2938', '優奈', '違うの？', 'd2939', { face: 'sad', char: true }],
  ['d2939', '悠太', '園田さんの声を', 'd2940'],
  ['d2940', '悠太', '祖母の声に', 'd2941'],
  ['d2941', '悠太', 'したくて', 'd2942'],
  ['d2942', '悠太', '届いたと言えば', 'd2943'],
  ['d2943', '悠太', '終わりにできて', 'd2944'],
  ['d2944', '優奈', '声が届いた日は、', 'd2945', { face: 'serious', char: true }],
  ['d2945', '優奈', '終わり', 'd2946', { face: 'serious', char: true }],
  ['d2946', '優奈', 'なの？', 'd2947', { face: 'serious', char: true }],
  ['d2947', '悠太', '声は声のまま', 'd2948'],
  ['d2948', '悠太', '優奈さんの声は', 'd2949'],
  ['d2949', '悠太', '届かない日も', 'd2950'],
  ['d2950', '悠太', '何度でも言えます', 'd2951'],
  ['d2951', '優奈', 'じゃあ、届いた日も', 'd2952', { face: 'smile', char: true }],
  ['d2952', '優奈', '言い直すの', 'd2953', { face: 'smile', char: true }],
  ['d2953', '優奈', '祖母の気持ちも、', 'd2954', { face: 'smile', char: true }],
  ['d2954', '優奈', '私の声で', 'd2955', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1702');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ledger', min: 1, then: 'd1703', else: 'd1712' })) {
  throw new Error(`d1702 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1719');
if (!tail || tail.name !== '優奈' || tail.text !== '今、届いたの。' || tail.jump !== 'd243') {
  throw new Error(`d1719 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d243').slice().sort().join(',') !== 'd1719,d2931') {
  throw new Error(`d243 predecessors mismatch: ${JSON.stringify(predsOf('d243'))}`);
}
if (predsOf('d1719').join(',') !== 'd1718') {
  throw new Error(`d1719 predecessors mismatch: ${JSON.stringify(predsOf('d1719'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2932) throw new Error(`unexpected id >= d2932: ${n.id}`);
}
const checks = [
  ['d1717', '届けてくれたの。'],
  ['d1718', '私の声は、'],
  ['d2025', '告白の理由を言えるよう'],
  ['d2287', '人の声が、祖母の気持ちを届けてくれたの'],
  ['d2649', '声を記録の証拠にすることにも'],
  ['d2931', '記録を気持ちそのものにも'],
  ['d243', '喜んで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['そのまま届いた', '届いた日も', '声が届いた日', '届かない日', '声は声のまま', '何度でも言えます', '運ばれてきた']) {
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
  const hits = { d2932: new Set(), d1719: new Set(), d243: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ledger=${f.ledger || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1719.size === 0 || ![...before.hits.d1719].every(s => s === 'ledger=0')) {
  throw new Error(`d1719 states before mismatch: ${[...before.hits.d1719]}`);
}
if (!before.hits.d243.has('ledger=0') || !before.hits.d243.has('ledger=1')) {
  throw new Error(`d243 states before mismatch: ${[...before.hits.d243]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1719').jump = 'd2932';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2955', name: '', text: '園田さんに直接聞きたいと言ったことを、「人の声が、祖母の気持ちを届けてくれたの」で祖母の気持ちを人の声の側で決めたことにも、「私の声は、今、届いたの」で彼女の声を今日で閉じたことにもせず、彼女が自分の声で「届いた日も言い直すの」と言える声が届いた答えにされず、「届いたの」と後で読まれる手にもされず、祖母の気持ちも彼女の声もその都度彼女の声に委ねられたままであるよう、人の声を気持ちそのものにも、届いたことを完了宣言にもしないための手だった。優奈さんは閲覧室の奥へ、そっと目を向けた。', jump: 'd243' });

const after = explore();
if (![...after.hits.d2932].every(s => s === 'ledger=0') || after.hits.d2932.size === 0) {
  throw new Error(`d2932 states mismatch: ${[...after.hits.d2932]}`);
}
if (!after.hits.d243.has('ledger=0') || !after.hits.d243.has('ledger=1')) {
  throw new Error(`d243 merge mismatch: ${[...after.hits.d243]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d243').slice().sort().join(',') !== 'd2931,d2955') {
  throw new Error(`d243 predecessors after edit mismatch: ${JSON.stringify(predsOf('d243'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2932-d2955 (${SCENE.length + 1} nodes), d1719->d2932, merge d243; ends=${[...after.endsReached].join(',')}`);
