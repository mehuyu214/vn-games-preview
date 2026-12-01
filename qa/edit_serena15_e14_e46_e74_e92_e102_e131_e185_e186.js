// W2 セレナの15字行先頭8件（e14・e46・e74・e92・e102・e131・e185・e186）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena15.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は15字（17件：e14・e46・e74・e92・e102・e131・e185・e186・e192・e198・e224・e229・e243・e259・e276・e286・e288）。
//   桜の最長は14字、凛の最長は14字、美咲12字、優奈12字。
//   e14 はセレナ（face=confused・char=true）、元の後続は jump=e287。
//   e46 は悠太（face/char なし）、元の後続は jump=e402。
//   e74 はセレナ（face=wink・char=true）、jump なし、元の後続は e75。
//   e92 はセレナ（face=smile・char=true）、元の後続は jump=e331。
//   e102 はアラン（face/char なし）、元の後続は jump=e332。
//   e131 は悠太（face/char なし）、元の後続は jump=e424。
//   e185 はアラン（face/char なし）、元の後続は jump=e377。
//   e186 は悠太（face/char なし）、元の後続は jump=e310。
// 方式は qa/edit_rin15_c519_c521.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e545〜e552（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena15_e14_e46_e74_e92_e102_e131_e185_e186.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e14', 'e545', 9, 'わたくし、日本語は', 'ペラペラ……'],
  ['serena', 'e46', 'e546', 9, '（まるで、バレたか', 'ったみたいな'],
  ['serena', 'e74', 'e547', 8, '秘密は淑女の嗜み', 'ですわ。ふふ。'],
  ['serena', 'e92', 'e548', 8, '先生の授業、毎日', '楽しいですわ。'],
  ['serena', 'e102', 'e549', 9, 'セレナは僕の婚約者', 'になる人だ。'],
  ['serena', 'e131', 'e550', 10, '嘘のつけないところ、', 'ですかね。'],
  ['serena', 'e185', 'e551', 9, '期限切れは近いよ、', '婚約者くん。'],
  ['serena', 'e186', 'e552', 7, 'アランさんは、', '本気なんですか。'],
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
console.log('OK: split e14/e46/e74/e92/e102/e131/e185/e186 -> e545..e552');
