// W2 優奈の10字行（d804・d808・d810・d833・d836・d851・d872・d876）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（32件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は24件になる。
//   d804 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d462。
//   d808 は園田（face/char なし）、元の後続は jump=d400。
//   d810 は榊（face/char なし）、元の後続は jump=d481。
//   d833 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d209。
//   d836 は園田（face/char なし）、元の後続は jump=d219。
//   d851 は優奈（face=shy・char=true を後半へ継承）、元の後続は jump=d399。
//   d872 は園田（face/char なし）、元の後続は jump=d1159。
//   d876 は悠太（face/char なし）、元の後続は jump=d158。
// 方式は qa/edit_yuna10_d757_d759_d772_d779_d782_d784_d788_d789.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d804:3「続きを」／d808:5「本と話して」／d810:5「日記が出て」／d833:4「わたしで」／
// d836:4「まさか、」／d851:5「直していた」／d872:5「待ち続けた」／d876:5「人の背中を」。
// 新規ノード d1443〜d1450（優奈、既存の d 番号の最大値は 1442）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d804_d808_d810_d833_d836_d851_d872_d876.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd804', 'd1443', 3, '続きを', 'お願いします。'],
  ['yuna', 'd808', 'd1444', 5, '本と話して', 'るのにね。'],
  ['yuna', 'd810', 'd1445', 5, '日記が出て', 'きまして。'],
  ['yuna', 'd833', 'd1446', 4, 'わたしで', '終わらせます'],
  ['yuna', 'd836', 'd1447', 4, 'まさか、', 'そんなことが'],
  ['yuna', 'd851', 'd1448', 5, '直していた', 'だけです。'],
  ['yuna', 'd872', 'd1449', 5, '待ち続けた', '席なんだ、'],
  ['yuna', 'd876', 'd1450', 5, '人の背中を', '押す人だ）'],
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
console.log('OK: split d804/d808/d810/d833/d836/d851/d872/d876 -> d1443..d1450');
