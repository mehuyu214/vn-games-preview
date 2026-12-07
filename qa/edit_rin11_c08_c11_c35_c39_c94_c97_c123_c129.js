// W2 凛の11字行（c08・c11・c35・c39・c94・c97・c123・c129）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c08 は凛（face=serious・char=true）、元の後続は jump=c344。
//   c11 は悠太（face/char なし）、元の後続は jump=c556。
//   c35 は悠太（face/char なし）、元の後続は jump=c484。
//   c39 は凛（face=sad・char=true）、元の後続は jump=c351。
//   c94 は悠太（face/char なし）、元の後続は jump=c753。
//   c97 は凛（face=shy・char=true）、元の後続は jump=c683。
//   c123 は悠太（face/char なし）、元の後続は jump=c557。
//   c129 は悠太（face/char なし）、元の後続は jump=c597。
// 方式は qa/edit_misaki11_b982_b990_b1007_b1041.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c08:7「声が大きいわ、」／c11:5「はい。……」／c35:5「あの小野寺」／c39:6「間に合わせる」／
// c94:8「（探るつもりが、」／c97:6「余計な世話。」／c123:8「結論は変わらない」／c129:6「噂の心配は、」。
// 新規ノード c995〜c1002（凛、既存の c 番号の最大値は 994）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c08_c11_c35_c39_c94_c97_c123_c129.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c08', 'c995', 7, '声が大きいわ、', '小野寺。'],
  ['rin', 'c11', 'c996', 5, 'はい。……', 'あれ、3列目'],
  ['rin', 'c35', 'c997', 5, 'あの小野寺', 'さんが。……'],
  ['rin', 'c39', 'c998', 6, '間に合わせる', 'しかない。'],
  ['rin', 'c94', 'c999', 8, '（探るつもりが、', 'こっち'],
  ['rin', 'c97', 'c1000', 6, '余計な世話。', '……でも、'],
  ['rin', 'c123', 'c1001', 8, '結論は変わらない', '。研究'],
  ['rin', 'c129', 'c1002', 6, '噂の心配は、', '起きてから'],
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
console.log('OK: split c08/c11/c35/c39/c94/c97/c123/c129 -> c995..c1002');
