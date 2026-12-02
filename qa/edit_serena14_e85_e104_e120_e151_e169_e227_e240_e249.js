// W2 セレナの14字行先頭8件（e85・e104・e120・e151・e169・e227・e240・e249）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena14.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は14字（19件：e85,e104,e120,e151,e169,e227,e240,e249,e322,e326,e337,e344,e384,e415,e417,e419,e426,e432,e434）。
//   桜の最長は13字、凛の最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   e85 はベルタ（face/char なし）、元の後続は jump=e329。
//   e104 はアラン（face/char なし）、元の後続は jump=e359。
//   e120 はベルタ（face/char なし）、元の後続は jump=e472。
//   e151 はセレナ（face=shy・char=true を後半へ継承）、元の後続は jump=e370。
//   e169 はセレナ（face=laugh・char=true を後半へ継承）、元の後続は jump=e374。
//   e227 は悠太（face/char なし）、元の後続は jump=e385。
//   e240 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e386。
//   e249 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e389。
// 方式は qa/edit_serena14_e21_e23_e24_e34_e44_e52_e83_e84.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e570〜e577（セレナ、既存の e 番号の最大値は 569）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena14_e85_e104_e120_e151_e169_e227_e240_e249.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e85', 'e570', 8, '私の判定に誤差は', 'ありません。'],
  ['serena', 'e104', 'e571', 9, '候補筆頭、と言って', 'ほしいな。'],
  ['serena', 'e120', 'e572', 9, '判定、これは面白く', 'なります。'],
  ['serena', 'e151', 'e573', 6, '……心臓が、', 'うるさいですわ。'],
  ['serena', 'e169', 'e574', 8, '判定は、ベルタの', '専売ですわ。'],
  ['serena', 'e227', 'e575', 7, '明日、嘘なしで', '向き合います。'],
  ['serena', 'e240', 'e576', 8, 'この鍵は、先生の', 'ものですわ。'],
  ['serena', 'e249', 'e577', 8, '運命、って言葉は', '嫌いですわ。'],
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
console.log('OK: split e85/e104/e120/e151/e169/e227/e240/e249 -> e570..e577');
