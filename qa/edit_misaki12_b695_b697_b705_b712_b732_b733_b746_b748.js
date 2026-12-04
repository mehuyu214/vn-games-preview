// W2 美咲の12字行先頭8件（b695・b697・b705・b712・b732・b733・b746・b748）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は24件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b695 は美咲（face=ecstasy・r18=true）、元の後続は jump=b298。
//   b697 は相沢（face/char なし）、元の後続は jump=b53。
//   b705 は美咲（face=sad・char=true）、元の後続は jump=b69。
//   b712 は店長（face/char なし）、元の後続は jump=b160。
//   b732 は美咲（face=sad・char=true）、元の後続は jump=b385。
//   b733 は悠太（face/char なし）、元の後続は jump=b71。
//   b746 は藤井（face/char なし）、元の後続は jump=b46。
//   b748 は藤井（face/char なし）、元の後続は jump=b163。
// 方式は qa/edit_misaki12_b663_b670_b672_b676_b681_b683_b684_b694.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b695:6「悠太くん……」／b697:7「……本人では、」／
// b705:6「心の整理が、」／b712:7「それが、あんたの」／b732:7「いけないことが」／
// b733:7「先輩の沈黙を、」／b746:5「晴れの日は」／b748:6「今度ホテルに」）。
// 新規ノード b1210〜b1217（美咲、既存の b 番号の最大値は 1209）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b695_b697_b705_b712_b732_b733_b746_b748.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b695', 'b1210', 6, '悠太くん……', '大好き……！'],
  ['misaki', 'b697', 'b1211', 7, '……本人では、', 'ありません'],
  ['misaki', 'b705', 'b1212', 6, '心の整理が、', 'ついてなくて'],
  ['misaki', 'b712', 'b1213', 8, 'それが、あんたの', '強さだよ'],
  ['misaki', 'b732', 'b1214', 7, 'いけないことが', 'あって……'],
  ['misaki', 'b733', 'b1215', 7, '先輩の沈黙を、', '守る夜だ）'],
  ['misaki', 'b746', 'b1216', 5, '晴れの日は', 'どこにいるのさ'],
  ['misaki', 'b748', 'b1217', 6, '今度ホテルに', '送った時にね'],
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
console.log('OK: split b695/b697/b705/b712/b732/b733/b746/b748 -> b1210..b1217');
