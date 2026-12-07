// W2 凛の11字行（c130・c136・c140・c188・c202・c217・c249・c277）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（85件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c130 は凛（face=sleepy・char=true）、元の後続は jump=c450。
//   c136 は悠太（face/char なし）、元の後続は jump=c578。
//   c140 は凛（face=serious・char=true）、元の後続は jump=c452。
//   c188 は凛（face=serious・char=true）、元の後続は jump=c527。
//   c202 は凛（face=shy・char=true）、元の後続は jump=c624。
//   c217 は凛（face=smile・char=true）、元の後続は jump=c467。
//   c249 は凛（face=pleasure・char=true・r18=true）、元の後続は jump=c692。
//   c277 は悠太（face/char なし）、元の後続は jump=c433。
// 方式は qa/edit_rin11_c08_c11_c35_c39_c94_c97_c123_c129.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c130:5「……じゃあ」／c136:6「知ってます。」／c140:4「小野寺、」／c188:7「誤差ゼロです。」／
// c202:8「……ありがとう、」／c217:5「大丈夫よ。」／c249:5「悠太、悠太」／c277:6「（過去形だ。」。
// 新規ノード c1003〜c1010（凛、既存の c 番号の最大値は 1002）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c130_c136_c140_c188_c202_c217_c249_c277.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c130', 'c1003', 5, '……じゃあ', '30分だけ。'],
  ['rin', 'c136', 'c1004', 6, '知ってます。', '俺も、もう'],
  ['rin', 'c140', 'c1005', 4, '小野寺、', '顔色が悪いわ。'],
  ['rin', 'c188', 'c1006', 7, '誤差ゼロです。', '数値が、'],
  ['rin', 'c202', 'c1007', 8, '……ありがとう、', '悠太。'],
  ['rin', 'c217', 'c1008', 5, '大丈夫よ。', '数値は味方。'],
  ['rin', 'c249', 'c1009', 5, '悠太、悠太', '……わたし、'],
  ['rin', 'c277', 'c1010', 6, '（過去形だ。', 'もう全部、'],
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
console.log('OK: split c130/c136/c140/c188/c202/c217/c249/c277 -> c1003..c1010');
