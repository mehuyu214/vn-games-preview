// W2 セレナの10字行先頭8件（e140・e144・e156・e160・e163・e167・e182・e183）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（57件）。他作品は前ラン（09:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e140 は悠太（face/char なし）、元の後続は jump=e428。
//   e144 は悠太（face/char なし）、元の後続は jump=e478。
//   e156 は悠太（face/char なし）、元の後続は jump=e483。
//   e160 はセレナ（face=sad・char=true を後半へ継承）、元の後続は jump=e537。
//   e163 はセレナ（face=shy・char=true を後半へ継承）、元の後続は jump=e515。
//   e167 は悠太（face/char なし）、元の後続は jump=e516。
//   e182 は悠太（face/char なし）、元の後続は jump=e487。
//   e183 はグレゴリー（face/char なし）、元の後続は jump=e376。
// 方式は qa/edit_serena10_e110_e112_e121_e123_e131_e133_e138_e139.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e140:6「（敵に気に入」／e144:6「アランさん、」／e156:4「（判定、」／e160:7「ごめんなさい、」／
// e163:6「全部、わざと」／e167:7「ベルタさんまで」／e182:5「（判定が、」／e183:6「では、満了日」。
// 新規ノード e745〜e752（セレナ、既存の e 番号の最大値は 744）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e140_e144_e156_e160_e163_e167_e182_e183.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e140', 'e745', 6, '（敵に気に入', 'られて、'],
  ['serena', 'e144', 'e746', 6, 'アランさん、', 'ずいぶん'],
  ['serena', 'e156', 'e747', 4, '（判定、', '当たってるの'],
  ['serena', 'e160', 'e748', 7, 'ごめんなさい、', '先生。'],
  ['serena', 'e163', 'e749', 6, '全部、わざと', 'ですわ。'],
  ['serena', 'e167', 'e750', 7, 'ベルタさんまで', '共犯だ'],
  ['serena', 'e182', 'e751', 5, '（判定が、', 'いちいち一'],
  ['serena', 'e183', 'e752', 6, 'では、満了日', 'にまた。'],
];

for (const [gid, id, newId, cut, first, second] of SPLITS) {
  const g = GAMES.find(x => x.id === gid);
  const idx = g.scenes.findIndex(n => n.id === id);
  if (idx < 0) throw new Error(`not found: ${id}`);
  const node = g.scenes[idx];
  if (node.text.slice(0, cut) !== first || node.text.slice(cut) !== second) throw new Error(`text mismatch: ${id}`);
  if (node.choices || node.branch) throw new Error(`not a plain node: ${id}`);
  if (g.scenes.some(n => n.id === newId)) throw new Error(`id collision: ${newId}`);
  const origJump = node.jump || null;
  const origEnd = !!node.end;
  const succ = origJump ? g.scenes.find(n => n.id === origJump) : g.scenes[idx + 1];
  if (!origEnd && !succ) throw new Error(`no successor: ${id}`);
  node.text = first;
  node.jump = newId;
  if (origEnd) delete node.end;
  const secondNode = { id: newId, name: node.name, text: second };
  if (node.face) secondNode.face = node.face;
  if (node.char) secondNode.char = node.char;
  if (node.r18) secondNode.r18 = node.r18;
  if (origEnd) secondNode.end = true;
  else secondNode.jump = succ.id;
  g.scenes.push(secondNode);
  console.log(`${id} -> ${newId} -> ${origEnd ? '(end)' : succ.id} (${[...first].length}+${[...second].length} chars)`);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: split e140/e144/e156/e160/e163/e167/e182/e183 -> e745..e752');
