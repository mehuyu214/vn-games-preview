// W2 優奈の10字行（d200・d204b・d216・d218・d223・d223b・d225・d252）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（96件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は88件になる。
//   d200 は悠太（face/char なし）、元の後続は jump=d636。
//   d204b は悠太（face/char なし）、元の後続は jump=d814。
//   d216 は園田（face/char なし）、元の後続は jump=d673。
//   d218 は園田（face/char なし）、元の後続は jump=d1021。
//   d223 は園田（face/char なし）、元の後続は jump=d573。
//   d223b は園田（face/char なし）、元の後続は jump=d638。
//   d225 は園田（face/char なし）、元の後続は jump=d588。
//   d252 は悠太（face/char なし）、元の後続は jump=d677。
// 方式は qa/edit_yuna10_d143_d143b_d152_d154_d162_d170_d185b_d195.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d200:3「（脅威」／d204b:5「（決めた、」／d216:3「ああ、」／d218:5「手紙……？」／
// d223:3「わしも」／d223b:6「ここに座って」／d225:3「いや。」／d252:4「俺は何も」。
// 新規ノード d1379〜d1386（優奈、既存の d 番号の最大値は 1378）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d200_d204b_d216_d218_d223_d223b_d225_d252.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd200', 'd1379', 3, '（脅威', 'じゃなかった。'],
  ['yuna', 'd204b', 'd1380', 5, '（決めた、', 'って顔だ。'],
  ['yuna', 'd216', 'd1381', 3, 'ああ、', 'すまなかった。'],
  ['yuna', 'd218', 'd1382', 5, '手紙……？', '　宛名は、'],
  ['yuna', 'd223', 'd1383', 3, 'わしも', '言えなかった。'],
  ['yuna', 'd223b', 'd1384', 6, 'ここに座って', '待てば、'],
  ['yuna', 'd225', 'd1385', 3, 'いや。', '届いたよ、今。'],
  ['yuna', 'd252', 'd1386', 4, '俺は何も', 'してないよ。'],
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
console.log('OK: split d200/d204b/d216/d218/d223/d223b/d225/d252 -> d1379..d1386');
