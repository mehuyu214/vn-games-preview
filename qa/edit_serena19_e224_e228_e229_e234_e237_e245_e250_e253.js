// W2 セレナの19字行次8件（e224・e228・e229・e234・e237・e245・e250・e253）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e224_e228_e229_e234_e237_e245_e250_e253.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（17件：e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e224 はセレナ、元の後続 e225。「明日、わたくしは判定しますわ。」（15字）で分割。face=serious・char=true を後半へ継承。
//   e228 はセレナ、元の後続 e229。「約束、ですわね。」（8字）で分割。face=love・char=true を後半へ継承。
//   e229 はベルタ、元の後続 e230。「判定、その約束が鍵になります。」（15字）で分割。
//   e234 は悠太、元の jump=e235。「（何か、取り返し」（8字）で分割。
//   e237 はセレナ、元の後続 e238。「判定、ですわ。」（7字）で分割。face=love・char=true を後半へ継承。
//   e245 はベルタ、元の後続 e246。「判定、読めば分かります。」（12字）で分割。
//   e250 はセレナ、元の後続 e251。「でも、これは運命ですわね。」（13字）で分割。face=love・char=true を後半へ継承。
//   e253 はベルタ、元の後続 e254。「判定、館に春が来ました。」（12字）で分割。
// 方式は qa/edit_serena19_e188_e197_e207_e210_e211_e212_e214_e217.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e444〜e451（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e224_e228_e229_e234_e237_e245_e250_e253.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e224', 'e444', 15, '明日、わたくしは判定しますわ。', '覚悟を。'],
  ['serena', 'e228', 'e445', 8, '約束、ですわね。', '……信じますわ、先生。'],
  ['serena', 'e229', 'e446', 15, '判定、その約束が鍵になります。', 'きっと。'],
  ['serena', 'e234', 'e447', 8, '（何か、取り返し', 'のつかないような……）'],
  ['serena', 'e237', 'e448', 7, '判定、ですわ。', '先生は――合格、ですわ。'],
  ['serena', 'e245', 'e449', 12, '判定、読めば分かります。', 'お読みなさい。'],
  ['serena', 'e250', 'e450', 13, 'でも、これは運命ですわね。', '認めますわ。'],
  ['serena', 'e253', 'e451', 12, '判定、館に春が来ました。', 'お茶にします。'],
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
console.log('OK: split e224->e444, e228->e445, e229->e446, e234->e447, e237->e448, e245->e449, e250->e450, e253->e451');
