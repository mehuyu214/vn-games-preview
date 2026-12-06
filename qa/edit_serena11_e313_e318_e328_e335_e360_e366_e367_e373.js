// W2 セレナの11字行（e313・e318・e328・e335・e360・e366・e367・e373）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は20件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e313 は悠太（face/char なし）、元の後続は jump=e13。
//   e318 はセレナ（face=laugh・char=true）、元の後続は jump=e26。
//   e328 は悠太（face/char なし）、元の後続は jump=e67。
//   e335 はセレナ（face=serious・char=true）、元の後続は jump=e110。
//   e360 はセレナ（face=serious・char=true）、元の後続は jump=e108。
//   e366 はアラン（face/char なし）、元の後続は jump=e131。
//   e367 は悠太（face/char なし）、元の後続は jump=e138。
//   e373 は悠太（face/char なし）、元の後続は jump=e160。
// 方式は qa/edit_serena11_e292_e293_e297_e298_e299_e306_e311_e312.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e313:5「がお上手で」／e318:5「ありがとう」／e328:5「い何を確認」／e335:7「聞いてください」／
// e360:5「庭まで来て」／e366:6「のどこが好き」／e367:5「許じゃない」／e373:6「試されていた」。
// 新規ノード e701〜e708（セレナ、既存の e 番号の最大値は 700）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e313_e318_e328_e335_e360_e366_e367_e373.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e313', 'e701', 5, 'がお上手で', '驚きました。'],
  ['serena', 'e318', 'e702', 5, 'ありがとう', 'ございます。'],
  ['serena', 'e328', 'e703', 5, 'い何を確認', 'するんです？'],
  ['serena', 'e335', 'e704', 7, '聞いてください', '、先生。'],
  ['serena', 'e360', 'e705', 5, '庭まで来て', 'くださいな。'],
  ['serena', 'e366', 'e706', 6, 'のどこが好き', 'なんだい？'],
  ['serena', 'e367', 'e707', 5, '許じゃない', 'と思います。'],
  ['serena', 'e373', 'e708', 6, '試されていた', 'んですか？'],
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
console.log('OK: split e313/e318/e328/e335/e360/e366/e367/e373 -> e701..e708');
