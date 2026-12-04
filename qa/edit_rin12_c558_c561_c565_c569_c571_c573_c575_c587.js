// W2 凛の12字行（c558・c561・c565・c569・c571・c573・c575・c587）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は13件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c558 は凛（face=cry・char=true）、元の後続は jump=c285。
//   c561 は凛（face=serious・char=true）、元の後続は jump=c32。
//   c565 は真壁（face/char なし）、元の後続は jump=c83。
//   c569 は凛（face=serious・char=true）、元の後続は jump=c169。
//   c571 は凛（face=surprise・char=true）、元の後続は jump=c237。
//   c573 は凛（face=surprise・char=true）、元の後続は jump=c148。
//   c575 は悠太（face/char なし）、元の後続は jump=c234。
//   c587 は凛（face=smile・char=true）、元の後続は jump=c289。
// 方式は qa/edit_rin12_c524_c525_c528_c535_c538_c544_c550_c552.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c558:5「ありがとう」／c561:7「長くなるわよ、」／c565:6「ね、凛さん、」／c569:4「、悠太、」／
// c571:5「、悠太に、」／c573:4「、悠太、」／c575:5「、凛さん、」／c587:5「短いわね、」。
// 新規ノード c982〜c989（凛、既存の c 番号の最大値は 981）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c558_c561_c565_c569_c571_c573_c575_c587.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c558', 'c982', 5, 'ありがとう', 'ございました。'],
  ['rin', 'c561', 'c983', 7, '長くなるわよ、', '覚悟して。'],
  ['rin', 'c565', 'c984', 6, 'ね、凛さん、', '見たところ。'],
  ['rin', 'c569', 'c985', 4, '、悠太、', '分かるでしょう。'],
  ['rin', 'c571', 'c986', 5, '、悠太に、', '完璧な精度で。'],
  ['rin', 'c573', 'c987', 4, '、悠太、', '本当に、時々ね。'],
  ['rin', 'c575', 'c988', 5, '、凛さん、', '全部聞きます。'],
  ['rin', 'c587', 'c989', 5, '短いわね、', '悠太、本当に。'],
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
console.log('OK: split c558/c561/c565/c569/c571/c573/c575/c587 -> c982..c989');
