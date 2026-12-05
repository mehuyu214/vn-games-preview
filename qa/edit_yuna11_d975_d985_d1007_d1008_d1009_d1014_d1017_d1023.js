// W2 優奈の11字行（d975・d985・d1007・d1008・d1009・d1014・d1017・d1023）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は12件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d975 は悠太（face/char なし）、元の後続は jump=d246。
//   d985 は白鳥（face/char なし）、元の後続は jump=d07b。
//   d1007 は優奈（face=surprise・char=true）、元の後続は jump=d658。
//   d1008 は優奈（face=angry・char=true）、元の後続は jump=d659。
//   d1009 は白鳥（face/char なし）、元の後続は jump=d628。
//   d1014 は優奈（face=smile・char=true）、元の後続は jump=d559。
//   d1017 は白鳥（face/char なし）、元の後続は jump=d635。
//   d1023 は優奈（face=smile・char=true）、元の後続は jump=d574。
// 方式は qa/edit_yuna11_d913_d923_d945_d954_d968_d970_d972_d974.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d975:5「さすがに酷」／d985:6「お茶のあとで」／d1007:6「ご存じだった」／d1008:6「止めなかった」／
// d1009:5「お茶、もう」／d1014:6「直せば応えて」／d1017:5「お茶と本の」／d1023:5「それは規則」。
// 新規ノード d1351〜d1358（優奈、既存の d 番号の最大値は 1350）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d975_d985_d1007_d1008_d1009_d1014_d1017_d1023.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd975', 'd1351', 5, 'さすがに酷', 'くないですか'],
  ['yuna', 'd985', 'd1352', 6, 'お茶のあとで', '十分です。'],
  ['yuna', 'd1007', 'd1353', 6, 'ご存じだった', 'んですか。'],
  ['yuna', 'd1008', 'd1354', 6, '止めなかった', 'んですか。'],
  ['yuna', 'd1009', 'd1355', 5, 'お茶、もう', '一杯どうぞ。'],
  ['yuna', 'd1014', 'd1356', 6, '直せば応えて', 'くれます。'],
  ['yuna', 'd1017', 'd1357', 5, 'お茶と本の', '話になると、'],
  ['yuna', 'd1023', 'd1358', 5, 'それは規則', '違反ですよ。'],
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
console.log('OK: split d975/d985/d1007/d1008/d1009/d1014/d1017/d1023 -> d1351..d1358');
