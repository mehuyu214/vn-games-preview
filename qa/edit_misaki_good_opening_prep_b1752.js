// W2 質的改善：美咲編 GOOD ルートに「開店準備と体調のすれ違いと和解」
// b1752-b1775 を挿入する
// 診断（2026-12-14 19:46 ラン、現行テキスト照合）：レビュー残項目
// C4（妊娠経過を測る時間指標が皆無：検診・通院・つわり・体調の描写ゼロ）、
// C5（開店までの過程が省略：店舗準備・段取りが描かれない）、
// E1／D5（告白後に物語的な対立が皆無・美咲の葛藤が即解消され平たい）を
// 現行テキストで再照合した。開店当日自体は b282 以降で描かれるようになり、
// 開店計画を一人で決めた悠太への小さな衝突も b1483-b1505 にある。しかし
// 計画書の次ページを開く b1531 から「一年後」の開店 b282 へ直行しており、
// その一年の開店準備と妊娠の経過（検診・仕込み・段取り）は一切描かれず、
// 「検診」「仕込み」の語は現行テキストに 0 件。体調を案じる悠太と店を急ぐ
// 美咲のすれ違いもないまま、b282「美咲さんのお腹は、看板の字と同じくらい、
// 確かな存在感でそこにあった」と b283「お腹、大きくなってきたね」へ跳ぶ。
// 対応：b1531 の直後・b282 の直前に、数か月後の開店準備の朝の場面を挿入する。
// 検診で「順調ですよ」と言われたお腹を撫でながら、美咲は卵焼きの試作を
// 立ちっぱなしで繰り返す。悠太は「開店、少し遅らせてもいいんですよ」と
// 案じるが、美咲には「待つのは卒業」「もう待たない」と決めた自分への
// 後戻りに聞こえ「遅らせたくないの。待つのは、もう終わりにしたの」と
// 小さく衝突する。悠太は謝って支え方を変え「仕込みは俺が。味見と献立は、
// 座って決めて」と役割を分け、美咲は「頼むね。パパの仕込みで開店」と受けて
// 二人で段取りを書き直し、一年後の開店 b282 へ接続する。開店の朝の
// 「なんとかなったね」b935 は、急がず止まらずに迎えた一年の言葉として
// 読めるようになる。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_misaki_good_opening_prep_b1752.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const SCENE = [
  ['b1752', '', '数か月後。契約した小さな店の内装は進み、美咲は朝から卵焼きの試作を繰り返していた。昨日の検診で『順調ですよ』と言われたお腹を、時々そっと撫でながら。', 'b1753', { bg: 'store', loc: '朝ごはんの店・店内', loctime: '数か月後・朝' }],
  ['b1753', '悠太', '美咲さん、', 'b1754'],
  ['b1754', '悠太', '座ってください。', 'b1755'],
  ['b1755', '悠太', 'もう三回目ですよ', 'b1756'],
  ['b1756', '美咲', 'あと一回だけ。', 'b1757'],
  ['b1757', '美咲', '開店まで、', 'b1758'],
  ['b1758', '美咲', 'もう少しなの。', 'b1759'],
  ['b1759', '悠太', '開店、少し', 'b1760'],
  ['b1760', '悠太', '遅らせても、', 'b1761'],
  ['b1761', '悠太', 'いいんですよ。', 'b1762'],
  ['b1762', '美咲', '……遅らせたく', 'b1763'],
  ['b1763', '美咲', 'ないの。待つのは', 'b1764'],
  ['b1764', '美咲', 'もう終わりに', 'b1765'],
  ['b1765', '美咲', 'したの、私。', 'b1766'],
  ['b1766', '悠太', '……ごめんなさい', 'b1767'],
  ['b1767', '悠太', '止めるつもりじゃ', 'b1768'],
  ['b1768', '悠太', 'なかったんです。', 'b1769'],
  ['b1769', '悠太', '仕込みは俺が。', 'b1770'],
  ['b1770', '悠太', '味見と献立は、', 'b1771'],
  ['b1771', '悠太', '座って決めて。', 'b1772'],
  ['b1772', '美咲', '……じゃあ、', 'b1773'],
  ['b1773', '美咲', '頼むね。パパの', 'b1774'],
  ['b1774', '美咲', '仕込みで開店。', 'b1775'],
  ['b1775', '', '二人は開店までの朝の段取りを、二人の字で書き直した。店も、この子も、急がず、でも止まらずに迎えるために。', 'b282'],
];

// 判定ゲート：s1/s2/s3 の組合せ分岐 b213-b217（b218=GOOD 側、b245=NORMAL 側）
for (const [id, flag, then, els] of [
  ['b213', 's1', 'b214', 'b216'],
  ['b214', 's2', 'b218', 'b215'],
  ['b215', 's3', 'b218', 'b245'],
  ['b216', 's2', 'b217', 'b245'],
  ['b217', 's3', 'b218', 'b245'],
]) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 b1531（計画書の次のページ、jump で b282 へ）と合流点 b282（一年後の開店）
const a1 = g.scenes.find(x => x.id === 'b1531');
if (!a1 || a1.jump !== 'b282' ||
    a1.text !== '美咲は頷いて、計画書の次のページを開いた。真夜中の先にある朝を、二人の字で書き始めた。') {
  throw new Error(`b1531 mismatch: ${JSON.stringify(a1)}`);
}
const m1 = g.scenes.find(x => x.id === 'b282');
if (!m1 || !(m1.text || '').includes('美咲さんのお腹は、看板の字と同じくらい') || m1.jump !== 'b1532') {
  throw new Error(`b282 mismatch: ${JSON.stringify(m1 && m1.text)}`);
}
// 前提：美咲の「待たない」軸（b388／b1412）と開店後のお腹の言及 b283
const p1 = g.scenes.find(x => x.id === 'b388');
if (!p1 || p1.name !== '美咲' || p1.text !== 'もう待たない。') {
  throw new Error(`b388 mismatch: ${JSON.stringify(p1)}`);
}
const p2 = g.scenes.find(x => x.id === 'b1412');
if (!p2 || p2.name !== '美咲' || p2.text !== '待つのは卒業') {
  throw new Error(`b1412 mismatch: ${JSON.stringify(p2)}`);
}
const p3 = g.scenes.find(x => x.id === 'b283');
if (!p3 || p3.name !== '美咲' || p3.text !== 'お腹、大きく') {
  throw new Error(`b283 mismatch: ${JSON.stringify(p3)}`);
}
// 前提：現行テキストに「検診」「仕込み」は 0 件（C4／C5 の未対応確認）
for (const w of ['検診', '仕込み']) {
  if (g.scenes.some(n => (n.text || '').includes(w))) throw new Error(`unexpected existing text: ${w}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1531 への全到達状態が
// GOOD（b218 通過済み・b245 未通過）のみであること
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
  if (id === 'b1531') {
    anchorHits++;
    if (!isGood || isNormal) throw new Error(`b1531 reached off GOOD route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1531=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1531').jump = 'b1752';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1531 -> b1752..b1775 -> b282 (24 new nodes, anchor hits ${anchorHits})`);
