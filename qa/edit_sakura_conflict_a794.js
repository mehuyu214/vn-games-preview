// W2 質的改善：桜編GOODルートへ小さな対立シーンを挿入
// 診断（本ラン着手前）：桜編は告白後に対立・障害が皆無
// （反対1件は a05「花屋は反対側だ」のみ、喧嘩・すれ違い・誤解・怒った・不安は0件）。
// 告白（a246）から「季節は巡った」a265 まで直線で、関係の摩擦が描かれていない。
// 挿入位置：初夜の夜 a264 と「季節は巡った」a265 の間。
// a264 へは GOOD ルートからのみ到達するため NORMAL ルートには影響しない。
// 内容：数日後、悠太が店の赤字を一人で抱えて連日暗室に残り、
// さくらが「一人で抱える方が心配」と咎め、二人で現像すると約束する。
// 方式：既存ノードID不変。a264.jump を a794 へ設定し、新規ノード
// a794〜a815 を scenes 配列末尾へ追加。末尾 a815 の jump は a265。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_sakura_conflict_a794.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, face, jump]
const NEW = [
  ['a794', '', '数日後、閉館後の写真館。悠太は連日、暗室に残って作業をしていた。さくらは扉の前で、しばらく黙って立っていた。', null, null],
  ['a795', 'さくら', '悠太、また一人で', 'serious', 'a796'],
  ['a796', 'さくら', '残ってる。', 'serious', 'a797'],
  ['a797', '悠太', 'ああ、少しだけ。', null, 'a798'],
  ['a798', 'さくら', '少し、じゃない。', 'serious', 'a799'],
  ['a799', 'さくら', '三日続いてる。', 'serious', 'a800'],
  ['a800', '悠太', '……ごめん。', null, 'a801'],
  ['a801', 'さくら', '謝らないで。', 'sad', 'a802'],
  ['a802', 'さくら', '理由を聞かせて。', 'sad', 'a803'],
  ['a803', '悠太', '店の赤字が、', null, 'a804'],
  ['a804', '悠太', '頭から離れなくて。', null, 'a805'],
  ['a805', 'さくら', '言ってよ、悠太。', 'sad', 'a806'],
  ['a806', '悠太', '心配させたく', null, 'a807'],
  ['a807', '悠太', 'なかったんだ。', null, 'a808'],
  ['a808', 'さくら', '一人で抱える方が', 'serious', 'a809'],
  ['a809', 'さくら', '心配なの。', 'shy', 'a810'],
  ['a810', '悠太', '……そうだな。', null, 'a811'],
  ['a811', '悠太', 'これからは言う。', null, 'a812'],
  ['a812', 'さくら', '約束だよ。', 'smile', 'a813'],
  ['a813', 'さくら', '二人で現像するの。', 'love', 'a814'],
  ['a814', '悠太', 'ああ、約束だ。', null, 'a815'],
  ['a815', '', 'さくらは暗室の赤い灯の下で、小さく笑った。二人の影が、同じ壁に並んで落ちていた。', null, 'a265'],
];

const a264 = g.scenes.find(n => n.id === 'a264');
if (!a264) throw new Error('not found: a264');
if (a264.jump) throw new Error(`a264.jump mismatch: ${a264.jump}`);
const idx264 = g.scenes.findIndex(n => n.id === 'a264');
if (g.scenes[idx264 + 1].id !== 'a265') throw new Error('a264 next is not a265');
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}
console.log('S1:', NEW.slice(1, 3).map(r => r[2]).join(''));
console.log('S2:', NEW.slice(4, 6).map(r => r[2]).join(''));
console.log('S3:', NEW.slice(9, 11).map(r => r[2]).join(''));
console.log('S4:', NEW.slice(14, 16).map(r => r[2]).join(''));
console.log('S5:', NEW.slice(17, 19).map(r => r[2]).join(''));

a264.jump = 'a794';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'a794') { node.bg = 'room'; node.loc = '写真館・暗室前'; node.loctime = '夜'; }
  if (face) node.face = face;
  if (name === 'さくら' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a264 -> a794..a815 -> a265 (22 new nodes)');
