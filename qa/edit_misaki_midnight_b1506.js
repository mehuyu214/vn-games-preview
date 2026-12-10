// W2 質的改善：美咲編の題名モチーフ「真夜中のコンビニ」の伏線と回収を接続
// 診断（本ラン着手前）：題名は『真夜中のコンビニ』だが、本文で「真夜中」が
// 出るのは GOOD END 側の b282／b293 の2件のみで、冒頭は「深夜0時」止まり。
// 「コンビニ」も本文3件（b130／b282／b293）で、結末の「真夜中のコンビニから
// 始まった物語は、朝の光の店へ」という回収に対応する提示がなかった。
// 対応（2箇所挿入、既存ノードID不変）：
//  (1) 伏線 b1506〜b1517：冒頭 b01（深夜0時の導入）と b02 の間。
//      美咲が「真夜中のコンビニって、誰かの帰り道なんだよね」「私は、ここで
//      帰る場所を待ってたのかも」と語る。共通ルートのため両ルートに効く。
//  (2) 回収 b1518〜b1531：GOOD ルートの対立シーン末尾 b1505 と
//      「一年後」b282 の間。計画書に『朝ごはんの店』と書いた夜、
//      「真夜中のコンビニから朝の店へ」「今度は私が誰かを待つ番」と結ぶ。
//      b1505 へは GOOD ルートからのみ到達するため NORMAL には影響しない。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_misaki_midnight_b1506.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, face, jump]
const SETUP = [
  ['b1506', '', '時計の針が重なった。雨音と蛍光灯の唸りだけの店内で、美咲さんは窓の向こうの暗い通りを眺めていた。', null, 'b1507'],
  ['b1507', '美咲', '真夜中の', 'smile', 'b1508'],
  ['b1508', '美咲', 'コンビニって、', 'smile', 'b1509'],
  ['b1509', '美咲', '誰かの帰り道', 'smile', 'b1510'],
  ['b1510', '美咲', 'なんだよね。', 'smile', 'b1511'],
  ['b1511', '悠太', '帰り道、ですか。', null, 'b1512'],
  ['b1512', '美咲', 'うん。家に帰る前に', 'shy', 'b1513'],
  ['b1513', '美咲', '寄る場所、みたいな', 'shy', 'b1514'],
  ['b1514', '悠太', '美咲さんは？', null, 'b1515'],
  ['b1515', '美咲', '私は、ここで', 'sad', 'b1516'],
  ['b1516', '美咲', '帰る場所を待ってた', 'sad', 'b1517'],
  ['b1517', '', '言いかけて、美咲さんは笑ってごまかした。廃棄の棚へ向き直る背中が、少しだけ小さく見えた。', null, 'b02'],
];
const PAYOFF = [
  ['b1518', '', '計画書の余白の『朝ごはんの店』を、二人でしばらく眺めていた。窓の外は、まだ真夜中だった。', null, 'b1519'],
  ['b1519', '美咲', '真夜中の', 'smile', 'b1520'],
  ['b1520', '美咲', 'コンビニから', 'smile', 'b1521'],
  ['b1521', '美咲', '朝の店へ、か。', 'laugh', 'b1522'],
  ['b1522', '悠太', '帰り道の先に', null, 'b1523'],
  ['b1523', '悠太', '朝ごはんがある。', null, 'b1524'],
  ['b1524', '美咲', 'うん。今度は私が', 'love', 'b1525'],
  ['b1525', '美咲', '誰かを待つ番だね', 'love', 'b1526'],
  ['b1526', '悠太', '二人で、ですよ。', null, 'b1527'],
  ['b1527', '美咲', 'そうだね、二人で', 'love', 'b1528'],
  ['b1528', '美咲', '待って、迎えよう', 'smile', 'b1529'],
  ['b1529', '悠太', '帰る場所を、', null, 'b1530'],
  ['b1530', '悠太', '一緒に作りましょう', null, 'b1531'],
  ['b1531', '', '美咲は頷いて、計画書の次のページを開いた。真夜中の先にある朝を、二人の字で書き始めた。', null, 'b282'],
];

const b01 = g.scenes.find(n => n.id === 'b01');
const b1505 = g.scenes.find(n => n.id === 'b1505');
if (!b01 || !b1505) throw new Error('anchor not found');
if (b01.jump) throw new Error(`b01.jump mismatch: ${b01.jump}`);
if (b1505.jump !== 'b282') throw new Error(`b1505.jump mismatch: ${b1505.jump}`);
const FACES = ['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy', 'wink', 'confused', 'angry'];
for (const [id, name, text, face] of [...SETUP, ...PAYOFF]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !FACES.includes(face)) throw new Error(`unknown face: ${face}`);
}

b01.jump = 'b1506';
b1505.jump = 'b1518';
for (const [id, name, text, face, jump] of [...SETUP, ...PAYOFF]) {
  const node = { id, name, text };
  if (id === 'b1506') { node.bg = 'store'; node.loc = 'コンビニ・店内'; node.loctime = '深夜0時'; }
  if (id === 'b1518') { node.bg = 'room'; node.loc = '美咲の部屋'; node.loctime = '真夜中'; }
  if (face) node.face = face;
  if (name === '美咲' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b01 -> b1506..b1517 -> b02 / b1505 -> b1518..b1531 -> b282 (26 new nodes)');
