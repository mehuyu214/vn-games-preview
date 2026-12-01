// W2 セレナの15字行残り9件のうち先頭8件（e192・e198・e224・e229・e243・e259・e276・e286）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena15.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は15字（9件：e192・e198・e224・e229・e243・e259・e276・e286・e288）。
//   桜の最長は14字、凛の最長は14字、美咲12字、優奈12字。
//   e192 はアラン（face/char なし）、元の後続は jump=e341。
//   e198 は悠太（face/char なし）、jump なし、元の後続は e199。
//   e224 はセレナ（face=serious・char=true）、元の後続は jump=e444。
//   e229 はベルタ（face/char なし）、元の後続は jump=e446。
//   e243 はセレナ（face=surprise・char=true）、元の後続は jump=e387。
//   e259 はセレナ（face=pleasure・char=true・r18=true）、元の後続は jump=e453。
//   e276 はセレナ（face=cry・char=true）、元の後続は jump=e458。
//   e286 は悠太（face/char なし）、end=true（EDノード。後半ノードへ end を継承）。
// 方式は qa/edit_serena15_e14_e46_e74_e92_e102_e131_e185_e186.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e553〜e560（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena15_e192_e198_e224_e229_e243_e259_e276_e286.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e192', 'e553', 7, '使用人の判定、', '金の価値ありだ。'],
  ['serena', 'e198', 'e554', 9, '何が怖いんですか、', 'セレナさん。'],
  ['serena', 'e224', 'e555', 8, '明日、わたくしは', '判定しますわ。'],
  ['serena', 'e229', 'e556', 8, '判定、その約束が', '鍵になります。'],
  ['serena', 'e243', 'e557', 9, '宛名が、先生の名前', 'ですわ……。'],
  ['serena', 'e259', 'e558', 7, 'あっ……悠太、', '優しく、して……'],
  ['serena', 'e276', 'e559', 6, '先生の授業、', '楽しかったですわ。'],
  ['serena', 'e286', 'e560', 8, '（いつか、きっと', '――今度こそ）'],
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
console.log('OK: split e192/e198/e224/e229/e243/e259/e276/e286 -> e553..e560');
