// W2 優奈の12字行（d866・d871・d873・d874・d909・d914・d940・d944）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は12件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d866 は優奈（face=serious・char=true）、元の後続は jump=d377。
//   d871 は優奈（face=serious・char=true）、元の後続は jump=d649。
//   d873 は優奈（face=smile・char=true）、元の後続は jump=d276。
//   d874 は優奈（face=sad・char=true）、元の後続は jump=d746。
//   d909 は悠太（face/char なし）、元の後続は jump=d56。
//   d914 は優奈（face=serious・char=true）、元の後続は jump=d193b。
//   d940 は園田（face/char なし）、元の後続は jump=d527。
//   d944 は優奈（face=sad・char=true）、元の後続は jump=d571。
// 方式は qa/edit_yuna12_d839_d841_d845_d847_d854_d858_d862_d865.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d866:4「お時間を」／d871:4「昨日は、」／d873:5「というのは」／d874:4「と言って」／
// d909:6「届いて初めて」／d914:6「失礼なことを」／d940:4「梓さん、」／d944:6「言えなかった」。
// 新規ノード d1251〜d1258（優奈、既存の d 番号の最大値は 1250）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d866_d871_d873_d874_d909_d914_d940_d944.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd866', 'd1251', 4, 'お時間を', 'いただけますか。'],
  ['yuna', 'd871', 'd1252', 4, '昨日は、', '嘘をつきました。'],
  ['yuna', 'd873', 'd1253', 5, 'というのは', '大きなことです'],
  ['yuna', 'd874', 'd1254', 4, 'と言って', 'いいと思います。'],
  ['yuna', 'd909', 'd1255', 6, '届いて初めて', '手紙なんです'],
  ['yuna', 'd914', 'd1256', 6, '失礼なことを', '言いました。'],
  ['yuna', 'd940', 'd1257', 4, '梓さん、', 'って言ったかな。'],
  ['yuna', 'd944', 'd1258', 6, '言えなかった', 'んでしょう。'],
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
console.log('OK: split d866/d871/d873/d874/d909/d914/d940/d944 -> d1251..d1258');
