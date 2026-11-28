// W2 セレナの20字行8件（e206・e220・e221・e222・e227・e240・e243・e248）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e206_e220_e221_e222_e227_e240_e243_e248.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（15件：e206・e220・e221・e222・e227・e240・e243・e248・e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。
//   e206 はセレナ、後続 e207。「……もう一度、言って。」（11字）で分割。face=love・char=true を後半へ継承。
//   e220 は悠太、後続 e221。「セレナさん、こんな時間に。」（13字）で分割。
//   e221 はセレナ、後続 e222。「馬の耳に読経、って言いますわよね、」（17字）で分割。face=confused・char=true を後半へ継承。
//   e222 は悠太、後続 e223。「念仏、です。」（6字）で分割。
//   e227 は悠太、後続 e228。「明日、嘘なしで向き合います。」（14字）で分割。
//   e240 はセレナ、後続 e241。「この鍵は、先生のものですわ。」（14字）で分割。face=smile・char=true を後半へ継承。
//   e243 はセレナ、後続 e244。「宛名が、先生の名前ですわ……。」（15字）で分割。face=surprise・char=true を後半へ継承。
//   e248 は悠太、後続 e249。「思い出したんです。」（9字）で分割。
// 方式は qa/edit_serena20_e159_e169_e179_e183_e185_e187_e190_e205.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e381〜e388（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e206_e220_e221_e222_e227_e240_e243_e248.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e206', 'e381', 11, '……もう一度、言って。', 'お願い、もう一度。'],
  ['serena', 'e220', 'e382', 13, 'セレナさん、こんな時間に。', 'どうしました。'],
  ['serena', 'e221', 'e383', 17, '馬の耳に読経、って言いますわよね、', '先生。'],
  ['serena', 'e222', 'e384', 6, '念仏、です。', '……最後の夜まで演技ですか。'],
  ['serena', 'e227', 'e385', 14, '明日、嘘なしで向き合います。', '約束します。'],
  ['serena', 'e240', 'e386', 14, 'この鍵は、先生のものですわ。', '受け取って。'],
  ['serena', 'e243', 'e387', 15, '宛名が、先生の名前ですわ……。', 'どうして。'],
  ['serena', 'e248', 'e388', 9, '思い出したんです。', '全部。あの日の約束も。'],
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
console.log('OK: split e206->e381, e220->e382, e221->e383, e222->e384, e227->e385, e240->e386, e243->e387, e248->e388');
