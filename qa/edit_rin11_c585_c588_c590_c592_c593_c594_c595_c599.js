// W2 凛の11字行（c585・c588・c590・c592・c593・c594・c595・c599）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（21件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c585 は凛（face=serious・char=true）、元の後続は jump=c09。
//   c588 は凛（face=sad・char=true）、元の後続は jump=c30。
//   c590 は悠太（face/char なし）、元の後続は jump=c27。
//   c592 は真壁（face/char なし）、元の後続は jump=c205。
//   c593 は凛（face=sad・char=true）、元の後続は jump=c206。
//   c594 は凛（face=laugh・char=true）、元の後続は jump=c269。
//   c595 は高峰（face/char なし）、元の後続は jump=c445。
//   c599 は凛（face=serious・char=true）、元の後続は jump=c455。
// 方式は qa/edit_rin11_c572_c574_c576_c577_c579_c581_c583_c584.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c585:5「にしてくれ」／c588:6「なんだから、」／c590:6「として残して」／c592:5「助手くん、」／
// c593:6「、遠かったわ」／c594:7「いわよ、誰にも」／c595:5「じゃなくて」／c599:5「時刻つきで」。
// 新規ノード c1067〜c1074（凛、既存の c 番号の最大値は 1066）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c585_c588_c590_c592_c593_c594_c595_c599.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c585', 'c1067', 5, 'にしてくれ', 'ると助かる。'],
  ['rin', 'c588', 'c1068', 6, 'なんだから、', 'あなたは。'],
  ['rin', 'c590', 'c1069', 6, 'として残して', 'おきます。'],
  ['rin', 'c592', 'c1070', 5, '助手くん、', '見事だった。'],
  ['rin', 'c593', 'c1071', 6, '、遠かったわ', '、私には。'],
  ['rin', 'c594', 'c1072', 7, 'いわよ、誰にも', '、絶対。'],
  ['rin', 'c595', 'c1073', 5, 'じゃなくて', '会議だった、'],
  ['rin', 'c599', 'c1074', 5, '時刻つきで', '全部あるわ。'],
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
console.log('OK: split c585/c588/c590/c592/c593/c594/c595/c599 -> c1067..c1074');
