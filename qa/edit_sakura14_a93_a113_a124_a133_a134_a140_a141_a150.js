// W2 桜の14字行の次の8件（a93・a113・a124・a133・a134・a140・a141・a150）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura14.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は14字（37件：a93,a113,a124,a133,a134,a140,a141,a150,a166,a182,a184,a188,a205,a212,a218,a221,a228,a230,a235,a244,a250,a260,a262,a287,a296,a300,a304,a318,a335,a343,a348,a351,a356,a358,a359,a365,a367）。
//   凛の最長は14字（61件）、セレナの最長は14字（27件）、美咲・優奈は0件。15字超は全作品で0件。
// 方式は qa/edit_sakura14_a06_a07_a27_a36_a39_a64_a73_a78.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a557〜a564（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura14_a93_a113_a124_a133_a134_a140_a141_a150.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a93', 'a557', 6, '店主が昼寝。', 'で、抜けてきた。'],
  ['sakura', 'a113', 'a558', 8, 'いいの。写真は、', '逃げないから'],
  ['sakura', 'a124', 'a559', 7, '店主、壁一面、', '借りられますか'],
  ['sakura', 'a133', 'a560', 7, '……よいしょ。', 'ここなら、誰も'],
  ['sakura', 'a134', 'a561', 9, '（あの缶を、移して', 'るのか）。'],
  ['sakura', 'a140', 'a562', 9, '……うん。たぶん、', 'これのこと'],
  ['sakura', 'a141', 'a563', 5, '約束なの。', 'おじいちゃんとの。'],
  ['sakura', 'a150', 'a564', 5, 'うん。……', 'おじいちゃんはね。'],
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
console.log('OK: split a93,a113,a124,a133,a134,a140,a141,a150 -> a557-a564');
