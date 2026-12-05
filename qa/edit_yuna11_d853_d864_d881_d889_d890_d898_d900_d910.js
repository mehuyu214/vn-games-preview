// W2 優奈の11字行（d853・d864・d881・d889・d890・d898・d900・d910）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は28件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d853 は園田（face/char なし）、元の後続は jump=d564。
//   d864 は優奈（face=serious・char=true）、元の後続は jump=d407。
//   d881 は優奈（face=shy・char=true）、元の後続は jump=d31。
//   d889 は悠太（face/char なし）、元の後続は jump=d170。
//   d890 は榊（face/char なし）、元の後続は jump=d200。
//   d898 は園田（face/char なし）、元の後続は jump=d610。
//   d900 は優奈（face=sad・char=true）、元の後続は jump=d408。
//   d910 は優奈（face=serious・char=true）、元の後続は jump=d73。
// 方式は qa/edit_yuna11_d813_d816_d822_d823_d846_d848_d849_d850.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d853:4「よく本を」／d864:6「確かにここに」／d881:5「本を返して」／d889:6「もう言い訳に」／
// d890:4「図書館に」／d898:5「後悔はして」／d900:4「未返却に」／d910:6「いつものこと」。
// 新規ノード d1335〜d1342（優奈、既存の d 番号の最大値は 1334）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d853_d864_d881_d889_d890_d898_d900_d910.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd853', 'd1335', 4, 'よく本を', '読んだもんだ。'],
  ['yuna', 'd864', 'd1336', 6, '確かにここに', 'あります。'],
  ['yuna', 'd881', 'd1337', 5, '本を返して', 'くれるなんて'],
  ['yuna', 'd889', 'd1338', 6, 'もう言い訳に', '使えません'],
  ['yuna', 'd890', 'd1339', 4, '図書館に', '寄贈してもいい'],
  ['yuna', 'd898', 'd1340', 5, '後悔はして', 'いないんだ。'],
  ['yuna', 'd900', 'd1341', 4, '未返却に', 'なった本です。'],
  ['yuna', 'd910', 'd1342', 6, 'いつものこと', 'ですけれど'],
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
console.log('OK: split d853/d864/d881/d889/d890/d898/d900/d910 -> d1335..d1342');
