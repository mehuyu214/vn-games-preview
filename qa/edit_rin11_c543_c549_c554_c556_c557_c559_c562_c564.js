// W2 凛の11字行（c543・c549・c554・c556・c557・c559・c562・c564）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（37件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c543 は凛（face=smile・char=true）、元の後続は jump=c210。
//   c549 は悠太（face/char なし）、元の後続は jump=c51。
//   c554 は悠太（face/char なし）、元の後続は jump=c153。
//   c556 は悠太（face/char なし）、元の後続は jump=c390。
//   c557 は悠太（face/char なし）、元の後続は jump=c402。
//   c559 は高峰（face/char なし）、元の後続は jump=c67。
//   c562 は悠太（face/char なし）、元の後続は jump=c49。
//   c564 は凛（face=smile・char=true）、元の後続は jump=c65。
// 方式は qa/edit_rin11_c508_c510_c512_c515_c523_c533_c537_c541.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c543:4「、悠太、」／c549:4「しょう、」／c554:4「俺には、」／c556:4「から値が」／
// c557:6「は正しかった」／c559:5「だ、覚えて」／c562:5「ください、」／c564:6「いますから、」。
// 新規ノード c1051〜c1058（凛、既存の c 番号の最大値は 1050）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c543_c549_c554_c556_c557_c559_c562_c564.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c543', 'c1051', 4, '、悠太、', '帰りましょう。'],
  ['rin', 'c549', 'c1052', 4, 'しょう、', '凛さん、必ず。'],
  ['rin', 'c554', 'c1053', 4, '俺には、', '立派な関係が。'],
  ['rin', 'c556', 'c1054', 4, 'から値が', '合わないです、'],
  ['rin', 'c557', 'c1055', 6, 'は正しかった', 'んですね、'],
  ['rin', 'c559', 'c1056', 5, 'だ、覚えて', 'おきなさい。'],
  ['rin', 'c562', 'c1057', 5, 'ください、', '今夜のこと。'],
  ['rin', 'c564', 'c1058', 6, 'いますから、', 'ご安心を。'],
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
console.log('OK: split c543/c549/c554/c556/c557/c559/c562/c564 -> c1051..c1058');
