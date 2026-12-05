// W2 優奈の11字行（d514・d516・d521・d531・d532・d534・d536・d571）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は68件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d514 は優奈（face=ecstasy・char=true）、元の後続は jump=d258b。
//   d516 は悠太（face/char なし）、元の後続は jump=d1047。
//   d521 は優奈（face=love・char=true）、元の後続は jump=d247。
//   d531 は悠太（face/char なし）、元の後続は jump=d243b。
//   d532 は優奈（face=pleasure・char=true）、元の後続は jump=d257。
//   d534 は優奈（face=serious・char=true）、元の後続は jump=d27。
//   d536 は園田（face/char なし）、元の後続は jump=d230。
//   d571 は優奈（face=sad・char=true）、元の後続は jump=d421。
// 方式は qa/edit_yuna11_d422_d427_d449_d450_d464_d470_d505_d511.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d514:7「こんな気持ち、」／d516:6「司書見習いの」／d521:6「……今日は、」／d531:4「即答が、」／
// d532:7「初めてだから、」／d534:7「――、ええと、」／d536:6「半世紀待った」／d571:4「あんなに」。
// 新規ノード d1295〜d1302（優奈、既存の d 番号の最大値は 1294）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d514_d516_d521_d531_d532_d534_d536_d571.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd514', 'd1295', 7, 'こんな気持ち、', '初めて。'],
  ['yuna', 'd516', 'd1296', 6, '司書見習いの', '礼儀です、'],
  ['yuna', 'd521', 'd1297', 6, '……今日は、', '帰しません'],
  ['yuna', 'd531', 'd1298', 4, '即答が、', '俺の答えです。'],
  ['yuna', 'd532', 'd1299', 7, '初めてだから、', 'ゆっくり'],
  ['yuna', 'd534', 'd1300', 7, '――、ええと、', 'その……'],
  ['yuna', 'd536', 'd1301', 6, '半世紀待った', '祝いに、ね'],
  ['yuna', 'd571', 'd1302', 4, 'あんなに', '近かったのに。'],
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
console.log('OK: split d514/d516/d521/d531/d532/d534/d536/d571 -> d1295..d1302');
