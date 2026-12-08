// W2 桜の10字行（a163・a175・a178・a184・a185・a209・a227・a257）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（37件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は29件になる。
//   a163 はミキ（face/char なし）、元の後続は jump=a395。
//   a175 は藤堂（face/char なし）、元の後続は jump=a400。
//   a178 は悠太（face/char なし）、元の後続は次ノード a179。
//   a184 はミキ（face/char なし）、元の後続は jump=a567。
//   a185 は店主（face/char なし）、元の後続は jump=a384。
//   a209 はさくら（face=surprise・char=true を後半へ継承）、元の後続は次ノード a210。
//   a227 は店主（face/char なし）、元の後続は jump=a385。
//   a257 はさくら（face=pleasure・char=true・r18=true を後半へ継承）、元の後続は jump=a524。
// 方式は qa/edit_sakura10_a101_a104_a139_a145_a149_a153_a158_a162.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a163:4「あんた、」／a175:5「……追って」／a178:6「見たことは、」／a184:5「はいはい、」／
// a185:7「氷はないがな。」／a209:6「おじいちゃん」／a227:8「……決まったな。」／a257:4「んっ……」。
// 新規ノード a757〜a764（桜、既存の a 番号の最大値は 756）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a163_a175_a178_a184_a185_a209_a227_a257.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a163', 'a757', 4, 'あんた、', 'また来たの。'],
  ['sakura', 'a175', 'a758', 5, '……追って', 'くるとは、'],
  ['sakura', 'a178', 'a759', 6, '見たことは、', 'あるのか'],
  ['sakura', 'a184', 'a760', 5, 'はいはい、', '熱いねー。'],
  ['sakura', 'a185', 'a761', 7, '氷はないがな。', '冷たい'],
  ['sakura', 'a209', 'a762', 6, 'おじいちゃん', 'の字……'],
  ['sakura', 'a227', 'a763', 8, '……決まったな。', '一杯'],
  ['sakura', 'a257', 'a764', 4, 'んっ……', '恥ずかしい、'],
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
console.log('OK: split a163/a175/a178/a184/a185/a209/a227/a257 -> a757..a764');
