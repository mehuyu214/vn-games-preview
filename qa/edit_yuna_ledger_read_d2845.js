// W2 質的改善：優奈編 選択肢 d122「あの本の記録を調べたいと言う」
// （ledger=1）経路の、選択直前の「記録なら、隣で読みます 数字の
// 向こうの人まで」への履行欠落解消。記録を読むことを祖母の罪の
// 断定にも知りたい気持ちを楽にする答えにもしない選び直し
// d2845-d2865 を ledger=1 経路だけに挿入し、合流 d137 へ接続。
// 診断（2026-12-22 14:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（優奈編 d122 ledger=1 経路、排他25
// ノード。ledger=0 経路には d2610-d2649 の選び直しあり）を照合した。
// 選択直前に悠太は「記録なら、隣で読みます 数字の向こうの人まで」
// （d1916-d1919）と約束し、優奈は「祖母を、数字にしないで」
// （d1905-d1907）と受け、d1927「記録を調べることも、園田さんに
// 直接聞くことも、祖母を数字にも証人にもせず、彼女の気持ちを
// 届けるための手だった」で d122 へ進む。ところが ledger=1 経路
// では台帳から「未返却」の記録と「祖母が、自分で規則を破った」
// （d337-d1454）を知り、優奈の「初めて知りました」（d618）だけで
// d137「閉館後、書庫」へ直行していた。「数字の向こうの人まで」の
// 履行——未返却という数字を祖母の罪の断定にせず、記録の向こうの
// 人を彼女の言葉で受け取る場面——は描かれず、合流後の d141
// 「全部、話します」の根拠も記録を知ったことのみだった。既存の
// 選び直しとの切り分け：選択直前の d1927 が祖母を数字にも証人に
// もしない軸、ledger=0 経路の d2649 が声を記録の証拠にしない軸、
// 下流 d2085 が調べたことを届いた証明にしない軸であるのに対し、
// ここでは「読む」の中身そのもの——記録を祖母の罪の断定にすること
// でも、断定して知りたい気持ちを楽にすることでもなく、数字の
// 向こうの人まで隣で読むと選び直すこと——という読むことの帰属の
// 軸が別であることを現行テキストで確認して対象にした（新規
// フレーズは優奈編に未使用、「数字の向こうの」「隣で読みます」は
// 選択直前の約束への意図的な回収として再使用する）。
// 対応：d618 の jump を d137 から新規場面へ付け替え、ledger=1 経路
// だけに挿入した（d122 の選択肢自体は不変。ledger=0 経路は d2649
// から従来どおり d137 へ合流）。新規場面では悠太が「未返却、
// ですね」と数字だけを口にし、優奈が「祖母を、数字にしないで」と
// 小さく衝突する。悠太は知りたかったのは俺だと認め、断定すれば
// 楽だと口にし、「記録は、記録のまま 数字の向こうの 人まで、
// 隣で読みます 今夜、全部聞きます」と選び直す。優奈は「それなら、
// 話します 数字じゃなく、わたしの言葉で」と受ける。地の文で記録を
// 罪の断定にも楽な答えにもしないための手として d137 へ接続した。
// 合流後の「全部、話します」は、数字で断定された結果ではなく
// 数字の向こうの人まで隣で読まれた時間の根拠として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID
// 不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d618 へ到達する
// 状態が ledger=1 のみ・d137 へ到達する状態が ledger 0/1 である
// こと、変更後に新規場面へ到達する状態が ledger=1 のみ・d137 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2845', '', '「初めて知りました」——優奈さんは台帳から目を離さなかった。数字の向こうの人まで、隣で読みます。そう言ったのは俺だった。でも俺の口から出たのは、数字だけだった。', 'd2846'],
  ['d2846', '悠太', '未返却、ですね', 'd2847'],
  ['d2847', '優奈', '祖母を、', 'd2848', { face: 'sad', char: true }],
  ['d2848', '優奈', '数字にしないで', 'd2849', { face: 'sad', char: true }],
  ['d2849', '悠太', '知りたかったのは', 'd2850'],
  ['d2850', '悠太', '俺です', 'd2851'],
  ['d2851', '悠太', 'でも、断定すれば', 'd2852'],
  ['d2852', '悠太', '楽なんです', 'd2853'],
  ['d2853', '優奈', '祖母は、', 'd2854', { face: 'serious', char: true }],
  ['d2854', '優奈', '規則を破ったの', 'd2855', { face: 'serious', char: true }],
  ['d2855', '優奈', 'それは、', 'd2856', { face: 'serious', char: true }],
  ['d2856', '優奈', '数字の向こうよ', 'd2857', { face: 'serious', char: true }],
  ['d2857', '悠太', '記録は、', 'd2858'],
  ['d2858', '悠太', '記録のまま', 'd2859'],
  ['d2859', '悠太', '数字の向こうの', 'd2860'],
  ['d2860', '悠太', '人まで、隣で', 'd2861'],
  ['d2861', '悠太', '読みます', 'd2862'],
  ['d2862', '悠太', '今夜、全部', 'd2863'],
  ['d2863', '悠太', '聞きます', 'd2864'],
  ['d2864', '優奈', 'それなら、話します', 'd2865', { face: 'smile', char: true }],
];

