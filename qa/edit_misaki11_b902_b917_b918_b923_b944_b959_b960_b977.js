// W2 美咲の11字行（b902・b917・b918・b923・b944・b959・b960・b977）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（12件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b902 は美咲（face=serious）、元の後続は jump=b178。
//   b917 は美咲（face=serious）、元の後続は jump=b525。
//   b918 は藤井（face/char なし）、元の後続は jump=b314。
//   b923 は相沢（face/char なし）、元の後続は jump=b654。
//   b944 は悠太（face/char なし）、元の後続は jump=b149。
//   b959 は店長（face/char なし）、元の後続は jump=b455。
//   b960 は藤井（face/char なし）、元の後続は jump=b429。
//   b977 は美咲（face=serious）、元の後続は jump=b658。
// 方式は qa/edit_misaki11_b848_b852_b861_b879_b881_b885_b896_b899.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b902:6「……一人は、」／b917:6「あと何回来る」／b918:4「ちゃんと」／b923:6「『あの雨の日」／
// b944:6「本気の話って」／b959:5「先週聞いた」／b960:5「紳士の専属」／b977:7「持ち主が取りに」。
// 新規ノード b1338〜b1345（美咲、既存の b 番号の最大値は 1337）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b902_b917_b918_b923_b944_b959_b960_b977.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b902', 'b1338', 6, '……一人は、', '相沢さんだ'],
  ['misaki', 'b917', 'b1339', 6, 'あと何回来る', 'んですか。'],
  ['misaki', 'b918', 'b1340', 4, 'ちゃんと', '持ってきたよ。'],
  ['misaki', 'b923', 'b1341', 6, '『あの雨の日', 'の傘』は、'],
  ['misaki', 'b944', 'b1342', 6, '本気の話って', 'ことですか'],
  ['misaki', 'b959', 'b1343', 5, '先週聞いた', 'ばかりだよ。'],
  ['misaki', 'b960', 'b1344', 5, '紳士の専属', 'だよ今夜は。'],
  ['misaki', 'b977', 'b1345', 7, '持ち主が取りに', '来たら、'],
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
console.log('OK: split b902/b917/b918/b923/b944/b959/b960/b977 -> b1338..b1345');
