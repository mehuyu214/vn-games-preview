// W2 質的改善：優奈編 GOOD ルートに「妊娠後の言えない家系への不安と
// 栞の命名のすれ違いと和解」d1751-d1781 を挿入する
// 診断（2026-12-14 21:46 ラン、現行テキスト照合）：前ラン候補「優奈編 GOOD の
// d1497『言えない言葉を一人で直す夜は、もう終わっていた』から翌年の春 d264
// 『優奈は小さな娘を膝に抱き』へ跳び、妊娠の経過と娘の命名（栞、d270 の
// エンド文のみ）が描かれない」を現行テキストで再照合した。d1497 は絵本の修理を
// 二人で終えた場面で、その直後に d264「翌年の春」へ直行し、娘はすでに膝の上に
// いる。妊娠の経過を測る時間指標（検診）は現行テキストに 0 件で、言えなかった
// 言葉を何十年も直し続けた家系（d261）の優奈が、自分の子も言葉を本に隠す子に
// なるのではないかという不安は一度も描かれず、命名「栞」（d270「本の中で
// 迷子にならないための、小さな印」）も不安を経ないため軽い。d1497 の「一人で
// 直す夜は終わっていた」も、妊娠という新しい不安の前で揺らぐ場面がないため、
// 宣言のまま検証されていない。
// 対応：d1497 の直後・d264 の直前に、数か月後の夜の書庫の場面を挿入する。
// 検診の帰り、優奈は絵本を一人で直そうとする。悠太は「俺が直します。優奈は
// 休んで」と案じるが、優奈には修理という自分の役目を取り上げる言葉に聞こえ
// 「直すのは私の役目なの。取り上げないで」と小さく衝突し、「言えない家系なの。
// この子もそうなるかもって怖いの、少し」と不安を初めて口にする。悠太は謝って
// 「直すのは二人で。頁は俺が押さえる。言葉は優奈が選んでいい」と支え方を変え、
// 優奈は「名前、栞にしたいの。迷子にならないための印なの。戻れる場所を示す
// 印なの」と栞の意味を自分の言葉で選び、二人は絵本の頁を二人でつないで
// d264 の翌年の春へ接続する。d270 の命名の意味が、不安を声に出して越えた後の
// 選択として読めるようになる。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_yuna_good_pregnancy_shiori_d1751.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const SCENE = [
  ['d1751', '', '数か月後、閉館後の書庫。検診の帰り、優奈はお腹に手を当てたまま、修理台の絵本を一人で直していた。破れた頁は、まだ半分だけ閉じていた。', 'd1752', { bg: 'stacks', loc: '書庫', loctime: '数か月後・夜' }],
  ['d1752', '悠太', '優奈、まだ', 'd1753'],
  ['d1753', '悠太', '検診の日、なのに', 'd1754'],
  ['d1754', '優奈', 'あと少し、なの', 'd1755'],
  ['d1755', '優奈', 'この頁だけ、ね', 'd1756'],
  ['d1756', '悠太', '俺が、直します', 'd1757'],
  ['d1757', '悠太', '優奈は、休んで', 'd1758'],
  ['d1758', '優奈', '……直すのは、', 'd1759'],
  ['d1759', '優奈', '私の、役目なの', 'd1760'],
  ['d1760', '優奈', '取り上げないで', 'd1761'],
  ['d1761', '悠太', 'そんなつもりじゃ', 'd1762'],
  ['d1762', '優奈', '言えない家系、なの', 'd1763'],
  ['d1763', '優奈', '祖母も、私も', 'd1764'],
  ['d1764', '優奈', '言葉を、本に', 'd1765'],
  ['d1765', '優奈', '隠してきたの', 'd1766'],
  ['d1766', '優奈', 'この子も、そう', 'd1767'],
  ['d1767', '優奈', 'なるかもって、', 'd1768'],
  ['d1768', '優奈', '怖いの、少し', 'd1769'],
  ['d1769', '悠太', 'ごめん、優奈', 'd1770'],
  ['d1770', '悠太', '直すのは、二人で', 'd1771'],
  ['d1771', '悠太', '頁は、俺が押さえる', 'd1772'],
  ['d1772', '悠太', '言葉は、優奈が', 'd1773'],
  ['d1773', '悠太', '選んで、いい', 'd1774'],
  ['d1774', '優奈', '……じゃあ、名前', 'd1775'],
  ['d1775', '優奈', '栞に、したいの', 'd1776'],
  ['d1776', '優奈', '迷子に、ならない', 'd1777'],
  ['d1777', '優奈', 'ための、印なの', 'd1778'],
  ['d1778', '優奈', '戻れる場所を、', 'd1779'],
  ['d1779', '優奈', '示す、印なの', 'd1780'],
  ['d1780', '悠太', '栞、いい名前だ', 'd1781'],
  ['d1781', '', '二人は絵本を並んで開き、破れた頁を二人でつないだ。優奈はお腹にそっと手を当て、声に出して一頁を読んだ。言えない言葉は、もう一人のものではなかった。', 'd264'],
];

// 判定ゲート：d235（courage>=3）→ d236（GOOD）、else は d271（NORMAL）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1497（絵本の修理の完了、現行 jump=d264）と合流点 d264（翌年の春）
const a1 = g.scenes.find(x => x.id === 'd1497');
if (!a1 || a1.jump !== 'd264' || a1.branch || a1.choice || a1.end ||
    !(a1.text || '').includes('言えない言葉を一人で直す夜は、もう終わっていた')) {
  throw new Error(`d1497 mismatch: ${JSON.stringify(a1)}`);
}
const m1 = g.scenes.find(x => x.id === 'd264');
if (!m1 || m1.jump || m1.branch || m1.choice || m1.end ||
    !(m1.text || '').includes('翌年の春') || !(m1.text || '').includes('小さな娘を膝に抱き')) {
  throw new Error(`d264 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：家系の言葉 d261、命名の意味 d270、書庫の背景 d236
const d261 = g.scenes.find(x => x.id === 'd261');
if (!d261 || !(d261.text || '').includes('言えなかった言葉を何十年も直し続けた家系')) {
  throw new Error(`d261 mismatch: ${JSON.stringify(d261)}`);
}
const d270 = g.scenes.find(x => x.id === 'd270');
if (!d270 || !(d270.text || '').includes('娘の名前は栞。本の中で迷子にならないための、小さな印')) {
  throw new Error(`d270 mismatch: ${JSON.stringify(d270)}`);
}
const d236 = g.scenes.find(x => x.id === 'd236');
if (!d236 || d236.bg !== 'stacks') throw new Error(`d236 mismatch: ${JSON.stringify(d236)}`);
// 前提：現行テキストに「検診」は 0 件（妊娠経過の未対応確認）
if (g.scenes.some(n => (n.text || '').includes('検診'))) throw new Error('unexpected existing text: 検診');
// フラグ付き状態探索（end ノードで停止）：挿入点 d1497 への全到達状態が
// GOOD（d236 通過済み・d271 未通過）のみであること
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
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1497') {
    anchorHits++;
    if (!isGood || isNormal) throw new Error(`d1497 reached off GOOD route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: d1497=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1497').jump = 'd1751';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1497 -> d1751..d1781 -> d264 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
