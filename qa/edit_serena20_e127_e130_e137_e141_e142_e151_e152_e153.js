// W2 セレナの20字行8件（e127・e130・e137・e141・e142・e151・e152・e153）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e127_e130_e137_e141_e142_e151_e152_e153.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（31件：e127・e130・e137・e141・e142・e151・e152・e153・e159・e169・e179・e183・e185・e187・e190・e205・e206・e220・e221・e222・e227・e240・e243・e248・e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。
//   e127 はセレナ、後続 e128。「先生！　ありがとうございますわ、」（16字）で分割。face=laugh・char=true を後半へ継承。
//   e130 はアラン、後続 e131。「婚約者くん、セレナ」（9字）で分割。
//   e137 は悠太、後続 e138。「身分は、気持ちの免」（9字）で分割。
//   e141 はベルタ、後続 e142。「判定、だいぶ婚約者らしくな」（13字）で分割。
//   e142 はセレナ、後続 e143。「らしく、じゃ困りますわ。」（12字）で分割。face=shy・char=true を後半へ継承。
//   e151 はセレナ、jump=e157。「……心臓が、うるさいですわ。」（14字）で分割。face=shy・char=true を後半へ継承。
//   e152 は悠太、後続 e153。「はは、演技ですよ、演技。」（12字）で分割。
//   e153 はセレナ、後続 e154。「……そうですわよね、演技。」（13字）で分割。face=sad・char=true を後半へ継承。
// 方式は qa/edit_serena20_e94_e95_e104_e107_e117_e118_e122_e123.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e365〜e372（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e127_e130_e137_e141_e142_e151_e152_e153.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e127', 'e365', 16, '先生！　ありがとうございますわ、', '嬉しい！'],
  ['serena', 'e130', 'e366', 9, '婚約者くん、セレナ', 'のどこが好きなんだい？'],
  ['serena', 'e137', 'e367', 9, '身分は、気持ちの免', '許じゃないと思います。'],
  ['serena', 'e141', 'e368', 13, '判定、だいぶ婚約者らしくな', 'ってきました。'],
  ['serena', 'e142', 'e369', 12, 'らしく、じゃ困りますわ。', '本物らしく、ね。'],
  ['serena', 'e151', 'e370', 14, '……心臓が、うるさいですわ。', '静かにして。'],
  ['serena', 'e152', 'e371', 12, 'はは、演技ですよ、演技。', '上手いでしょう。'],
  ['serena', 'e153', 'e372', 13, '……そうですわよね、演技。', '分かってます。'],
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
console.log('OK: split e127->e365, e130->e366, e137->e367, e141->e368, e142->e369, e151->e370, e152->e371, e153->e372');
