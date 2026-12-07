// W2 優奈の10字行（d358・d374・d418・d429・d434・d441・d444・d458）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（80件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は72件になる。
//   d358 は白鳥（face/char なし）、元の後続は jump=d644。
//   d374 は榊（face/char なし）、元の後続は jump=d740。
//   d418 は園田（face/char なし）、元の後続は jump=d912。
//   d429 は悠太（face/char なし）、元の後続は jump=d748。
//   d434 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d691。
//   d441 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d877。
//   d444 は悠太（face/char なし）、元の後続は jump=d58。
//   d458 は園田（face/char なし）、元の後続は jump=d967。
// 方式は qa/edit_yuna10_d259_d279_d280_d331_d342_d343_d354_d356.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d358:4「あの本の」／d374:5「壊れるのが」／d418:5「わしの人生」／d429:3「それは」／
// d434:5「待ったは、」／d441:5「祖母の言葉」／d444:7「修理の名目で、」／d458:4「若い人の」。
// 新規ノード d1395〜d1402（優奈、既存の d 番号の最大値は 1394）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d358_d374_d418_d429_d434_d441_d444_d458.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd358', 'd1395', 4, 'あの本の', 'ことだけは、'],
  ['yuna', 'd374', 'd1396', 5, '壊れるのが', '怖い、と。'],
  ['yuna', 'd418', 'd1397', 5, 'わしの人生', 'を変えた、'],
  ['yuna', 'd429', 'd1398', 3, 'それは', '分かりました。'],
  ['yuna', 'd434', 'd1399', 5, '待ったは、', '今日まで。'],
  ['yuna', 'd441', 'd1400', 5, '祖母の言葉', 'じゃなく、'],
  ['yuna', 'd444', 'd1401', 7, '修理の名目で、', 'ずっと'],
  ['yuna', 'd458', 'd1402', 4, '若い人の', '決意の顔は、'],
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
console.log('OK: split d358/d374/d418/d429/d434/d441/d444/d458 -> d1395..d1402');
