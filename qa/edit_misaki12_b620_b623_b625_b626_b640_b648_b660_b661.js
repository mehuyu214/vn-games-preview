// W2 美咲の12字行先頭8件（b620・b623・b625・b626・b640・b648・b660・b661）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は40件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b620 は藤井（face/char なし）、元の後続は jump=b441。
//   b623 は悠太（face/char なし）、元の後続は jump=b474。
//   b625 は悠太（face/char なし）、元の後続は jump=b394。
//   b626 は悠太（face/char なし）、元の後続は jump=b443。
//   b640 は美咲（face=sad・char なし）、元の後続は jump=b378。
//   b648 は悠太（face/char なし）、元の後続は jump=b123。
//   b660 は悠太（face/char なし）、元の後続は jump=b368。
//   b661 は藤井（face/char なし）、元の後続は jump=b315。
// 方式は qa/edit_misaki12_b557_b559_b562_b568_b578_b587_b616_b618.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b620:6「常連第一号は」／b623:4「解決する」／
// b625:6「入ってこない」／b626:7「それを言うのは」／b640:8「わたしに気づいて」／
// b648:7「前の店主から、」／b660:4「気になる」／b661:5「決め込まれ」）。
// 新規ノード b1194〜b1201（美咲、既存の b 番号の最大値は 1193）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b620_b623_b625_b626_b640_b648_b660_b661.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b620', 'b1194', 6, '常連第一号は', 'あたしだよ。'],
  ['misaki', 'b623', 'b1195', 4, '解決する', 'と思ってる人だ。'],
  ['misaki', 'b625', 'b1196', 6, '入ってこない', 'でください。'],
  ['misaki', 'b626', 'b1197', 7, 'それを言うのは', 'どうかと。'],
  ['misaki', 'b640', 'b1198', 8, 'わたしに気づいて', 'くれて。'],
  ['misaki', 'b648', 'b1199', 7, '前の店主から、', '今の店長へ'],
  ['misaki', 'b660', 'b1200', 4, '気になる', 'じゃないですか。'],
  ['misaki', 'b661', 'b1201', 5, '決め込まれ', 'ちゃってねえ。'],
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
console.log('OK: split b620/b623/b625/b626/b640/b648/b660/b661 -> b1194..b1201');
