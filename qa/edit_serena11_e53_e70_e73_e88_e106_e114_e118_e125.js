// W2 セレナの11字行（e53・e70・e73・e88・e106・e114・e118・e125）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は52件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e53 はセレナ（face=smile・char=true）、元の後続は jump=e325。
//   e70 は悠太（face/char なし）、元の後続は jump=e410。
//   e73 は悠太（face/char なし）、元の後続は jump=e306。
//   e88 はセレナ（face=smile・char=true）、元の後続は jump=e356。
//   e106 はアラン（face/char なし）、元の後続は jump=e334。
//   e114 はセレナ（face=sad・char=true）、元の後続は jump=e511。
//   e118 は悠太（face/char なし）、元の後続は jump=e362。
//   e125 はセレナ（face=smile・char=true）、元の後続は jump=e475。
// 方式は qa/edit_serena11_e06_e16_e17_e22_e27_e35_e48_e51.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e53:4「……良い」／e70:6「（ベルタさん」／e73:6「セレナさん、」／e88:6「開ける資格の」／
// e106:6「使用人に判定」／e114:5「先生しか、」／e118:6「生徒のピンチ」／e125:6「でも、アラン」。
// 新規ノード e669〜e676（セレナ、既存の e 番号の最大値は 668）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e53_e70_e73_e88_e106_e114_e118_e125.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e53', 'e669', 4, '……良い', '先生ですわね、'],
  ['serena', 'e70', 'e670', 6, '（ベルタさん', '、誰にでも'],
  ['serena', 'e73', 'e671', 6, 'セレナさん、', '何か大きな'],
  ['serena', 'e88', 'e672', 6, '開ける資格の', 'ある人が、'],
  ['serena', 'e106', 'e673', 6, '使用人に判定', 'された！　'],
  ['serena', 'e114', 'e674', 5, '先生しか、', 'いませんの。'],
  ['serena', 'e118', 'e675', 6, '生徒のピンチ', 'ですから。'],
  ['serena', 'e125', 'e676', 6, 'でも、アラン', 'は簡単には'],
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
console.log('OK: split e53/e70/e73/e88/e106/e114/e118/e125 -> e669..e676');
