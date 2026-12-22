// W2 質的改善：優奈編 ledger=1 回収（d1702 branch then、d1703-d1711）の
// 「記録が、祖母の気持ちを教えてくれたの。私の気持ちは、今、言葉に
// できたの」への履行欠落解消。記録を祖母の気持ちそのものを教えて
// くれたものにすることにも、言葉にできたことを気持ちが終わった
// 完了宣言にすることにもせず、記録は記録のまま、気持ちはその都度
// 彼女の言葉で言い直せるものとして残す選び直し d2910-d2931 を
// ledger=1 経路だけに挿入し、合流 d243 へ接続。
// 診断（2026-12-22 21:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 ledger 回収を照合した。回収直前の
// d2005-d2025 で悠太は「答えるなら、理由は俺の言葉で言います
// 告白は、そのまま、受けます」と約束し、d2025 は「彼女が自分の
// 言葉で告白の理由を言えるよう正面で受けるための手だった」と閉じる。
// だが ledger=1 経路では優奈が「記録が、祖母の気持ちを教えてくれたの。
// 私の気持ちは、今、言葉にできたの」（d1706-d1711）と、記録が祖母の
// 気持ちそのものを教えたことと、自分の気持ちが言葉になって完了した
// ことを言い切ったまま d243「……はい。喜んで。」へ直行していた。
// 記録に残るのは貸出の事実であって祖母の気持ちそのものではなく、
// 今日言葉にできたことと気持ちが終わったことも同じではない。
// 言い切ることが、祖母の気持ちを記録の側で決め、彼女の気持ちを
// 今日で閉じることになっていた。
// 既存の選び直しとの切り分け：d2845-d2865 が記録を読むことを祖母の
// 罪の断定にも楽な答えにもしない軸、d2287 が調べ方を祖母の気持ちの
// 成果にしない軸、d2451-d2480 が祖母の届いた結果で彼女の今日を
// 決めない軸であるのに対し、ここでは回収台詞の中身そのもの——
// 記録を祖母の気持ちそのものにすることでも、言葉にできたことを
// 終わったことにして楽になることでもなく、記録は記録のまま置き、
// 気持ちは言えない日も含めてその都度彼女の言葉に委ねると選び直す
// こと——という気持ちの帰属の軸が別であることを現行テキストで
// 確認して対象にした（「気持ちそのもの」「言葉にできた日」「言い直せる」
// 「祖母の声に」は優奈編に未使用。「教えてくれたの」「言葉にできたの」は
// 回収台詞への意図的な回収として再使用する）。
// 対応：d1711 の jump を d243 から新規場面へ付け替え、ledger=1
// 経路だけに挿入した（d1702 の branch 自体は不変。ledger=0 経路は
// d1719 から従来どおり d243 へ合流）。新規場面では悠太が「気持ち
// そのもの、ですね」と受け取り直し、優奈が「記録が教えてくれたの、
// 違うの？」と小さく衝突する。悠太は祖母の声にしたくて、できたと
// 言えば終わったことにできると認め、優奈の「言葉にできた日は、
// 終わりなの？」へ「記録は記録のまま、気持ちは優奈さんの言葉で
// 言い直せます」と選び直す。優奈は「じゃあ、できた日も言い直すの」
// と受ける。地の文で記録を祖母の気持ちそのものにも、言葉にできた
// ことを完了宣言にもしないための手として d243 へ接続した。
// あわせて前ラン挿入の d2901 の表示バグ（text が "d2902"、jump 欠落。
// 配列順のフォールスルーで遷移だけは成立していた）を「真っ直ぐさは」
// ＋ jump d2902 に修正する。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1711 へ到達する
// 状態が ledger=1 のみ・d243 へ到達する状態が ledger 0/1 であること、
// 変更後に新規場面へ到達する状態が ledger=1 のみ・d243 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2910', '', '「記録が、祖母の気持ちを教えてくれたの。私の気持ちは、今、言葉にできたの」——優奈さんはそう言った。でも記録に残るのは貸出の事実で、祖母の気持ちそのものではない。今日言葉にできたことと、気持ちが終わったことも同じではなかった。', 'd2911'],
  ['d2911', '悠太', '気持ちそのもの、', 'd2912'],
  ['d2912', '悠太', 'ですね', 'd2913'],
  ['d2913', '優奈', '記録が教えて', 'd2914', { face: 'sad', char: true }],
  ['d2914', '優奈', 'くれたの、', 'd2915', { face: 'sad', char: true }],
  ['d2915', '優奈', '違うの？', 'd2916', { face: 'sad', char: true }],
  ['d2916', '悠太', '祖母の声に', 'd2917'],
  ['d2917', '悠太', 'したくて', 'd2918'],
  ['d2918', '悠太', 'できたと言えば', 'd2919'],
  ['d2919', '悠太', '終わりにできて', 'd2920'],
  ['d2920', '優奈', '言葉にできた日は、', 'd2921', { face: 'serious', char: true }],
  ['d2921', '優奈', '終わり', 'd2922', { face: 'serious', char: true }],
  ['d2922', '優奈', 'なの？', 'd2923', { face: 'serious', char: true }],
  ['d2923', '悠太', '記録は記録のまま', 'd2924'],
  ['d2924', '悠太', '気持ちは', 'd2925'],
  ['d2925', '悠太', '優奈さんの言葉で', 'd2926'],
  ['d2926', '悠太', '言い直せます', 'd2927'],
  ['d2927', '優奈', 'じゃあ、できた日も', 'd2928', { face: 'smile', char: true }],
  ['d2928', '優奈', '言い直すの', 'd2929', { face: 'smile', char: true }],
  ['d2929', '優奈', '祖母の気持ちも、', 'd2930', { face: 'smile', char: true }],
  ['d2930', '優奈', '私の言葉で', 'd2931', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1702');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ledger', min: 1, then: 'd1703', else: 'd1712' })) {
  throw new Error(`d1702 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1711');
if (!tail || tail.name !== '優奈' || tail.text !== 'できたの。' || tail.jump !== 'd243') {
  throw new Error(`d1711 mismatch: ${JSON.stringify(tail)}`);
}
const bug = g.scenes.find(x => x.id === 'd2901');
if (!bug || bug.name !== '悠太' || bug.text !== 'd2902' || bug.jump) {
  throw new Error(`d2901 mismatch: ${JSON.stringify(bug)}`);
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
if (predsOf('d243').slice().sort().join(',') !== 'd1711,d1719') {
  throw new Error(`d243 predecessors mismatch: ${JSON.stringify(predsOf('d243'))}`);
}
if (predsOf('d1711').join(',') !== 'd1710') {
  throw new Error(`d1711 predecessors mismatch: ${JSON.stringify(predsOf('d1711'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2910) throw new Error(`unexpected id >= d2910: ${n.id}`);
}
const checks = [
  ['d1708', '教えてくれたの。'],
  ['d1710', '今、言葉に'],
  ['d2025', '告白の理由を言えるよう'],
  ['d2287', '祖母の気持ちを教えてくれたの'],
  ['d2865', '数字の向こうの人まで'],
  ['d243', '喜んで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['気持ちそのもの', '言葉にできた日', '言い直せる', '祖母の声に', 'できた日も', '記録は記録のまま']) {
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
  const hits = { d2910: new Set(), d1711: new Set(), d243: new Set() };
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
if (before.hits.d1711.size === 0 || ![...before.hits.d1711].every(s => s === 'ledger=1')) {
  throw new Error(`d1711 states before mismatch: ${[...before.hits.d1711]}`);
}
if (!before.hits.d243.has('ledger=0') || !before.hits.d243.has('ledger=1')) {
  throw new Error(`d243 states before mismatch: ${[...before.hits.d243]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

bug.text = '真っ直ぐさは';
bug.jump = 'd2902';
g.scenes.find(x => x.id === 'd1711').jump = 'd2910';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2931', name: '', text: '台帳を調べたいと言ったことを、「記録が、祖母の気持ちを教えてくれたの」で祖母の気持ちを記録の側で決めたことにも、「私の気持ちは、今、言葉にできたの」で彼女の気持ちを今日で閉じたことにもせず、彼女が自分の言葉で「できた日も言い直すの」と言える気持ちが記録の答えにされず、「言葉にできたの」と後で読まれる手にもされず、祖母の気持ちも彼女の気持ちもその都度彼女の言葉に委ねられたままであるよう、記録を気持ちそのものにも、言葉にできたことを完了宣言にもしないための手だった。優奈さんは台帳のあった棚へ、そっと目を向けた。', jump: 'd243' });

const after = explore();
if (![...after.hits.d2910].every(s => s === 'ledger=1') || after.hits.d2910.size === 0) {
  throw new Error(`d2910 states mismatch: ${[...after.hits.d2910]}`);
}
if (!after.hits.d243.has('ledger=0') || !after.hits.d243.has('ledger=1')) {
  throw new Error(`d243 merge mismatch: ${[...after.hits.d243]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d243').slice().sort().join(',') !== 'd1719,d2931') {
  throw new Error(`d243 predecessors after edit mismatch: ${JSON.stringify(predsOf('d243'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2910-d2931 (${SCENE.length + 1} nodes), d1711->d2910, merge d243, fixed d2901; ends=${[...after.endsReached].join(',')}`);
