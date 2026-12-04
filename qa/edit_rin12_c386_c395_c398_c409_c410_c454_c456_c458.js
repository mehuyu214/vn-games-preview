// W2 凛の12字行（c386・c395・c398・c409・c410・c454・c456・c458）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は37件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c386 は高峰（face/char なし）、元の後続は jump=c664。
//   c395 は悠太（face/char なし）、元の後続は jump=c549。
//   c398 は凛（face=laugh・char=true）、元の後続は jump=c109。
//   c409 は悠太（face/char なし）、元の後続は jump=c538。
//   c410 は凛（face=serious・char=true）、元の後続は jump=c666。
//   c454 は悠太（face/char なし）、元の後続は jump=c554。
//   c456 は高峰（face/char なし）、元の後続は jump=c674。
//   c458 は真壁（face/char なし）、元の後続は jump=c737。
// 方式は qa/edit_rin12_c320_c332_c335_c351_c360_c362_c370_c372.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// c398:6「頼もしいわ、」／c409:6「貼り間違いの」／c410:6「提出物は私が」／
// c454:6「関係、大アリ」／c456:5「照合の件、」／c458:6「凛さんの様子」）。
// 新規ノード c958〜c965（凛、既存の c 番号の最大値は 957）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c386_c395_c398_c409_c410_c454_c456_c458.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c386', 'c958', 4, 'データは', '逃げないからね、'],
  ['rin', 'c395', 'c959', 4, '再実験、', '二人で終わらせま'],
  ['rin', 'c398', 'c960', 6, '頼もしいわ、', 'その調子で。'],
  ['rin', 'c409', 'c961', 6, '貼り間違いの', '発生時刻まで'],
  ['rin', 'c410', 'c962', 6, '提出物は私が', '責任を持って'],
  ['rin', 'c454', 'c963', 6, '関係、大アリ', 'なんですよ、'],
  ['rin', 'c456', 'c964', 5, '照合の件、', '聞いているよ、'],
  ['rin', 'c458', 'c965', 6, '凛さんの様子', 'はどうだい、'],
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
console.log('OK: split c386/c395/c398/c409/c410/c454/c456/c458 -> c958..c965');
