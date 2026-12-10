// W2 質的改善：桜編の題名モチーフ「信号」の伏線と回収を接続
// 診断（本ラン着手前）：題名は『桜色シグナル』だが、本文で「信号」が
// 出るのは NORMAL END の a297「桜色の信号は、まだ青に変わらない」
// の1件のみ。シグナル／交差点／横断も0件で、伏線の提示がなく、
// GOOD ルート側では青に変わる回収もない（回収だけが先行する形）。
// 対応（2箇所挿入、既存ノードID不変）：
//  (1) 伏線 a816〜a827：冒頭、駅前から写真館へ向かう途中（a412→a13）。
//      横断歩道でさくらが「青まで待つの」「桜色の信号、青に変わる
//      瞬間が一番好き」と語る。共通ルートのため NORMAL の a297 も
//      この提示を受ける。
//  (2) 回収 a828〜a841：GOOD ルートの対立シーン末尾 a815 と
//      「季節は巡った」a265 の間。夜の横断歩道で二人で青を待ち、
//      手を繋いで渡る。a815 へは GOOD ルートからのみ到達するため
//      NORMAL ルートには影響しない。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_sakura_signal_a816.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, face, jump]
const SETUP = [
  ['a816', '', '駅前から写真館へ向かう道。横断歩道の信号は赤で、桜の花びらが風に舞っていた。さくらは白線の手前で、ぴたりと止まった。', null, null],
  ['a817', 'さくら', 'ほら、赤だよ', 'smile', 'a818'],
  ['a818', '悠太', '車、来てないけど', null, 'a819'],
  ['a819', 'さくら', 'だめ。青まで待つの', 'serious', 'a820'],
  ['a820', '悠太', '昔から、そうだった', null, 'a821'],
  ['a821', 'さくら', 'うん。待つ時間も、', 'smile', 'a822'],
  ['a822', 'さくら', '写真の一部だよ', 'smile', 'a823'],
  ['a823', '悠太', 'じいちゃんの言葉？', null, 'a824'],
  ['a824', 'さくら', 'そう。桜色の信号、', 'laugh', 'a825'],
  ['a825', 'さくら', '青に変わる瞬間が', 'laugh', 'a826'],
  ['a826', 'さくら', '一番好きなの', 'love', 'a827'],
  ['a827', '', '信号が青に変わり、さくらは少しだけ先を歩いた。五年前と同じ歩幅で、五年前より少しだけ近くを。', null, 'a13'],
];
const PAYOFF = [
  ['a828', '', '帰り道、駅前の横断歩道。信号は赤で、夜桜の花びらが街灯に浮かんでいた。さくらは俺の袖を、そっと掴んだ。', null, null],
  ['a829', 'さくら', '赤だね、悠太', 'smile', 'a830'],
  ['a830', '悠太', '青まで待とう', null, 'a831'],
  ['a831', 'さくら', 'うん。待つ時間も', 'smile', 'a832'],
  ['a832', 'さくら', '二人なら、悪くない', 'shy', 'a833'],
  ['a833', '悠太', '一人で抱えるより', null, 'a834'],
  ['a834', 'さくら', 'ずっと、いいよ', 'love', 'a835'],
  ['a835', 'さくら', 'ほら、変わるよ', 'laugh', 'a836'],
  ['a836', '悠太', '桜色の信号、', null, 'a837'],
  ['a837', '悠太', '青になったな', null, 'a838'],
  ['a838', 'さくら', 'うん。渡ろう、悠太', 'love', 'a839'],
  ['a839', '悠太', 'ああ、手を繋いで', null, 'a840'],
  ['a840', 'さくら', '……うん、繋いで', 'shy', 'a841'],
  ['a841', '', '青信号の下、二人は並んで横断歩道を渡った。待つ時間の先に、進む時間がちゃんとあった。', null, 'a265'],
];

const a412 = g.scenes.find(n => n.id === 'a412');
const a815 = g.scenes.find(n => n.id === 'a815');
if (!a412 || !a815) throw new Error('anchor not found');
if (a412.jump !== 'a13') throw new Error(`a412.jump mismatch: ${a412.jump}`);
if (a815.jump !== 'a265') throw new Error(`a815.jump mismatch: ${a815.jump}`);
const FACES = ['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy', 'wink', 'confused', 'angry'];
for (const [id, name, text, face] of [...SETUP, ...PAYOFF]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !FACES.includes(face)) throw new Error(`unknown face: ${face}`);
}

a412.jump = 'a816';
a815.jump = 'a828';
for (const [id, name, text, face, jump] of [...SETUP, ...PAYOFF]) {
  const node = { id, name, text };
  if (id === 'a816') { node.bg = 'station'; node.loc = '駅前・横断歩道'; node.loctime = '五月・昼'; }
  if (id === 'a828') { node.bg = 'station'; node.loc = '駅前・横断歩道'; node.loctime = '夜'; }
  if (face) node.face = face;
  if (name === 'さくら' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a412 -> a816..a827 -> a13 / a815 -> a828..a841 -> a265 (26 new nodes)');
