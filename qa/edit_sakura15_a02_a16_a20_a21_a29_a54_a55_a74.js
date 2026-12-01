// W2 桜の15字行先頭8件（a02・a16・a20・a21・a29・a54・a55・a74）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（59件：a02・a16・a20・a21・a29・a54・a55・a74・a76・a77・a80・a85・a95・a97・a107・a110・a118・a121・a144・a145・a148・a154・a157・a162・a165・a196・a204・a217・a222・a225・a226・a243・a246・a253・a257・a268・a269・a276・a290・a303・a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a02 はさくら face=surprise・char=true、元の後続は a03（逐次）。a16 はミキ、元の後続は a17（逐次）。
//   a20 は店主、元の後続は jump=a372。a21 は悠太、元の後続は jump=a344。
//   a29 はさくら face=smile・char=true、元の後続は a30（逐次）。a54 はさくら face=serious・char=true、元の後続は jump=a58。
//   a55 は悠太、元の後続は jump=a322。a74 はミキ、元の後続は a75（逐次）。
// 方式は qa/edit_serena16_e238_e267_e273_e282_e284.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a490〜a497（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a02_a16_a20_a21_a29_a54_a55_a74.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a02', 'a490', 8, 'あ、悠太……！　', 'ほんとに悠太だ'],
  ['sakura', 'a16', 'a491', 7, 'え、悠太って、', 'あの悠太先輩！？'],
  ['sakura', 'a20', 'a492', 9, 'ワシは店主の権藤。', 'よろしくな。'],
  ['sakura', 'a21', 'a493', 11, '（コーヒー……だよな、', 'これ）。'],
  ['sakura', 'a29', 'a494', 11, 'じゃあ、また会えるね。', '毎日でも'],
  ['sakura', 'a54', 'a495', 6, 'うん。でも、', '悪いことじゃないの'],
  ['sakura', 'a55', 'a496', 11, '（今聞いても、答えない', '顔だ）。'],
  ['sakura', 'a74', 'a497', 8, 'はいはい、暗室で', '二人きり禁止ー'],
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
console.log('OK: split a02/a16/a20/a21/a29/a54/a55/a74 -> a490..a497');
