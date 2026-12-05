// W2 優奈の12字行（d494・d495・d498・d503・d513・d524・d541・d545）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は68件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d494 は悠太（face/char なし）、元の後続は jump=d115。
//   d495 は優奈（face=surprise・char=true）、元の後続は jump=d175。
//   d498 は悠太（face/char なし）、元の後続は jump=d278。
//   d503 は優奈（face=serious・char=true）、元の後続は jump=d93。
//   d513 は悠太（face/char なし）、元の後続は jump=d258。
//   d524 は優奈（face=surprise・char=true）、元の後続は jump=d21。
//   d541 は白鳥（face/char なし）、元の後続は jump=d330。
//   d545 は園田（face/char なし）、元の後続は jump=d922。
// 方式は qa/edit_yuna12_d338_d363_d365_d397_d420_d465_d478_d486.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d494:7「この図書館の、」／d495:9「……端切れの革で、」／d498:4「あれは、」／d503:7「一冊の例外も、」／
// d513:6「急ぐ理由は、」／d524:8「お願いですから、」／d541:7「と、よく言って」／d545:8「今日は司書さんと」。
// 新規ノード d1195〜d1202（優奈、既存の d 番号の最大値は 1194）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d494_d495_d498_d503_d513_d524_d541_d545.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd494', 'd1195', 7, 'この図書館の、', '一番偉い人'],
  ['yuna', 'd495', 'd1196', 9, '……端切れの革で、', '丁寧に'],
  ['yuna', 'd498', 'd1197', 4, 'あれは、', '立派な配達でした'],
  ['yuna', 'd503', 'd1198', 7, '一冊の例外も、', 'ありません'],
  ['yuna', 'd513', 'd1199', 6, '急ぐ理由は、', 'どこにもない'],
  ['yuna', 'd524', 'd1200', 8, 'お願いですから、', '今すぐに'],
  ['yuna', 'd541', 'd1201', 7, 'と、よく言って', 'いました。'],
  ['yuna', 'd545', 'd1202', 8, '今日は司書さんと', '一緒か、'],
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
console.log('OK: split d494/d495/d498/d503/d513/d524/d541/d545 -> d1195..d1202');
