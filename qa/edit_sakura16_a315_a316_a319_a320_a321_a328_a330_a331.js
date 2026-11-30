// W2 桜の16字行（a315・a316・a319・a320・a321・a328・a330・a331）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（14件）。これがその先頭8件。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a315 はさくら face=ecstasy・char=true・r18=true、元の後続は jump=a260。
//   a316 はさくら face=smile・char=true、元の後続は jump=a10。
//   a319 は藤堂、元の後続は jump=a173。a320 は藤堂、元の後続は jump=a180。
//   a321 はさくら face=serious・char=true、元の後続は jump=a303。
//   a328 は藤堂、元の後続は jump=a305。a330 はさくら face=laugh・char=true、元の後続は jump=a275。
//   a331 はさくら face=smile・char=true、元の後続は jump=a273。いずれも end なし。
// 方式は qa/edit_sakura16_a242_a274_a283_a286_a288_a299_a306_a312.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// a315 は cut=7（「もっと、悠太を」／「感じたい……あんっ」。「……」は2文字）。
// a316 は cut=9（「悠太も、昔よりずっ」／「と大人っぽいよ」）。
// a319 は cut=9（「一週間、待ちます。」／「それが限度です」）。
// a320 は cut=9（「分からないものは、」／「大きく見えます」）。
// a321 は cut=8（「わたしはずっと、」／「守り番だったの。」）。
// a328 は cut=8（「あのフィルムは、」／「私の家の恥です。」）。
// a330 は cut=8（「時間を置くほど、」／「幸せが濃くなるの」）。
// a331 は cut=9（「誰かを守れる子に、」／「なりますように」）。
// 新規ノード a476〜a483（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a315_a316_a319_a320_a321_a328_a330_a331.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a315', 'a476', 7, 'もっと、悠太を', '感じたい……あんっ'],
  ['sakura', 'a316', 'a477', 9, '悠太も、昔よりずっ', 'と大人っぽいよ'],
  ['sakura', 'a319', 'a478', 9, '一週間、待ちます。', 'それが限度です'],
  ['sakura', 'a320', 'a479', 9, '分からないものは、', '大きく見えます'],
  ['sakura', 'a321', 'a480', 8, 'わたしはずっと、', '守り番だったの。'],
  ['sakura', 'a328', 'a481', 8, 'あのフィルムは、', '私の家の恥です。'],
  ['sakura', 'a330', 'a482', 8, '時間を置くほど、', '幸せが濃くなるの'],
  ['sakura', 'a331', 'a483', 9, '誰かを守れる子に、', 'なりますように'],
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
console.log('OK: split a315/a316/a319/a320/a321/a328/a330/a331 -> a476..a483');