const choiceNode = g.scenes.find(x => x.id === 'd122');
const expectedChoice = [
  { text: '「あの本の記録を調べたい」と言う', jump: 'd123', set: { ledger: 1 } },
  { text: '「園田さんに直接聞きたい」と言う', jump: 'd130', set: { ledger: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d122 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd618');
if (!tail || tail.name !== '優奈' || tail.text !== '初めて知りました' || tail.jump !== 'd137') {
  throw new Error(`d618 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d137').slice().sort().join(',') !== 'd2649,d618') {
  throw new Error(`d137 predecessors mismatch: ${JSON.stringify(predsOf('d137'))}`);
}
if (predsOf('d618').join(',') !== 'd1454') {
  throw new Error(`d618 predecessors mismatch: ${JSON.stringify(predsOf('d618'))}`);
}
if (!g.scenes.find(x => x.id === 'd2844')) throw new Error('d2844 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2845) throw new Error(`unexpected id >= d2845: ${n.id}`);
}
const checks = [
  ['d1906', '数字にしないで'],
  ['d1917', '隣で読みます'],
  ['d1918', '数字の向こうの'],
  ['d1927', '祖母を数字にも証人にもせず'],
  ['d1454', 'を破った。'],
  ['d2649', '声を記録の証拠にすることにも記録を声に隠すことにもしないための手だった'],
  ['d141', '全部、話します。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['未返却、ですね', '知りたかったのは', '断定すれば', '数字の向こうよ', '記録のまま', '人まで、隣で', 'それなら、話します', '罪の断定', '楽な答え', '台帳をそっと閉じた']) {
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
  const hits = { d2845: new Set(), d618: new Set(), d137: new Set() };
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
if (before.hits.d618.size === 0 || ![...before.hits.d618].every(s => s === 'ledger=1')) {
  throw new Error(`d618 states before mismatch: ${[...before.hits.d618]}`);
}
if (!before.hits.d137.has('ledger=0') || !before.hits.d137.has('ledger=1')) {
  throw new Error(`d137 states before mismatch: ${[...before.hits.d137]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd618').jump = 'd2845';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2865', name: '', text: '台帳の記録を読むことを、未返却という数字で祖母の罪を断定することにも、断定して知りたい気持ちを楽にする答えにもせず、彼女が自分の言葉で「祖母は、規則を破ったの。それは、数字の向こうよ」と言える知り方が俺の調べた手柄にされず、合流後の「全部、話します」が数字の断定の結果にもされず、数字の向こうの人まで隣で読むことが彼女の言葉で受け取られるよう、記録を罪の断定にも楽な答えにもしないための手だった。優奈さんは台帳をそっと閉じた。', jump: 'd137' });

const after = explore();
if (![...after.hits.d2845].every(s => s === 'ledger=1') || after.hits.d2845.size === 0) {
  throw new Error(`d2845 states mismatch: ${[...after.hits.d2845]}`);
}
if (!after.hits.d137.has('ledger=0') || !after.hits.d137.has('ledger=1')) {
  throw new Error(`d137 merge mismatch: ${[...after.hits.d137]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d137').slice().sort().join(',') !== 'd2649,d2865') {
  throw new Error(`d137 predecessors after edit mismatch: ${JSON.stringify(predsOf('d137'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2845-d2865 (${SCENE.length + 1} nodes), d618->d2845, merge d137; ends=${[...after.endsReached].join(',')}`);
