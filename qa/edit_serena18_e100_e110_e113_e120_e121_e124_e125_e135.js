// W2 セレナの18字行（e100・e110・e113・e120・e121・e124・e125・e135）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（36件：e100・e110・e113・e120・e121・e124・e125・e135・e143・e144・e145・e148・e149・e150・e156・e161・e165・e166・e182・e191・e193・e195・e196・e200・e203・e209・e213・e215・e223・e225・e230・e239・e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e100 はアラン、元の後続は e101。e110 は悠太、元の後続は e111。
//   e113 は悠太、元の後続は e114。e120 はベルタ、元の後続は e121。
//   e121 は悠太、元の jump=e129。e124 はベルタ、元の後続は e125。
//   e125 はセレナ（face=smile・char）、元の後続は e126。e135 はセレナ（face=angry・char）、元の後続は e136。
// 方式は qa/edit_serena18_e33_e40_e45_e56_e68_e72_e80_e82.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e469〜e476（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e100_e110_e113_e120_e121_e124_e125_e135.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e100', 'e469', 10, 'やあ、家庭教師くん。', '噂は聞いてるよ。'],
  ['serena', 'e110', 'e470', 10, '何ですか、改まって。', 'できることなら。'],
  ['serena', 'e113', 'e471', 9, '（お嬢様の頼みが、', '毎回重すぎる……）'],
  ['serena', 'e120', 'e472', 14, '判定、これは面白くなります。', '確実に。'],
  ['serena', 'e121', 'e473', 10, '（ベルタさん、完全に', '楽しんでないか）'],
  ['serena', 'e124', 'e474', 9, '判定、先生は石頭。', '融通が利きません。'],
  ['serena', 'e125', 'e475', 11, 'でも、アランは簡単には', '諦めませんわ。'],
  ['serena', 'e135', 'e476', 13, 'ベルタ、給仕に集中なさい。', '判定禁止。'],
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
console.log('OK: split e100/e110/e113/e120/e121/e124/e125/e135 -> e469..e476');
