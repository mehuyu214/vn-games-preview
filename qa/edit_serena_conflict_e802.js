// W2 質的改善：セレナ編GOODルートへ小さな対立シーンを挿入（E1/D1対応）
// 診断（本ラン着手前）：現行セレナ編は告白後に物語的な対立・障害が皆無。
// 反対0件／喧嘩0件／すれ違い0件／誤解0件／怒った0件。不安1件（e246の地の文のみ）。
// 挿入位置：朝の場面の末尾 e502（悠太「安心する）」）と「数ヶ月後」の e266 の間。
// e502 へは e612 からのみ到達し、e266 へは e502 からのみ到達するため、GOODルート専用で
// NORMALルート（e270〜e285/e286/e560）には影響しない。
// 内容：式の準備が始まった数日後、悠太がつい雇われの顔に戻って半歩下がる。
// セレナがそれを咎め、悠太が謝って横に並ぶと約束する。身分差の残り香を
// 会話で解消する小さな対立で、告白直後ではなく初夜の翌朝の後の場面に置く。
// 方式：既存ノードID不変。e502.jump を e266→e802 へ変更し、新規ノード e802〜e820 を
// scenes 配列末尾へ追加。末尾ノード e820 の jump は e266。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 地の文 e802 はフォールスルー（配列上の次ノード e803 へ。地の文に jump がある前例は
// ないため付けない）。e820 は地の文だが e266 へ戻る必要があるため jump を付ける
// （verify_data の遷移規則では jump 優先で、エンジンと同一）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_serena_conflict_e802.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, face, jump]（jump が null の地の文はフォールスルー）
const NEW = [
  ['e802', '', '数日後、式の準備が始まった。招待客の名簿を前に、俺はつい雇われの顔に戻っていた。セレナの横に並ぶのではなく、半歩後ろに下がってしまう。彼女はそれを見逃さなかった。昼下がりの庭で、彼女は立ち止まり、俺を振り返った。', null, null],
  ['e803', 'セレナ', '悠太、どうして', 'serious', 'e804'],
  ['e804', 'セレナ', '一歩下がるの。', 'serious', 'e805'],
  ['e805', 'セレナ', 'わたしの横に', 'serious', 'e806'],
  ['e806', 'セレナ', '並びなさい。', 'serious', 'e807'],
  ['e807', '悠太', 'だって、俺は', null, 'e808'],
  ['e808', '悠太', '雇われの身で', null, 'e809'],
  ['e809', '悠太', '……癖なんだ。', null, 'e810'],
  ['e810', 'セレナ', 'もう雇われじゃ', 'serious', 'e811'],
  ['e811', 'セレナ', 'ないでしょ。', 'serious', 'e812'],
  ['e812', 'セレナ', 'わたしの夫に', 'serious', 'e813'],
  ['e813', 'セレナ', 'なる人でしょ。', 'serious', 'e814'],
  ['e814', '悠太', '……そうだな。', null, 'e815'],
  ['e815', '悠太', 'ごめん、セレナ。', null, 'e816'],
  ['e816', '悠太', '横に、並ぶよ。', null, 'e817'],
  ['e817', 'セレナ', 'ふふ、よろしい。', 'love', 'e818'],
  ['e818', 'セレナ', 'それでこそ、', 'love', 'e819'],
  ['e819', 'セレナ', 'わたしの悠太。', 'love', 'e820'],
  ['e820', '', 'その日から、俺は彼女の横に並ぶ練習を始めた。最初はぎこちなく、やがて自然に。並ぶことが、夫になるということだったのだろう。庭のバラは、見頃を過ぎてもまだ咲いていた。', null, 'e266'],
];

const e502 = g.scenes.find(n => n.id === 'e502');
if (!e502) throw new Error('not found: e502');
if (e502.jump !== 'e266') throw new Error(`e502.jump mismatch: ${e502.jump}`);
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}
// 連続文の読み通し確認（注記用）
const s1 = NEW.slice(1, 5).map(r => r[2]).join('');
const s2 = NEW.slice(5, 8).map(r => r[2]).join('');
const s3 = NEW.slice(8, 12).map(r => r[2]).join('');
const s4 = NEW.slice(12, 15).map(r => r[2]).join('');
const s5 = NEW.slice(15, 18).map(r => r[2]).join('');
console.log('S1:', s1);
console.log('S2:', s2);
console.log('S3:', s3);
console.log('S4:', s4);
console.log('S5:', s5);

e502.jump = 'e802';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'e802') { node.bg = 'garden'; node.loc = '館・庭園'; node.loctime = '昼'; }
  if (face) node.face = face;
  if (name === 'セレナ' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e502 -> e802..e820 -> e266 (19 new nodes)');
