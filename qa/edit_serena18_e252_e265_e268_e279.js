// W2 セレナの18字行（e252・e265・e268・e279）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（4件：e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e252 はセレナ（face=love・char）、元の後続は e253。
//   e265 は悠太、元の後続は e266。e268 は悠太、元の後続は e269。
//   e279 は悠太、元の後続は e280。
// 方式は qa/edit_serena18_e203_e209_e213_e215_e223_e225_e230_e239.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e501〜e504（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e252_e265_e268_e279.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e252', 'e501', 8, 'わたしもですわ。', '審査抜きで、心から。'],
  ['serena', 'e265', 'e502', 13, '（判定、今日も通常運転だ。', '安心する）'],
  ['serena', 'e268', 'e503', 7, '子どもの、ね。', '一生現役で頑張ります。'],
  ['serena', 'e279', 'e504', 10, '（最後は、正しい日本', '語だったな……）'],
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
console.log('OK: split e252/e265/e268/e279 -> e501..e504');
