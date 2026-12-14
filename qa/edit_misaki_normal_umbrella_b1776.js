// W2 質的改善：美咲編 NORMAL ルートに「傘を戻す前の小さなすれ違いと
// 預かることの選び直し」b1776-b1800 を挿入する
// 診断（2026-12-15 00:46 ラン、現行テキスト照合）：前ラン候補
// 「美咲 NORMAL の傘を戻す場面（b254）で『もう預かるのをやめよう』と急ぐ
// 悠太と、待つことを守りたい美咲のすれ違い」に対応。現行 NORMAL は、
// 美咲が相沢に「傘は……まだ、預かってても、いいですか」（b247/b991/b692）
// と聞き、相沢が「ええ。また、雨の日に」（b248/b1257）と答えて去った後
// （b251）、美咲の「五年待って、何も言えなかった」（b252/b1153/b716）と
// 悠太の謝罪（b436/b862/b1457）を経て、直ちに b254「傘、バックヤードに
// 戻して。いつもの場所に、お願い。……また、預かるから」（b254/b1067/
// b616/b1396）へ直行する。悠太が善意から終わりを急いだことも、美咲が
// 預かり続けることを自分の意思で選び直したことも描かれず、三か月後の
// b257「傘は、彼女のロッカーの一番奥に、今も預かられている」と締めの
// b260「預かったままの傘」が、ただの惰性のように軽い。現行テキストに
// 「やめましょう」「なかったこと」は 0 件。
// 対応：悠太の謝罪の合流点 b1457 の直後・b254 の直前に、雨の入口の場面を
// 挿入する（bg store・loc「コンビニ・店内」・loctime「最後の雨の夜」）。
// 悠太は慰めのつもりで「もう、預かるの、やめましょう。返して、終わりに
// して」と急ぐが、美咲には五年を消す言葉に聞こえ「終わりって、誰が
// 決めたの？ 五年を、なかったことにしないで」と小さく衝突する。悠太は
// 「ごめんなさい。俺が楽になりたかった」と自分の逃げを認め、美咲は
// 「まだ、言えてない私の言葉なの」と本音を口にする。悠太は「預かる場所、
// 俺も覚えます。一緒に戻して、いいですか」と支え方を変え、美咲は
// 「……うん。ありがとう、悠太くん」と受けて b254 の依頼へ接続する。
// b254「また、預かるから」と b257／b260 の預かったままの傘が、二人で
// 選び直した待つこととして読めるようになる。NORMAL の距離（言えなかった
// 言葉、b260 のエンド）は変えない。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_misaki_normal_umbrella_b1776.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const SCENE = [
  ['b1776', '', 'タクシーの音が雨に消えた後も、美咲は傘を抱えたまま入口に立っていた。俺は、その背中を見ているだけの自分が、急に情けなくなった。', 'b1777', { bg: 'store', loc: 'コンビニ・店内', loctime: '最後の雨の夜' }],
  ['b1777', '悠太', 'もう、預かるの', 'b1778'],
  ['b1778', '悠太', 'やめましょう', 'b1779'],
  ['b1779', '美咲', '……やめる？', 'b1780'],
  ['b1780', '悠太', '返して、', 'b1781'],
  ['b1781', '悠太', '終わりにして', 'b1782'],
  ['b1782', '美咲', '終わりって、', 'b1783'],
  ['b1783', '美咲', '誰が決めたの？', 'b1784'],
  ['b1784', '悠太', 'え？', 'b1785'],
  ['b1785', '美咲', '五年を、', 'b1786'],
  ['b1786', '美咲', 'なかったことに', 'b1787'],
  ['b1787', '美咲', 'しないで', 'b1788'],
  ['b1788', '悠太', 'ごめんなさい', 'b1789'],
  ['b1789', '悠太', '俺が楽に', 'b1790'],
  ['b1790', '悠太', 'なりたかった', 'b1791'],
  ['b1791', '美咲', '……ううん', 'b1792'],
  ['b1792', '美咲', 'まだ、言えてない', 'b1793'],
  ['b1793', '美咲', '私の言葉なの', 'b1794'],
  ['b1794', '悠太', '預かる場所、', 'b1795'],
  ['b1795', '悠太', '俺も覚えます', 'b1796'],
  ['b1796', '悠太', '一緒に戻して、', 'b1797'],
  ['b1797', '悠太', 'いいですか', 'b1798'],
  ['b1798', '美咲', '……うん', 'b1799'],
  ['b1799', '美咲', 'ありがとう、', 'b1800'],
  ['b1800', '美咲', '悠太くん', 'b254'],
];

// 判定ゲート：b213-b217（s1/s2/s3 全て1で b218=GOOD、他は b245=NORMAL）
const gate = g.scenes.find(x => x.id === 'b215');
if (!gate || !gate.branch || gate.branch.flag !== 's3' || gate.branch.min !== 1 ||
    gate.branch.then !== 'b218' || gate.branch.else !== 'b245') {
  throw new Error(`b215 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点：謝罪の合流点 b1457（現行 jump は b254）と合流点 b254
const p1 = g.scenes.find(x => x.id === 'b1457');
if (!p1 || p1.jump !== 'b254' || !(p1.text || '').includes('固まってて')) {
  throw new Error(`b1457 mismatch: ${JSON.stringify(p1)}`);
}
const preds = g.scenes.filter(n => n.jump === 'b254').map(n => n.id).sort();
if (JSON.stringify(preds) !== JSON.stringify(['b1457'])) {
  throw new Error(`b254 predecessors mismatch: ${JSON.stringify(preds)}`);
}
const m1 = g.scenes.find(x => x.id === 'b254');
if (!m1 || m1.name !== '美咲' || !(m1.text || '').includes('傘、バックヤー')) {
  throw new Error(`b254 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：相沢の返答 b248、預かる宣言 b1396、反響先 b257／b260
const b248 = g.scenes.find(x => x.id === 'b248');
if (!b248 || !(b248.text || '').includes('ええ。また、')) {
  throw new Error(`b248 mismatch: ${JSON.stringify(b248)}`);
}
const b1396 = g.scenes.find(x => x.id === 'b1396');
if (!b1396 || !(b1396.text || '').includes('預かるから')) {
  throw new Error(`b1396 mismatch: ${JSON.stringify(b1396)}`);
}
const b257 = g.scenes.find(x => x.id === 'b257');
if (!b257 || !(b257.text || '').includes('預かられている')) {
  throw new Error(`b257 mismatch: ${JSON.stringify(b257)}`);
}
const b260 = g.scenes.find(x => x.id === 'b260');
if (!b260 || !(b260.text || '').includes('預かったままの傘')) {
  throw new Error(`b260 mismatch: ${JSON.stringify(b260)}`);
}
// 前提：現行テキストに「やめましょう」「なかったこと」は 0 件（急ぐ悠太の未対応確認）
if (g.scenes.some(n => (n.text || '').includes('やめましょう'))) throw new Error('unexpected existing text: やめましょう');
if (g.scenes.some(n => (n.text || '').includes('なかったこと'))) throw new Error('unexpected existing text: なかったこと');
// フラグ付き状態探索（end ノードで停止）：挿入点 b1457 への全到達状態が
// NORMAL（b245 通過済み・b218 未通過）のみであること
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
  if (id === 'b1457') {
    anchorHits++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: b1457=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1457').jump = 'b1776';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1457 -> b1776..b1800 -> b254 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
