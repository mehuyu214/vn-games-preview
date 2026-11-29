// W2 セレナの18字行（e33・e40・e45・e56・e68・e72・e80・e82）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（44件：e33・e40・e45・e56・e68・e72・e80・e82・e100・e110・e113・e120・e121・e124・e125・e135・e143・e144・e145・e148・e149・e150・e156・e161・e165・e166・e182・e191・e193・e195・e196・e200・e203・e209・e213・e215・e223・e225・e230・e239・e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e33 はセレナ（face=serious・char）、元の後続は e34。e40 はセレナ（face=serious・char）、元の後続は e41。
//   e45 は悠太、元の後続は e46。e56 はセレナ（face=serious・char）、元の後続は e57。
//   e68 はベルタ、元の後続は e69。e72 はセレナ（face=serious・char）、元の後続は e73。
//   e80 は悠太、元の後続は e81。e82 は悠太、元の後続は e83。
// 方式は qa/edit_rin18_c429_c432_c436_c444_c448_c456_c474_c484.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e461〜e468（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e33_e40_e45_e56_e68_e72_e80_e82.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e33', 'e461', 9, '『――心は、誰にも', '読めないものなの』'],
  ['serena', 'e40', 'e462', 9, '先方にご確認のうえ', '、改めてご連絡を。'],
  ['serena', 'e45', 'e463', 7, '（バレたのに、', 'この笑顔はなんだ……）'],
  ['serena', 'e56', 'e464', 9, '来ますわ。きっと、', '先生ご自身の手で。'],
  ['serena', 'e68', 'e465', 13, '判定、この男は面白くない。', '以上です。'],
  ['serena', 'e72', 'e466', 10, '分かっておりますわ。', '覚悟のうえです。'],
  ['serena', 'e80', 'e467', 9, 'セレナさんの嘘は、', 'どっちなんですか？'],
  ['serena', 'e82', 'e468', 8, '（試験？　誰が、', '誰を試しているんだ）'],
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
console.log('OK: split e33/e40/e45/e56/e68/e72/e80/e82 -> e461..e468');
