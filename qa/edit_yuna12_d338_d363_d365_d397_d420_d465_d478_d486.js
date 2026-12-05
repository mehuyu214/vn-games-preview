// W2 優奈の12字行（d338・d363・d365・d397・d420・d465・d478・d486）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は76件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d338 は優奈（face=sad・char=true）、元の後続は jump=d562。
//   d363 は悠太（face/char なし）、元の後続は jump=d645。
//   d365 は優奈（face=serious・char=true）、元の後続は jump=d786。
//   d397 は悠太（face/char なし）、元の後続は jump=d647。
//   d420 は優奈（face=smile・char=true）、元の後続は jump=d167b。
//   d465 は悠太（face/char なし）、元の後続は jump=d50。
//   d478 は悠太（face/char なし）、元の後続は jump=d917。
//   d486 は白鳥（face/char なし）、元の後続は jump=d183。
// 方式は qa/edit_yuna12_d221c_d228_d240_d245_d258_d268_d275b_d278.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d338:5「気持ちを、」／d363:6「修理を手伝う」／d365:4「理由は、」／d397:6「知ってます。」／
// d420:7「半世紀ぶりに、」／d465:5「教え方が、」／d478:7「本の頁を閉じる」／d486:9「園田さんの前では、」。
// 新規ノード d1187〜d1194（優奈、既存の d 番号の最大値は 1186）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d338_d363_d365_d397_d420_d465_d478_d486.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd338', 'd1187', 5, '気持ちを、', '言葉の代わりに'],
  ['yuna', 'd363', 'd1188', 6, '修理を手伝う', '日々の中で、'],
  ['yuna', 'd365', 'd1189', 4, '理由は、', 'あとで……いえ、'],
  ['yuna', 'd397', 'd1190', 6, '知ってます。', '俺にもよく、'],
  ['yuna', 'd420', 'd1191', 7, '半世紀ぶりに、', '完成です。'],
  ['yuna', 'd465', 'd1192', 5, '教え方が、', '上手いんですよ'],
  ['yuna', 'd478', 'd1193', 7, '本の頁を閉じる', 'みたいに、'],
  ['yuna', 'd486', 'd1194', 9, '園田さんの前では、', '特にね'],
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
console.log('OK: split d338/d363/d365/d397/d420/d465/d478/d486 -> d1187..d1194');
