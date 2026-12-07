// W2 優奈の10字行（d259・d279・d280・d331・d342・d343・d354・d356）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（88件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は80件になる。
//   d259 は悠太（face/char なし）、元の後続は jump=d1022。
//   d279 は悠太（face/char なし）、元の後続は jump=d736。
//   d280 は優奈（face=smile・char=true を後半へ継承）、jump なし・次は d281。
//   d331 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d551。
//   d342 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d642。
//   d343 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d821。
//   d354 は悠太（face/char なし）、元の後続は jump=d684。
//   d356 は白鳥（face/char なし）、元の後続は jump=d576。
// 方式は qa/edit_yuna10_d200_d204b_d216_d218_d223_d223b_d225_d252.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d259:5「優奈さん、」／d279:6「（言いかけた」／d280:6「閉館ですよ、」／d331:3「でも、」／
// d342:6「祖母は館長の」／d343:3「修理中」／d354:4「この人の」／d356:4「熱いので」。
// 新規ノード d1387〜d1394（優奈、既存の d 番号の最大値は 1386）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d259_d279_d280_d331_d342_d343_d354_d356.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd259', 'd1387', 5, '優奈さん、', '綺麗だよ。'],
  ['yuna', 'd279', 'd1388', 6, '（言いかけた', '何かを、'],
  ['yuna', 'd280', 'd1389', 6, '閉館ですよ、', '悠太さん'],
  ['yuna', 'd331', 'd1390', 3, 'でも、', 'できなかった。'],
  ['yuna', 'd342', 'd1391', 6, '祖母は館長の', '権限で、'],
  ['yuna', 'd343', 'd1392', 3, '修理中', 'という言葉は、'],
  ['yuna', 'd354', 'd1393', 4, 'この人の', '『閉館』は、'],
  ['yuna', 'd356', 'd1394', 4, '熱いので', '気をつけて。'],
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
console.log('OK: split d259/d279/d280/d331/d342/d343/d354/d356 -> d1387..d1394');
