// W2 セレナの17字行（e190・e201・e202・e221・e231・e233・e244・e247）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena17.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は17字（11件：e190・e201・e202・e221・e231・e233・e244・e247・e260・e275・e277）。
//   桜16字、美咲12字、優奈12字、凛の最長は16字。
//   e190 はアラン、jump=e379。e201 はセレナ、face=shy・char=true、元の後続は e202。
//   e202 はベルタ、元の後続は e203。e221 はセレナ、face=confused・char=true、jump=e383。
//   e231 は悠太、元の後続は e232。e233 はベルタ、元の後続は e234。
//   e244 は悠太、元の後続は e245。e247 はセレナ、face=sad・char=true、元の後続は e248。
//   いずれも end なし。
// 方式は qa/edit_serena17_e138_e155_e163_e167_e176_e177_e181_e189.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e521〜e528（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena17_e190_e201_e202_e221_e231_e233_e244_e247.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e190', 'e521', 10, '嘘の婚約に、本気の目', 'だったからね、'],
  ['serena', 'e201', 'e522', 12, '……始まり、にしたいの。', 'わたしは。'],
  ['serena', 'e202', 'e523', 10, '判定、お邪魔でした。', '私は去ります。'],
  ['serena', 'e221', 'e524', 9, '馬の耳に読経、って', '言いますわよね、'],
  ['serena', 'e231', 'e525', 12, 'よろしく、お願いします。', '判定の件。'],
  ['serena', 'e233', 'e526', 9, '判定、物足りない。', '実に物足りない。'],
  ['serena', 'e244', 'e527', 9, 'なぜ、俺の名前が。', '来る前から……？'],
  ['serena', 'e247', 'e528', 13, '先生、泣いておりますの？　', '大丈夫？'],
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
console.log('OK: split e190/e201/e202/e221/e231/e233/e244/e247 -> e521..e528');
