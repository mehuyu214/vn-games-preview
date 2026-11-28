// W2 セレナの20字行8件（e159・e169・e179・e183・e185・e187・e190・e205）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e159_e169_e179_e183_e185_e187_e190_e205.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（23件：e159・e169・e179・e183・e185・e187・e190・e205・e206・e220・e221・e222・e227・e240・e243・e248・e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。
//   e159 は悠太、後続 e160。「審査って……俺が、」（9字）で分割。
//   e169 はセレナ、後続 e170。「判定は、ベルタの専売ですわ。」（14字）で分割。face=laugh・char=true を後半へ継承。
//   e179 は悠太、後続 e180。「……授業を続けましょう。」（12字）で分割。
//   e183 はグレゴリー、jump=e184。「では、満了日にまた。」（10字）で分割。
//   e185 はアラン、後続 e186。「期限切れは近いよ、婚約者くん。」（15字）で分割。
//   e187 はアラン、後続 e188。「僕はセレナの幸せに本気だ。」（13字）で分割。
//   e190 はアラン、後続 e191。「嘘の婚約に、本気の目だったからね、」（17字）で分割。
//   e205 は悠太、後続 e206。「セレナ。俺は、あなたが好きです。」（16字）で分割。
// 方式は qa/edit_serena20_e127_e130_e137_e141_e142_e151_e152_e153.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e373〜e380（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e159_e169_e179_e183_e185_e187_e190_e205.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e159', 'e373', 9, '審査って……俺が、', '試されていたんですか？'],
  ['serena', 'e169', 'e374', 14, '判定は、ベルタの専売ですわ。', '真似は駄目。'],
  ['serena', 'e179', 'e375', 12, '……授業を続けましょう。', 'それが仕事です。'],
  ['serena', 'e183', 'e376', 10, 'では、満了日にまた。', 'お二人とも、どうか。'],
  ['serena', 'e185', 'e377', 15, '期限切れは近いよ、婚約者くん。', '焦らない？'],
  ['serena', 'e187', 'e378', 13, '僕はセレナの幸せに本気だ。', 'それだけだよ。'],
  ['serena', 'e190', 'e379', 17, '嘘の婚約に、本気の目だったからね、', '君は。'],
  ['serena', 'e205', 'e380', 16, 'セレナ。俺は、あなたが好きです。', '本気で。'],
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
console.log('OK: split e159->e373, e169->e374, e179->e375, e183->e376, e185->e377, e187->e378, e190->e379, e205->e380');
