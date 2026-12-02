// W2 セレナの14字行先頭8件（e322・e326・e337・e344・e384・e415・e417・e419）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena14.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は14字（11件：e322,e326,e337,e344,e384,e415,e417,e419,e426,e432,e434）。
//   桜の最長は13字、凛の最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   e322 はセレナ（face=shy・char=true を後半へ継承）、元の後続は jump=e38。
//   e326 は悠太（face/char なし）、元の後続は jump=e64。
//   e337 は悠太（face/char なし）、元の後続は jump=e148。
//   e344 は悠太（face/char なし）、元の後続は jump=e219。
//   e384 は悠太（face/char なし）、元の後続は jump=e223。
//   e415 は悠太（face/char なし）、元の後続は jump=e90。
//   e417 は悠太（face/char なし）、元の後続は jump=e97。
//   e419 は悠太（face/char なし）、元の後続は jump=e99。
// 方式は qa/edit_serena14_e85_e104_e120_e151_e169_e227_e240_e249.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e578〜e585（セレナ、既存の e 番号の最大値は 577）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena14_e322_e326_e337_e344_e384_e415_e417_e419.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e322', 'e578', 8, '音読だけ、昔から', '得意でして。'],
  ['serena', 'e326', 'e579', 8, 'どういう意味なん', 'だ、それは）'],
  ['serena', 'e337', 'e580', 8, '文句ありますか、', 'アランさん。'],
  ['serena', 'e344', 'e581', 6, '逃げません、', 'グレゴリーさん。'],
  ['serena', 'e384', 'e582', 7, '……最後の夜ま', 'で演技ですか。'],
  ['serena', 'e415', 'e583', 7, '鍵そのものじゃ', 'ないんですか？'],
  ['serena', 'e417', 'e584', 8, '喉から手が出る、', 'が正解です。'],
  ['serena', 'e419', 'e585', 8, 'この間違い、絶対', 'わざとだろ）'],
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
console.log('OK: split e322/e326/e337/e344/e384/e415/e417/e419 -> e578..e585');
