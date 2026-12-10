// W2 セレナの10字行先頭8件（e480・e498・e501・e506・e509・e542・e543・e615）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（9件：e480・e498・e501・e506・e509・e542・e543・e615・e621）。
//   他作品は前ラン（15:46）時点の実測から変化なし（桜・美咲・凛・優奈の台詞最長9字）。
//   11字超は全作品で0件。残り1件（e621）は次回分。
//   e480 はセレナ（face=surprise・char=true を後半へ継承）、元の後続は jump=e149。
//   e498 は悠太（face/char なし）、元の後続は jump=e226。
//   e501 はセレナ（face=love・char=true を後半へ継承）、元の後続は jump=e253。
//   e506 はグレゴリー（face/char なし）、元の後続は jump=e70。
//   e509 は悠太（face/char なし）、元の後続は jump=e94。
//   e542 はアラン（face/char なし）、元の後続は jump=e274。
//   e543 は悠太（face/char なし）、元の後続は jump=e395。
//   e615 はベルタ（face/char なし）、元の後続は jump=e460。
// 方式は qa/edit_serena10_e358_e364_e376_e391_e392_e397_e430_e468.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e480:5「　今のは、」／e498:5「全部、受け」／e501:5「審査抜きで」／e506:4「手厳しい」／
// e509:5「上手なのに」／e542:5「残念だな、」／e543:4「お世話に」／e615:5「お見送りは」。
// 新規ノード e793〜e800（セレナ、既存の e 番号の最大値は 792）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e480_e498_e501_e506_e509_e542_e543_e615.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e480', 'e793', 5, '　今のは、', 'その……。'],
  ['serena', 'e498', 'e794', 5, '全部、受け', '止めます。'],
  ['serena', 'e501', 'e795', 5, '審査抜きで', '、心から。'],
  ['serena', 'e506', 'e796', 4, '手厳しい', '判定ですね。'],
  ['serena', 'e509', 'e797', 5, '上手なのに', '、ですか？'],
  ['serena', 'e542', 'e798', 5, '残念だな、', '二人とも。'],
  ['serena', 'e543', 'e799', 4, 'お世話に', 'なりました。'],
  ['serena', 'e615', 'e800', 5, 'お見送りは', '玄関まで。'],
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
console.log('OK: split e480/e498/e501/e506/e509/e542/e543/e615 -> e793..e800');
