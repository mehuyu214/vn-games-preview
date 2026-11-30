// W2 セレナの17字行（e260・e275・e277）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena17.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は17字（3件：e260・e275・e277）。これがセレナの17字行の残り全件。
//   桜16字、美咲12字、優奈12字、凛の最長は16字。
//   e260 は悠太、r18=true、元の後続は e261。e275 は悠太、元の後続は e276。
//   e277 は悠太、元の後続は e278。いずれも face/char なし、end なし。
// 方式は qa/edit_serena17_e190_e201_e202_e221_e231_e233_e244_e247.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e529〜e531（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena17_e260_e275_e277.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e260', 'e529', 9, 'セレナ、愛してる。', '一生、愛してる。'],
  ['serena', 'e275', 'e530', 10, '（違う。俺のせいだ。', '分かっている）'],
  ['serena', 'e277', 'e531', 8, 'セレナさん……。', '俺も、楽しかった。'],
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
console.log('OK: split e260/e275/e277 -> e529..e531');
