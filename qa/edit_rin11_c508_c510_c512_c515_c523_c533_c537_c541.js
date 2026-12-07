// W2 凛の11字行（c508・c510・c512・c515・c523・c533・c537・c541）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（45件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c508 は悠太（face/char なし）、元の後続は jump=c790。
//   c510 は悠太（face/char なし）、元の後続は jump=c29。
//   c512 は悠太（face/char なし）、元の後続は jump=c791。
//   c515 は悠太（face/char なし）、元の後続は jump=c144。
//   c523 は悠太（face/char なし）、元の後続は jump=c280。
//   c533 は小野寺（face/char なし）、元の後続は jump=c313。
//   c537 は凛（face=smile・char=true）、元の後続は jump=c118。
//   c541 は悠太（face/char なし）、元の後続は jump=c394。
// 方式は qa/edit_rin11_c457_c463_c466_c470_c472_c487_c495_c501.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c508:5「最初の共同」／c510:7「お願いします、」／c512:6「文句は言わせ」／c515:7「出す気ですか、」／
// c523:6「俺たちには、」／c533:5「ありがとう」／c537:4「もう逃げ」／c541:6「究も終わって」。
// 新規ノード c1043〜c1050（凛、既存の c 番号の最大値は 1042）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c508_c510_c512_c515_c523_c533_c537_c541.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c508', 'c1043', 5, '最初の共同', '研究ですね、'],
  ['rin', 'c510', 'c1044', 7, 'お願いします、', '凛さん。'],
  ['rin', 'c512', 'c1045', 6, '文句は言わせ', 'ませんよ、'],
  ['rin', 'c515', 'c1046', 7, '出す気ですか、', '本気で。'],
  ['rin', 'c523', 'c1047', 6, '俺たちには、', '最後まで。'],
  ['rin', 'c533', 'c1048', 5, 'ありがとう', 'ございます、'],
  ['rin', 'c537', 'c1049', 4, 'もう逃げ', 'られないわよ。'],
  ['rin', 'c541', 'c1050', 6, '究も終わって', 'しまう……'],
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
console.log('OK: split c508/c510/c512/c515/c523/c533/c537/c541 -> c1043..c1050');
