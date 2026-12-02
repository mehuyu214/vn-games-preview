// W2 桜の14字行の次の8件（a228・a230・a235・a244・a250・a260・a262・a287）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura14.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は14字（21件：a228,a230,a235,a244,a250,a260,a262,a287,a296,a300,a304,a318,a335,a343,a348,a351,a356,a358,a359,a365,a367）。
//   凛の最長は14字（61件）、セレナの最長は14字（27件）、美咲・優奈は0件。15字超は全作品で0件。
// 方式は qa/edit_sakura14_a166_a182_a184_a188_a205_a212_a218_a221.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a573〜a580（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura14_a228_a230_a235_a244_a250_a260_a262_a287.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a228', 'a573', 9, '……いただきます。', 'あ、これは'],
  ['sakura', 'a230', 'a574', 9, '……濃い、ですね。', '大変、濃い'],
  ['sakura', 'a235', 'a575', 6, '守る役目は、', '今日で終わりだな'],
  ['sakura', 'a244', 'a576', 6, '（大事な話。', '心臓がうるさい）'],
  ['sakura', 'a250', 'a577', 9, 'ふふ。……じゃあ、', '証明して。'],
  ['sakura', 'a260', 'a578', 8, 'さくら、好きだ。', 'ずっと好きだ'],
  ['sakura', 'a262', 'a579', 10, 'ああ。二人の未来ごと', '、全部だ'],
  ['sakura', 'a287', 'a580', 7, '……あんたは、', 'それでいいのか'],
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
console.log('OK: split a228,a230,a235,a244,a250,a260,a262,a287 -> a573-a580');
