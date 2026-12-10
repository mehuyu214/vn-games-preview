// W2 質的改善：セレナ編GOODルートへバラ園の夢の提示場面を挿入
// 診断（本ラン着手前）：セレナ編でバラ園は e76/e108 の散歩描写のみで、
// 「バラの下で式を挙げたい」という夢の提示が現行文に存在しない。
// ところが GOOD エンディング直前の e266 は「庭のバラの下で式を挙げた」と
// 回収だけが先行しており、伏線と回収が接続していない。
// 挿入位置：対立シーン末尾 e820（庭のバラは見頃を過ぎてもまだ咲いていた）と
// 「数ヶ月後」の e266 の間。e820 へは GOOD ルートからのみ到達するため
// NORMAL ルートには影響しない。
// 内容：式の相談でセレナが子どもの頃からの夢（白いバラに囲まれて横に並ぶ）を
// 語り、悠太が約束する。直後の e266「庭のバラの下で式を挙げた」が回収になる。
// 方式：既存ノードID不変。e820.jump を e266→e821 へ変更し、新規ノード
// e821〜e836 を scenes 配列末尾へ追加。末尾 e836 の jump は e266。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_serena_rose_e821.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, face, jump]
const NEW = [
  ['e821', '', '式の相談は、庭のベンチで始まった。セレナは咲き残る白いバラを見上げ、少しだけ言い淀んでから口を開いた。', null, null],
  ['e822', 'セレナ', '悠太、式はね、', 'shy', 'e823'],
  ['e823', 'セレナ', 'バラの下がいい。', 'shy', 'e824'],
  ['e824', 'セレナ', '子どもの頃から', 'shy', 'e825'],
  ['e825', 'セレナ', 'ずっと夢だったの。', 'shy', 'e826'],
  ['e826', 'セレナ', '白いバラに囲まれて', 'love', 'e827'],
  ['e827', 'セレナ', 'あなたと並ぶの。', 'love', 'e828'],
  ['e828', '悠太', 'いいよ、セレナ。', null, 'e829'],
  ['e829', '悠太', 'バラの下で、', null, 'e830'],
  ['e830', '悠太', '横に並ぼう。', null, 'e831'],
  ['e831', 'セレナ', 'ふふ、約束よ。', 'love', 'e832'],
  ['e832', 'セレナ', '逃げちゃだめよ。', 'love', 'e833'],
  ['e833', '悠太', '逃げないよ。', null, 'e834'],
  ['e834', '悠太', '一生、横にいる。', null, 'e835'],
  ['e835', 'セレナ', '……ありがとう。', 'love', 'e836'],
  ['e836', '', '彼女の笑顔とバラの香りが、その日の庭に満ちていた。夢は、もう遠いものではなかった。', null, 'e266'],
];

const e820 = g.scenes.find(n => n.id === 'e820');
if (!e820) throw new Error('not found: e820');
if (e820.jump !== 'e266') throw new Error(`e820.jump mismatch: ${e820.jump}`);
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}
console.log('S1:', NEW.slice(1, 7).map(r => r[2]).join(''));
console.log('S2:', NEW.slice(7, 10).map(r => r[2]).join(''));
console.log('S3:', NEW.slice(10, 12).map(r => r[2]).join(''));
console.log('S4:', NEW.slice(12, 14).map(r => r[2]).join(''));

e820.jump = 'e821';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'e821') { node.bg = 'garden'; node.loc = '館・庭園'; node.loctime = '昼'; }
  if (face) node.face = face;
  if (name === 'セレナ' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e820 -> e821..e836 -> e266 (16 new nodes)');
