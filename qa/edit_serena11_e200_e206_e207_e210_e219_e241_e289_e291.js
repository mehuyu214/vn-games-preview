// W2 セレナの11字行（e200・e206・e207・e210・e219・e241・e289・e291）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は36件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e200 は悠太（face/char なし）、元の後続は jump=e492。
//   e206 はセレナ（face=love・char=true）、元の後続は jump=e381。
//   e207 は悠太（face/char なし）、元の後続は jump=e438。
//   e210 は悠太（face/char なし）、元の後続は jump=e439。
//   e219 はセレナ（face=sleepy・char=true）、元の後続は jump=e345。
//   e241 は悠太（face/char なし）、元の後続は jump=e311。
//   e289 はセレナ（face=shy・char=true）、元の後続は jump=e112。
//   e291 はセレナ（face=smile・char=true）、元の後続は jump=e12。
// 方式は qa/edit_serena11_e126_e128_e155_e158_e164_e177_e188_e199.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e200:7「終わりじゃなく」／e206:6「……もう一度」／e207:5「好きです。」／e210:6「（ベルタさん」／
// e219:6「先生、起きて」／e241:4「一緒に、」／e289:6「していただけ」／e291:6「長旅でお疲れ」。
// 新規ノード e685〜e692（セレナ、既存の e 番号の最大値は 684）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e200_e206_e207_e210_e219_e241_e289_e291.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e200', 'e685', 7, '終わりじゃなく', '、始まり'],
  ['serena', 'e206', 'e686', 6, '……もう一度', '、言って。'],
  ['serena', 'e207', 'e687', 5, '好きです。', '審査抜きで、'],
  ['serena', 'e210', 'e688', 6, '（ベルタさん', '、やっぱり'],
  ['serena', 'e219', 'e689', 6, '先生、起きて', 'ますの？　'],
  ['serena', 'e241', 'e690', 4, '一緒に、', '開けましょう。'],
  ['serena', 'e289', 'e691', 6, 'していただけ', 'ませんか。'],
  ['serena', 'e291', 'e692', 6, '長旅でお疲れ', 'でしょう？'],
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
console.log('OK: split e200/e206/e207/e210/e219/e241/e289/e291 -> e685..e692');
