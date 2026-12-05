// W2 セレナの11字行（e06・e16・e17・e22・e27・e35・e48・e51）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は60件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e06 はベルタ（face/char なし）、元の後続は jump=e298。
//   e16 は悠太（face/char なし）、元の後続は jump=e299。
//   e17 はベルタ（face/char なし）、元の後続は jump=e314。
//   e22 は悠太（face/char なし）、元の後続は jump=e315。
//   e27 はベルタ（face/char なし）、元の後続は jump=e320。
//   e35 はセレナ（face=surprise・char=true）、元の後続は jump=e321。
//   e48 は悠太（face/char なし）、元の後続は jump=e505。
//   e51 はセレナ（face=surprise・char=true）、元の後続は jump=e324。
// 方式は qa/edit_yuna11_d1032_d1038_d1045_d1071.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e06:5「使用人頭の」／e16:6「（間違えたの」／e17:7「判定、お嬢様は」／e22:6「慣用句です。」／
// e27:4「お茶をお」／e35:6「あら、先生。」／e48:6「ベルタさん、」／e51:4「なぜ、と」。
// 新規ノード e661〜e668（セレナ、既存の e 番号の最大値は 660）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e06_e16_e17_e22_e27_e35_e48_e51.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e06', 'e661', 5, '使用人頭の', 'ベルタです。'],
  ['serena', 'e16', 'e662', 6, '（間違えたの', 'に、自分で'],
  ['serena', 'e17', 'e663', 7, '判定、お嬢様は', 'たいそう'],
  ['serena', 'e22', 'e664', 6, '慣用句です。', 'まず『猫の'],
  ['serena', 'e27', 'e665', 4, 'お茶をお', '持ちしました。'],
  ['serena', 'e35', 'e666', 6, 'あら、先生。', 'いらしてた'],
  ['serena', 'e48', 'e667', 6, 'ベルタさん、', 'いつの間に'],
  ['serena', 'e51', 'e668', 4, 'なぜ、と', '聞きますのね。'],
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
console.log('OK: split e06/e16/e17/e22/e27/e35/e48/e51 -> e661..e668');
