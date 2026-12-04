// W2 美咲の12字行先頭8件（b258・b273・b279・b295・b297・b303・b316・b324）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は80件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b258 は美咲（face=smile・char=true）、元の後続は jump=b502。
//   b273 は悠太（r18=true）、元の後続は jump=b505。
//   b279 は悠太（face/char なし）、元の後続は jump=b553。
//   b295 は悠太（face/char なし）、元の後続は jump=b04。
//   b297 は美咲（face=sad・char なし）、元の後続は jump=b182。
//   b303 は悠太（face/char なし）、元の後続は jump=b648。
//   b316 は店長（face/char なし）、元の後続は jump=b132。
//   b324 は悠太（face/char なし、先頭は全角空白）、元の後続は jump=b10。
// 方式は qa/edit_misaki12_b145_b176_b177_b179_b185_b227_b246_b252.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b258:5「悠太くん。」／b273:5「美咲さん、」／
// b279:6「（五年待った」／b295:5「唐揚げなら」／b297:4「この字、」／
// b303:7「……引き継ぐ、」／b316:4「座って、」／b324:5「　ずぶ濡れ」）。
// 新規ノード b1154〜b1161（美咲、既存の b 番号の最大値は 1153）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b258_b273_b279_b295_b297_b303_b316_b324.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b258', 'b1154', 5, '悠太くん。', '廃棄、出たよ。'],
  ['misaki', 'b273', 'b1155', 5, '美咲さん、', '綺麗です……。'],
  ['misaki', 'b279', 'b1156', 6, '（五年待った', '人の寝顔だ。'],
  ['misaki', 'b295', 'b1157', 5, '唐揚げなら', '当たりの日です'],
  ['misaki', 'b297', 'b1158', 4, 'この字、', 'お父さんの字だよ'],
  ['misaki', 'b303', 'b1159', 7, '……引き継ぐ、', 'って何を。'],
  ['misaki', 'b316', 'b1160', 4, '座って、', '落ち着いて聞いて'],
  ['misaki', 'b324', 'b1161', 5, '　ずぶ濡れ', 'じゃないですか'],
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
console.log('OK: split b258/b273/b279/b295/b297/b303/b316/b324 -> b1154..b1161');
