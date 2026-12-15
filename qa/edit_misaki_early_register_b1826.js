// W2 質的改善：美咲編 序盤（相沢の来店直後、b1268→選択肢 b35 の直前）に
// 「レジ、代わって」と任された悠太の追いたい衝動への小さなすれ違いと、
// 追うこと／残ることの選び直し b1826-b1854 を挿入する
// 診断（2026-12-15 10:46 ラン、現行テキスト照合）：美咲編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは相沢と五年前の傘の
// 筋に置き換わっている。その序盤の山場候補として、相沢の言葉に顔を
// 真っ白にした美咲が「レジ、代わって。お願い、すぐ戻るから。……
// お願い、聞いて」（b925-b749）と悠太にレジを任せてバックヤードへ
// 消え、相沢が「彼女のペースで、どうぞ」（b700/b1310）と待ち、藤井が
// 「熱々のやつ」（b1268）とコーヒーを頼んだ直後に、選択肢 b35
// 「バックヤードへ、美咲の様子を見に行く／レジを守って、客の相手を
// する」へ直行していた。任されたレジを放り出して追うことへの葛藤も、
// 追いたい衝動が心配だけでなく知りたいという自分のためでもあることへの
// すれ違いも描かれず、選択がただの移動先の指定に見えた。後の回収
// b1589-b1595「あの日、バックヤードへ来てくれた。一人じゃ、なかった」／
// b1596-b1601「あの日、レジを守ってくれた。店を、私の帰る場所を」、
// NORMAL 側 b1639-b1646「あの時、一歩だけ、踏み出してくれたね」／
// b1679-b1683「あの日は、レジを守った」も、追うことと残ることが
// どちらも彼女を一人にしない手だと選び直した場面を経ないため根拠が
// 薄かった（「放り出して」「一人にしないため」「任されたのに」
// 「追いたくて」「帰る場所を守る」「代わって、って」は現行テキストに
// 0 件）。
// 対応：b1268 の直後・選択肢 b35 の直前に同じレジ前の続きとして挿入
// する。藤井に「気になるなら行ってきな」と背中を押されるが、悠太は
// 「レジ、代わってって言われて」と任された約束に引っかかる。藤井は
// 「心配なだけじゃない顔だぜ」と小さく衝突し、悠太は「追いたくて、
// 知りたくて。自分のため、かもしれません」と衝動の正体を認める。
// 相沢は「待つことも、支えることです。私は、待たせてください」と
// 五年待った者として受け、悠太は「追うなら、一人にしないため。
// 残るなら、帰る場所を守るために」と支え方を選び直す。藤井の
// 「おう、決めな」を受け、地の文「追うことも、残ることも、美咲さんを
// 一人にしないための手だった」で選択肢 b35 へ接続する。二つの選択肢が
// 衝動を引っ込めた後の具体的な手として読めるようになり、go 側 b36 の
// 震える背中も、stay 側 b42 相沢の「彼女は……」も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b1826', '', '藤井さんのコーヒーを淹れながら、俺の目はバックヤードのドアへ何度も向いていた。美咲さんは「レジ、代わって」と言って消えた。任されたレジを放り出して追うのは、彼女との約束を破ることだった。それでも、あの震えた背中が頭から離れなかった。', 'b1827'],
  ['b1827', '藤井', 'お兄ちゃん、', 'b1828'],
  ['b1828', '藤井', '気になるなら', 'b1829'],
  ['b1829', '藤井', '行ってきな', 'b1830'],
  ['b1830', '悠太', '……でも、', 'b1831'],
  ['b1831', '悠太', 'レジ、代わって', 'b1832'],
  ['b1832', '悠太', 'って言われて', 'b1833'],
  ['b1833', '藤井', '代わって、って', 'b1834'],
  ['b1834', '藤井', '言ってたな', 'b1835'],
  ['b1835', '藤井', 'でもよ、', 'b1836'],
  ['b1836', '藤井', '心配なだけじゃ', 'b1837'],
  ['b1837', '藤井', 'ない顔だぜ', 'b1838'],
  ['b1838', '悠太', '……追いたくて', 'b1839'],
  ['b1839', '悠太', '知りたくて', 'b1840'],
  ['b1840', '悠太', '自分のため、', 'b1841'],
  ['b1841', '悠太', 'かもしれません', 'b1842'],
  ['b1842', '相沢', '……待つことも、', 'b1843'],
  ['b1843', '相沢', '支えることです', 'b1844'],
  ['b1844', '相沢', '私は、待たせて', 'b1845'],
  ['b1845', '相沢', 'ください', 'b1846'],
  ['b1846', '悠太', '相沢さん……', 'b1847'],
  ['b1847', '悠太', '分かりました', 'b1848'],
  ['b1848', '悠太', '追うなら、', 'b1849'],
  ['b1849', '悠太', '一人にしないため', 'b1850'],
  ['b1850', '悠太', '残るなら、', 'b1851'],
  ['b1851', '悠太', '帰る場所を守る', 'b1852'],
  ['b1852', '悠太', 'ために', 'b1853'],
  ['b1853', '藤井', 'おう、決めな', 'b1854'],
  ['b1854', '', '追うことも、残ることも、美咲さんを一人にしないための手だった。俺は、どちらかを選ばなければならなかった。', 'b35'],
];

// 判定ゲート：b213 s1 → b214/b216、GOOD b218 / NORMAL b245
const gate = g.scenes.find(x => x.id === 'b213');
if (!gate || !gate.branch || gate.branch.flag !== 's1' || gate.branch.min !== 1 ||
    gate.branch.then !== 'b214' || gate.branch.else !== 'b216') {
  throw new Error(`b213 branch mismatch: ${JSON.stringify(gate)}`);
}
const g214 = g.scenes.find(x => x.id === 'b214');
if (!g214 || !g214.branch || g214.branch.then !== 'b218' || g214.branch.else !== 'b215') {
  throw new Error(`b214 branch mismatch: ${JSON.stringify(g214)}`);
}
// 挿入点：b1268（熱々のやつ）、現行 jump は b35、b35 の前任は b1268 のみ
const p = g.scenes.find(x => x.id === 'b1268');
if (!p || p.jump !== 'b35' || p.name !== '藤井' || !(p.text || '').includes('熱々のやつ')) {
  throw new Error(`b1268 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'b35').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b1268'])) {
  throw new Error(`b35 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b35');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'b36' || m1.choice[1].jump !== 'b42') {
  throw new Error(`b35 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：レジを任せる b925、お願い b749、相沢の待ち b700、go 側 b36、
// stay 側 b42、回収 b1590/b1596/b1599/b1640/b1679
const checks = [
  ['b925', 'レジ、代わって'], ['b749', 'お願い、聞いて'], ['b700', '彼女のペースで'],
  ['b36', 'バックヤード'], ['b42', '彼女は'],
  ['b1590', 'バックヤードへ'], ['b1596', 'レジを'], ['b1599', '帰る場所を'],
  ['b1640', '踏み出して'], ['b1679', 'あの日は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['放り出して', '一人にしないため', '任されたのに', '追いたくて', '帰る場所を守る', '代わって、って']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1268 への全到達状態が
// 判定ゲートの前（b218・b245 とも未通過）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false, false]];
let anchorHits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1268') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`b1268 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1268=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1268').jump = 'b1826';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1268 -> b1826..b1854 -> b35 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
