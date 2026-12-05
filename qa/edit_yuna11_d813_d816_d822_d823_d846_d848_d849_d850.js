// W2 優奈の11字行（d813・d816・d822・d823・d846・d848・d849・d850）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は36件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d813 は榊（face/char なし）、元の後続は jump=d530。
//   d816 は榊（face/char なし）、元の後続は jump=d206。
//   d822 は白鳥（face/char なし）、元の後続は jump=d112。
//   d823 は園田（face/char なし）、元の後続は jump=d225b。
//   d846 は悠太（face/char なし）、元の後続は jump=d366。
//   d848 は優奈（face=sad・char=true）、元の後続は jump=d367。
//   d849 は優奈（face=sad・char=true）、元の後続は jump=d501。
//   d850 は悠太（face/char なし）、元の後続は jump=d397。
// 方式は qa/edit_yuna11_d769_d774_d785_d793_d795_d800_d801_d812.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d813:5「まだご存命」／d816:5「真剣ですね」／d822:4「たっぷり」／d823:3「届けば」／
// d846:3「目録に」／d848:3「本当に」／d849:4「毎週来る」／d850:7「あのおじいさん」。
// 新規ノード d1327〜d1334（優奈、既存の d 番号の最大値は 1326）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d813_d816_d822_d823_d846_d848_d849_d850.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd813', 'd1327', 5, 'まだご存命', 'なんですか。'],
  ['yuna', 'd816', 'd1328', 5, '真剣ですね', '、お二人とも'],
  ['yuna', 'd822', 'd1329', 4, 'たっぷり', '淹れてあります'],
  ['yuna', 'd823', 'd1330', 3, '届けば', '負けないんだな。'],
  ['yuna', 'd846', 'd1331', 3, '目録に', '無いんですよね。'],
  ['yuna', 'd848', 'd1332', 3, '本当に', '忘れてください。'],
  ['yuna', 'd849', 'd1333', 4, '毎週来る', '常連さんです。'],
  ['yuna', 'd850', 'd1334', 7, 'あのおじいさん', 'ですね。'],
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
console.log('OK: split d813/d816/d822/d823/d846/d848/d849/d850 -> d1327..d1334');
