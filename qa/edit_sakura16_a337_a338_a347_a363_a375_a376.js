// W2 桜の16字行残り6件（a337・a338・a347・a363・a375・a376）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（6件）。これで桜の16字行は0件になる。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a337 は店主、元の後続は jump=a223。
//   a338 はさくら face=pleasure・char=true・r18=true、元の後続は jump=a258。
//   a347 は悠太、元の後続は jump=a135。a363 は悠太、元の後続は jump=a194。
//   a375 はさくら face=serious・char=true、元の後続は jump=a247。
//   a376 はさくら face=serious・char=true、元の後続は jump=a38。いずれも end なし。
// 方式は qa/edit_sakura16_a315_a316_a319_a320_a321_a328_a330_a331.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// a337 は cut=8（「墓まで持っていく」／「つもりだったんだ」）。
// a338 は cut=9（「……ううん、見て。」／「悠太だけは見て」。「……」は2文字）。
// a347 は cut=8（「（声をかけるか、」／「このまま帰るか）」）。
// a363 は cut=8（「開けていいのは、」／「俺だけってことか」）。
// a375 は cut=8（「時間を置くほど、」／「像が濃くなったの」）。
// a376 は cut=11（「未現像の古いロールは、」／「ありません」）。
// 新規ノード a484〜a489（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a337_a338_a347_a363_a375_a376.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a337', 'a484', 8, '墓まで持っていく', 'つもりだったんだ'],
  ['sakura', 'a338', 'a485', 9, '……ううん、見て。', '悠太だけは見て'],
  ['sakura', 'a347', 'a486', 8, '（声をかけるか、', 'このまま帰るか）'],
  ['sakura', 'a363', 'a487', 8, '開けていいのは、', '俺だけってことか'],
  ['sakura', 'a375', 'a488', 8, '時間を置くほど、', '像が濃くなったの'],
  ['sakura', 'a376', 'a489', 11, '未現像の古いロールは、', 'ありません'],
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
console.log('OK: split a337/a338/a347/a363/a375/a376 -> a484..a489');
