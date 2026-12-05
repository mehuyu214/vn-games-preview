// W2 優奈の11字行（d723・d724・d733・d749・d755・d758・d760・d768）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は52件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d723 は白鳥（face/char なし）、元の後続は jump=d415。
//   d724 は悠太（face/char なし）、元の後続は jump=d395。
//   d733 は悠太（face/char なし）、元の後続は jump=d531。
//   d749 は優奈（face=sad・char=true）、元の後続は jump=d107。
//   d755 は優奈（face=surprise・char=true）、元の後続は jump=d524。
//   d758 は優奈（face=sad・char=true）、元の後続は jump=d396。
//   d760 は悠太（face/char なし）、元の後続は jump=d622。
//   d768 は悠太（face/char なし）、元の後続は jump=d134c。
// 方式は qa/edit_yuna11_d573_d578_d581_d612_d645_d647_d679_d689.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d723:3「押して」／d724:3「これが」／d733:4「半世紀も」／d749:4「あの字は、」／
// d755:3「今すぐ」／d758:3「どうか」／d760:3「朝は」／d768:6「……聞かせて」。
// d749 は当初 cut 4 と誤記したが「、」は index 4 のため正しくは cut 5（スクリプト照合で検出、data.js 未書き込みのため無害）。
// d760 は当初 cut 3 と誤記したが cut 3 の前半は「朝は本」になるため正しくは cut 2（同上）。
// 新規ノード d1311〜d1318（優奈、既存の d 番号の最大値は 1310）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d723_d724_d733_d749_d755_d758_d760_d768.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd723', 'd1311', 3, '押して', 'おきましたから。'],
  ['yuna', 'd724', 'd1312', 3, 'これが', '挟まってました。'],
  ['yuna', 'd733', 'd1313', 4, '半世紀も', '待たせません。'],
  ['yuna', 'd749', 'd1314', 5, 'あの字は、', '祖母の字です'],
  ['yuna', 'd755', 'd1315', 3, '今すぐ', '返してください。'],
  ['yuna', 'd758', 'd1316', 3, 'どうか', '忘れてください。'],
  ['yuna', 'd760', 'd1317', 2, '朝は', '本を隠したんです。'],
  ['yuna', 'd768', 'd1318', 6, '……聞かせて', 'もらおう）'],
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
console.log('OK: split d723/d724/d733/d749/d755/d758/d760/d768 -> d1311..d1318');
