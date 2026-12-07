// W2 美咲の11字行（b797・b798・b799・b804・b809・b810・b840・b841）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（28件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b797 は藤井（face/char なし）、元の後続は jump=b570。
//   b798 は美咲（face=sad・char=true）、元の後続は jump=b312。
//   b799 は美咲（face=serious）、元の後続は jump=b407。
//   b804 は店長（face/char なし）、元の後続は jump=b581。
//   b809 は相沢（face/char なし）、元の後続は jump=b305。
//   b810 は悠太（face/char なし）、元の後続は jump=b436。
//   b840 は美咲（face=sad）、元の後続は jump=b575。
//   b841 は藤井（face/char なし）、元の後続は jump=b367。
// 方式は qa/edit_misaki11_b730_b739_b744_b756_b761_b777_b783_b784.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b797:4「どっかで」／b798:7「今夜のことは、」／b799:3「それ、」／b804:3「傘ごと」／
// b809:4「私は彼の」／b810:3「言葉、」／b840:6「今どうしてる」／b841:4「あたしが」。
// 新規ノード b1322〜b1329（美咲、既存の b 番号の最大値は 1321）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b797_b798_b799_b804_b809_b810_b840_b841.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b797', 'b1322', 4, 'どっかで', '見た顔だねえ。'],
  ['misaki', 'b798', 'b1323', 7, '今夜のことは、', '内緒ね。'],
  ['misaki', 'b799', 'b1324', 3, 'それ、', '個人情報ですよ。'],
  ['misaki', 'b804', 'b1325', 3, '傘ごと', '引き継いだんだ。'],
  ['misaki', 'b809', 'b1326', 4, '私は彼の', '隣にいました。'],
  ['misaki', 'b810', 'b1327', 3, '言葉、', '見つかりません。'],
  ['misaki', 'b840', 'b1328', 6, '今どうしてる', 'んだろう。'],
  ['misaki', 'b841', 'b1329', 4, 'あたしが', '送ったんだよ。'],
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
console.log('OK: split b797/b798/b799/b804/b809/b810/b840/b841 -> b1322..b1329');
