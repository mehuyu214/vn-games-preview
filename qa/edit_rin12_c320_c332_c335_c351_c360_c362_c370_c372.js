// W2 凛の12字行（c320・c332・c335・c351・c360・c362・c370・c372）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は45件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c320 は悠太（face/char なし）、元の後続は jump=c535。
//   c332 は凛（face=serious・char=true）、元の後続は jump=c582。
//   c335 は真壁（face/char なし）、元の後続は jump=c609。
//   c351 は凛（face=sad・char=true）、元の後続は jump=c586。
//   c360 は真壁（face/char なし）、元の後続は jump=c566。
//   c362 は凛（face=serious・char=true）、元の後続は jump=c567。
//   c370 は凛（face=serious・char=true）、元の後続は jump=c568。
//   c372 は真壁（face/char なし）、元の後続は jump=c615。
// 方式は qa/edit_rin12_c274_c278_c282_c294_c301_c303_c306_c310.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c320:5「この人に、」／c332:5「明日の朝、」／
// c335:7「本番で会おう、」／c351:4「バレれば」／c360:6「……じゃあ、」／
// c362:7「誤差は許さない」／c370:4「巻き込む」／c372:6「……いいよ、」）。
// 新規ノード c950〜c957（凛、既存の c 番号の最大値は 949）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c320_c332_c335_c351_c360_c362_c370_c372.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c320', 'c950', 5, 'この人に、', '何か起きてる。'],
  ['rin', 'c332', 'c951', 5, '明日の朝、', '元気に来なさい'],
  ['rin', 'c335', 'c952', 7, '本番で会おう、', '助手くん、'],
  ['rin', 'c351', 'c953', 4, 'バレれば', '助成金は打ち切り'],
  ['rin', 'c360', 'c954', 6, '……じゃあ、', '本番で会おう'],
  ['rin', 'c362', 'c955', 7, '誤差は許さない', 'わよ、悠太'],
  ['rin', 'c370', 'c956', 4, '巻き込む', 'わけにはいかない'],
  ['rin', 'c372', 'c957', 6, '……いいよ、', 'その正直さ、'],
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
console.log('OK: split c320/c332/c335/c351/c360/c362/c370/c372 -> c950..c957');
