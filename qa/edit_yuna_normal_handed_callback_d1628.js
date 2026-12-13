// W2 質的改善：優奈編 NORMAL ルートに handed の回収分岐 d1628 を与える
// 診断（2026-12-13 12:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：優奈 handed/ledger/invite/plan、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング場面
// と接続できるものから」に対応。優奈編 handed（d29「分かりましたと本を
// 渡す（handed:1）／理由だけ教えてと食い下がる（handed:0）」）の回収
// d1525 は判定前（d1359→d1525→d203）で「あの信頼／あの真っ直ぐさが
// わたしをここまで連れてきた」と前向きに回収するのみで、エンディング
// では二度と回収されなかった。NORMAL ルートの別れの場面では優奈は
// 「届けるのは、祖母の言葉だけ」（d276-d1113）と嘆き、「わたしの言葉は、
// まだ製本中なんです」（d392-d870）と告げる。本は最初の日に渡された／
// 理由を聞いてもらえたのに、彼女自身の言葉だけはまだ渡せない、という
// 「渡す」の対比が NORMAL の「自分の言葉は届かない」結末と直接接続
// できる。handed=1（理由も聞かずに本を渡してくれた信頼の型）は「本は
// 渡してもらえたのに私の言葉はまだ渡せない」、handed=0（理由を聞いて
// くれた真っ直ぐさの型）は「理由は聞いてもらえたのに私の言葉はまだ
// 渡せない」として回収する。
// 対応：「まだ製本中なんです」d870 の直後・悠太の内心 d279 の直前に
// handed 回収を挿入する。handed>=1 なら「最初の日、理由も聞かずに本を
// 渡してくれたのに。私の言葉は、まだ渡せないの。」、else なら「最初の日、
// 理由を聞いてくれたのに。あの真っ直ぐさに、私の言葉は、まだ渡せない
// の。」と優奈自身の言葉で回収して d279 へ合流し、直後の悠太の内心
// 「（言いかけた何かを、彼女はそっと閉じた…）」と鏡合わせにする。
// 判定前の handed 回収 d1525（決断の直前）・together 回収 d1615
// （「隣にいる」の直後）・courage 回収 d1598（NORMAL 冒頭）とは場面を
// 分けた（こちらは「製本中」の告白の直後、別れの核心）。
// 判定条件・既存セーブ互換は不変（handed は d29 のみで設定され、
// NORMAL でも 0/1 両到達：NORMAL は d203 で plan 側を選ぶ型で、handed
// とは独立）。台詞ノードは9字以内（検証付き）。全員成人・合意ありは
// 維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_handed_callback_d1628.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1629', '優奈', '最初の日、', 'd1630'],
  ['d1630', '優奈', '理由も聞かずに', 'd1631'],
  ['d1631', '優奈', '本を渡して', 'd1632'],
  ['d1632', '優奈', 'くれたのに。', 'd1633'],
  ['d1633', '優奈', '私の言葉は、', 'd1634'],
  ['d1634', '優奈', 'まだ渡せないの。', 'd279'],
];
const ELSE = [
  ['d1635', '優奈', '最初の日、', 'd1636'],
  ['d1636', '優奈', '理由を聞いて', 'd1637'],
  ['d1637', '優奈', 'くれたのに。', 'd1638'],
  ['d1638', '優奈', 'あの真っ直ぐさに、', 'd1639'],
  ['d1639', '優奈', '私の言葉は、', 'd1640'],
  ['d1640', '優奈', 'まだ渡せないの。', 'd279'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d870（優奈「まだ製本中なんです」、jump で d279 へ）
const anchor = g.scenes.find(x => x.id === 'd870');
if (!anchor || anchor.jump !== 'd279' || anchor.name !== '優奈' ||
    anchor.text !== 'まだ製本中なんです') {
  throw new Error(`d870 mismatch: ${JSON.stringify(anchor)}`);
}
// 合流点 d279（悠太「（言いかけた」）
const merge = g.scenes.find(x => x.id === 'd279');
if (!merge || merge.name !== '悠太' || merge.text !== '（言いかけた') {
  throw new Error(`d279 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の handed 回収 d1525
const cb = g.scenes.find(x => x.id === 'd1525');
if (!cb || !cb.branch || cb.branch.flag !== 'handed' || cb.branch.min !== 1 ||
    cb.branch.then !== 'd1526' || cb.branch.else !== 'd1534') {
  throw new Error(`d1525 branch mismatch: ${JSON.stringify(cb)}`);
}
// handed の型前提を検証（d29 は両選択とも handed を明示代入、
// handed の設定箇所は d29 のみ）
const d29 = g.scenes.find(x => x.id === 'd29');
if (!d29 || d29.choice[0].set.handed !== 1 || d29.choice[1].set.handed !== 0) {
  throw new Error(`d29 set mismatch: ${JSON.stringify(d29 && d29.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'handed' in c.set && n.id !== 'd29') throw new Error(`unexpected handed setter: ${n.id}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1628')) throw new Error('id collision: d1628');

g.scenes.find(x => x.id === 'd870').jump = 'd1628';
g.scenes.push({ id: 'd1628', branch: { flag: 'handed', min: 1, then: 'd1629', else: 'd1635' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d870 -> d1628(branch handed>=1) -> d1629..d1634 / d1635..d1640 -> d279 (13 new nodes)');
