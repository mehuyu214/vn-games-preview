// W2 凛の11字行（c572・c574・c576・c577・c579・c581・c583・c584）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（29件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c572 は凛（face=sleepy・char=true）、元の後続は jump=c48。
//   c574 は高峰（face/char なし）、元の後続は jump=c158。
//   c576 は凛（face=surprise・char=true）、元の後続は jump=c399。
//   c577 は凛（face=laugh・char=true）、元の後続は jump=c406。
//   c579 は悠太（face/char なし）、元の後続は jump=c199。
//   c581 は悠太（face/char なし）、元の後続は jump=c79。
//   c583 は凛（face=serious・char=true）、元の後続は jump=c143。
//   c584 は凛（face=sad・char=true）、元の後続は jump=c275。
// 方式は qa/edit_rin11_c543_c549_c554_c556_c557_c559_c562_c564.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c572:5「でしょう、」／c574:7「、いつだって、」／c576:5「たはずでは」／c577:6「覚えたわね、」／
// c579:5「、凛さん、」／c581:5「、凛さん、」／c583:6「それだけよ、」／c584:5「いいのよ、」。
// 新規ノード c1059〜c1066（凛、既存の c 番号の最大値は 1058）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c572_c574_c576_c577_c579_c581_c583_c584.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c572', 'c1059', 5, 'でしょう、', '悠太、ふふ。'],
  ['rin', 'c574', 'c1060', 7, '、いつだって、', '昔から。'],
  ['rin', 'c576', 'c1061', 5, 'たはずでは', 'なかったの、'],
  ['rin', 'c577', 'c1062', 6, '覚えたわね、', '助手くん。'],
  ['rin', 'c579', 'c1063', 5, '、凛さん、', 'お願いです。'],
  ['rin', 'c581', 'c1064', 5, '、凛さん、', '早すぎます。'],
  ['rin', 'c583', 'c1065', 6, 'それだけよ、', '決めたの。'],
  ['rin', 'c584', 'c1066', 5, 'いいのよ、', '皆のために。'],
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
console.log('OK: split c572/c574/c576/c577/c579/c581/c583/c584 -> c1059..c1066');
