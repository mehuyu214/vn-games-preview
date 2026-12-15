// W2 質的改善：凛編 序盤（フォルダ削除の指示直後、c977→選択肢 c18 の直前）に
// 「消せば従うだけ」という悠太の逃げへの小さなすれ違いと、聞くこと／
// 消すことの選び直し c1556-c1580 を挿入する
// 診断（2026-12-15 11:46 ラン、現行テキスト照合）：凛編レビュー E1 は
// 「告白後に物語的な対立・障害が皆無」、E2 は「逆転・誤解・すれ違いは
// 全編を通じて一度もない」と指摘する。現行テキストは生データ提出を
// 求める真壁の筋に置き換わっている。その序盤の山場候補として、図3の
// ずれに気づいた凛が「あのフォルダ、今すぐ消してちょうだい」
// （c482-c992）と頼み、悠太が聞き間違いかと確かめても「消して。今すぐ。
// なかったことにして、お願いだから、悠太」（c16-c1179）と重ね、悠太が
// 内心で「（短い。短すぎる。この人に、何か起きてる。絶対に、ただ事
// じゃない）」（c17-c977）と思った直後に、選択肢 c18「待ってください。
// 消す理由を聞かせて／言われた通り、フォルダを消す」へ直行していた。
// 消せば「指示に従っただけ」で楽になれるという悠太の逃げも、理由を
// 知らないまま消すことが凛に全部を背負わせることだというすれ違いも
// 描かれず、選択が好奇心か服従かに見えた。後の回収 c1397-c1415「あの
// 夜のログは、残してくれた。……あの記録が、私たちを守ったの」／
// c1403-c1421「あの夜、フォルダは消した。記録は、残らなかった。でも、
// あの夜から、始まったの」、c146-c149「あの夜……消さなかったの」も、
// 聞くことと消すことがどちらも彼女を一人にしない手だと選び直した
// 場面を経ないため根拠が薄かった（「従うだけ」「一人で背負わせ」
// 「一緒に背負って」「一人にしません」「私を信じて」は現行テキストに
// 0 件）。
// 対応：c977 の直後・選択肢 c18 の直前に同じ研究室の続きとして挿入
// する。悠太は「消せば、楽になれます。従うだけ、ですから」と逃げを
// 口にするが、凛は「それで、いいの。知らないでいてほしいの、
// あなたは」と巻き込まないための言葉で小さく衝突する。悠太は「でも、
// 消すのは俺の手です。一人で背負わせたく、ないです」と押し返し、凛は
// 「聞くなら、一緒に背負って。消すなら、私を信じてそばにいて」と
// 向き合い方を自分の言葉で選び直す。悠太は「どっちでも、一人に
// しません」と受け、凛の「……決めて、悠太」を受けて、地の文「聞く
// ことも、消すことも、凛さんを一人にしないための手だった」で選択肢
// c18 へ接続する。二つの選択肢が逃げを引っ込めた後の具体的な手として
// 読めるようになり、ask 側 c24「消す前に、理由を聞かせてください」も、
// delete 側 c19 の迷う指も地続きになる。
const fs = require('fs');
eval(fs.readFileSync('data.js', 'utf8').replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1556', '', '俺の指は、マウスの上で止まっていた。消せば、俺は指示に従っただけになる。凛さんの「お願いだから」は、俺を巻き込まないための言葉にも聞こえた。だが、消す手は俺の手だ。理由を知らないまま消すことは、彼女に全部を一人で背負わせることでもあった。', 'c1557'],
  ['c1557', '悠太', '……消せば、', 'c1558'],
  ['c1558', '悠太', '楽になれます', 'c1559'],
  ['c1559', '悠太', '従うだけ、', 'c1560'],
  ['c1560', '悠太', 'ですから', 'c1561'],
  ['c1561', '凛', 'それで、いいの', 'c1562'],
  ['c1562', '凛', '知らないでいて', 'c1563'],
  ['c1563', '凛', 'ほしいの、', 'c1564'],
  ['c1564', '凛', 'あなたは', 'c1565'],
  ['c1565', '悠太', 'でも、消すのは', 'c1566'],
  ['c1566', '悠太', '俺の手です', 'c1567'],
  ['c1567', '悠太', '一人で背負わせ', 'c1568'],
  ['c1568', '悠太', 'たく、ないです', 'c1569'],
  ['c1569', '凛', '……悠太', 'c1570'],
  ['c1570', '凛', '聞くなら、', 'c1571'],
  ['c1571', '凛', '一緒に背負って', 'c1572'],
  ['c1572', '凛', '消すなら、', 'c1573'],
  ['c1573', '凛', '私を信じて', 'c1574'],
  ['c1574', '凛', 'そばにいて', 'c1575'],
  ['c1575', '悠太', '分かりました', 'c1576'],
  ['c1576', '悠太', 'どっちでも、', 'c1577'],
  ['c1577', '悠太', '一人にしません', 'c1578'],
  ['c1578', '凛', '……決めて、', 'c1579'],
  ['c1579', '凛', '悠太', 'c1580'],
  ['c1580', '', '聞くことも、消すことも、凛さんを一人にしないための手だった。俺はマウスから一度手を離し、彼女の目を見た。', 'c18'],
];

// 判定ゲート：c228 stand → c229、GOOD c230 / NORMAL c270
const gate = g.scenes.find(x => x.id === 'c228');
if (!gate || !gate.branch || gate.branch.flag !== 'stand' || gate.branch.min !== 1 ||
    gate.branch.then !== 'c229' || gate.branch.else !== 'c270') {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate)}`);
}
const g229 = g.scenes.find(x => x.id === 'c229');
if (!g229 || !g229.branch || g229.branch.flag !== 'join' ||
    g229.branch.then !== 'c230' || g229.branch.else !== 'c270') {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(g229)}`);
}
// 挿入点：c977（ただ事じゃない））、現行 jump は c18、c18 の前任は c977 のみ
const p = g.scenes.find(x => x.id === 'c977');
if (!p || p.jump !== 'c18' || p.name !== '悠太' || !(p.text || '').includes('ただ事じゃない')) {
  throw new Error(`c977 mismatch: ${JSON.stringify(p)}`);
}
const preds = g.scenes.filter(n => n.jump === 'c18').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['c977'])) {
  throw new Error(`c18 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'c18');
if (!m1 || !m1.choice || m1.choice.length !== 2 ||
    m1.choice[0].jump !== 'c24' || m1.choice[1].jump !== 'c19') {
  throw new Error(`c18 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：削除の指示 c652、重ねる c16、お願い c509、ask 側 c24、
// delete 側 c19、回収 c147/c1398/c1404/c1415/c1421
const checks = [
  ['c652', '今すぐ消して'], ['c16', '消して。今すぐ。'], ['c509', 'お願いだから、'],
  ['c24', '消す前に、理由を'], ['c19', 'フォルダは音もなく消えた'],
  ['c147', '消さなかったの'], ['c1398', '残してくれた'], ['c1404', 'フォルダは消した'],
  ['c1415', '私たちを守ったの'], ['c1421', '始まったの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['従うだけ', '一人で背負わせ', '一緒に背負って', '一人にしません', '私を信じて', '知らないでいて']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c977 への全到達状態が
// 判定ゲートの前（c230・c270 とも未通過）であること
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
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c977') {
    anchorHits++;
    if (isGood || isNormal) throw new Error(`c977 reached past gate: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: c977=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c977').jump = 'c1556';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c977 -> c1556..c1580 -> c18 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
