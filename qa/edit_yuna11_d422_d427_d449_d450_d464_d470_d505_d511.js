// W2 優奈の11字行（d422・d427・d449・d450・d464・d470・d505・d511）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は76件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d422 は園田（face/char なし）、元の後続は jump=d960。
//   d427 は優奈（face=serious・char=true）、元の後続は jump=d689。
//   d449 は悠太（face/char なし）、元の後続は jump=d916。
//   d450 は悠太（face/char なし）、元の後続は jump=d97。
//   d464 は優奈（face=angry・char=true）、元の後続は jump=d47。
//   d470 は白鳥（face/char なし）、元の後続は jump=d100。
//   d505 は優奈（face=surprise・char=true）、元の後続は jump=d117。
//   d511 は悠太（face/char なし）、元の後続は jump=d253。
// 方式は qa/edit_yuna11_d206_d207_d225b_d227_d277_d352_d367_d388.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d422:5「あの日々が」／d427:5「　本の奥の」／d449:6「……優奈さん」／d450:6「その名前は、」／
// d464:4「ずっと、」／d470:4「目元が、」／d505:5「……なぜ、」／d511:5「俺は隣で、」。
// 新規ノード d1287〜d1294（優奈、既存の d 番号の最大値は 1286）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d422_d427_d449_d450_d464_d470_d505_d511.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd422', 'd1287', 5, 'あの日々が', 'あったから、'],
  ['yuna', 'd427', 'd1288', 5, '　本の奥の', 'ポケットに。'],
  ['yuna', 'd449', 'd1289', 6, '……優奈さん', 'の顔色が、'],
  ['yuna', 'd450', 'd1290', 6, 'その名前は、', 'やっぱり）'],
  ['yuna', 'd464', 'd1291', 4, 'ずっと、', '閉館後の書庫で'],
  ['yuna', 'd470', 'd1292', 4, '目元が、', 'よく似ています'],
  ['yuna', 'd505', 'd1293', 5, '……なぜ、', '今まで黙って'],
  ['yuna', 'd511', 'd1294', 5, '俺は隣で、', '見ていただけ'],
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
console.log('OK: split d422/d427/d449/d450/d464/d470/d505/d511 -> d1287..d1294');
