// W2 セレナの10字行先頭8件（e110・e112・e121・e123・e131・e133・e138・e139）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（65件）。他作品は前ラン（08:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e110 は悠太（face/char なし）、元の後続は jump=e470。
//   e112 は悠太（face/char なし）、元の後続は jump=e510。
//   e121 は悠太（face/char なし）、元の後続は jump=e473。
//   e123 はセレナ（face=sad・char=true を後半へ継承）、元の後続は jump=e364。
//   e131 は悠太（face/char なし）、元の後続は jump=e550。
//   e133 はベルタ（face/char なし）、元の後続は jump=e512。
//   e138 はセレナ（face=love・char=true を後半へ継承）、元の後続は jump=e513。
//   e139 はアラン（face/char なし）、元の後続は jump=e427。
// 方式は qa/edit_serena10_e66_e72_e78_e94_e95_e97_e100_e109.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e110:5「何ですか、」／e112:5「……はい？」／e121:7「（ベルタさん、」／e123:4「……そう」／
// e131:6「嘘のつけない」／e133:3「判定、」／e138:5「先生……。」／e139:2「お、」。
// 新規ノード e737〜e744（セレナ、既存の e 番号の最大値は 736）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e110_e112_e121_e123_e131_e133_e138_e139.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e110', 'e737', 5, '何ですか、', '改まって。'],
  ['serena', 'e112', 'e738', 5, '……はい？', '　婚約者、'],
  ['serena', 'e121', 'e739', 7, '（ベルタさん、', '完全に'],
  ['serena', 'e123', 'e740', 4, '……そう', 'ですわよね。'],
  ['serena', 'e131', 'e741', 6, '嘘のつけない', 'ところ、'],
  ['serena', 'e133', 'e742', 3, '判定、', '今のは嘘です。'],
  ['serena', 'e138', 'e743', 5, '先生……。', '今の言葉、'],
  ['serena', 'e139', 'e744', 2, 'お、', '言うじゃないか。'],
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
console.log('OK: split e110/e112/e121/e123/e131/e133/e138/e139 -> e737..e744');
