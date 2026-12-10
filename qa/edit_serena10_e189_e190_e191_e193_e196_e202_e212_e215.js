// W2 セレナの10字行先頭8件（e189・e190・e191・e193・e196・e202・e212・e215）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（49件）。他作品は前ラン（10:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e189 は悠太（face/char なし）、元の後続は jump=e520。
//   e190 はアラン（face/char なし）、元の後続は jump=e521。
//   e191 はベルタ（face/char なし）、元の後続は jump=e488。
//   e193 はセレナ（face=shy・char=true を後半へ継承）、元の後続は jump=e489。
//   e196 は悠太（face/char なし）、元の後続は jump=e491。
//   e202 はベルタ（face/char なし）、元の後続は jump=e523。
//   e212 はセレナ（face=sad・char=true を後半へ継承）、元の後続は jump=e441。
//   e215 はセレナ（face=sad・char=true を後半へ継承）、元の後続は jump=e496。
// 方式は qa/edit_serena10_e140_e144_e156_e160_e163_e167_e182_e183.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e189:5「え、認める」／e190:6「嘘の婚約に、」／e191:6「判定、アラン」／e193:6「先生、今夜、」／
// e196:5「（ですわ、」／e202:6「判定、お邪魔」／e212:5「……そう、」／e215:4「部屋に、」。
// 新規ノード e753〜e760（セレナ、既存の e 番号の最大値は 752）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e189_e190_e191_e193_e196_e202_e212_e215.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e189', 'e753', 5, 'え、認める', 'んですか。'],
  ['serena', 'e190', 'e754', 6, '嘘の婚約に、', '本気の目'],
  ['serena', 'e191', 'e755', 6, '判定、アラン', 'は良い男'],
  ['serena', 'e193', 'e756', 6, '先生、今夜、', '庭で待っ'],
  ['serena', 'e196', 'e757', 5, '（ですわ、', 'が消えた…'],
  ['serena', 'e202', 'e758', 6, '判定、お邪魔', 'でした。'],
  ['serena', 'e212', 'e759', 5, '……そう、', 'ですわね。'],
  ['serena', 'e215', 'e760', 4, '部屋に、', '戻りますわ。'],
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
console.log('OK: split e189/e190/e191/e193/e196/e202/e212/e215 -> e753..e760');
