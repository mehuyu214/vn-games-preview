// W2 凛の12字行（c591・c608・c652・c715・c723）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は5件（残り全部）、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c591 は悠太（face/char なし）、元の後続は jump=c128。
//   c608 は小野寺（face/char なし）、元の後続は jump=c140。
//   c652 は凛（face=serious・char=true）、元の後続は jump=c15。
//   c715 は凛（face=serious・char=true）、元の後続は jump=c442。
//   c723 は凛（face=love・char=true・r18=true）、元の後続は jump=c383。
// 方式は qa/edit_rin12_c558_c561_c565_c569_c571_c573_c575_c587.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c591:4「凛さん、」／c608:7「本当に、そんな」／c652:6「今すぐ消して」／
// c715:7「近づかないのが」／c723:5「再現性も、」。
// 新規ノード c990〜c994（凛、既存の c 番号の最大値は 989）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c591_c608_c652_c715_c723.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c591', 'c990', 4, '凛さん、', '遠慮なくどうぞ。'],
  ['rin', 'c608', 'c991', 7, '本当に、そんな', '急に……。'],
  ['rin', 'c652', 'c992', 6, '今すぐ消して', 'ちょうだい。'],
  ['rin', 'c715', 'c993', 7, '近づかないのが', '一番安全。'],
  ['rin', 'c723', 'c994', 5, '再現性も、', 'きっと高いわ。'],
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
console.log('OK: split c591/c608/c652/c715/c723 -> c990..c994');
