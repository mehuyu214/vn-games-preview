// W2 質的改善：美咲編 GOOD ルートへ冒頭モチーフ「自販機」の
// 回収場面を挿入
// 診断（本ラン着手前）：他作品の冒頭と結末の対句確認で、美咲編冒頭
// b01「通りの向かいの自販機だけが、誰もいない歩道を青白く照らして
// いた」の「自販機」は本文中でこの1件のみで、GOOD 結末側に回収が
// なかった（蛍光灯は b01/b172/b1506 の3件で継続描写あり。桜の時計台・
// 五分・鐘は各6〜9件、優奈の棚卸しは5件で回収済み側）。
// 対応：GOOD ルート「一年後・朝」b282 と b283 の間に新規14ノード
// b1532〜b1545 を挿入。開店の朝、通りの向かいの自販機は朝の光で
// 目立たなくなり、代わりに二人の店が朝を照らす、と結ぶ。
// b282 へは GOOD ルートからのみ到達するため NORMAL に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_vending_b1532.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const NODES = [
  ['b1532', '', '通りの向かいに、あの自販機があった。深夜の雨の中で青白く光っていた明かりは、朝の光の中ではもう目立たない。', 'b1533'],
  ['b1533', '美咲', 'あの自販機、', 'b1534'],
  ['b1534', '美咲', 'まだあるね。', 'b1535'],
  ['b1535', '悠太', '深夜0時の雨の日、', 'b1536'],
  ['b1536', '悠太', '誰もいない歩道を', 'b1537'],
  ['b1537', '悠太', '照らしてましたね', 'b1538'],
  ['b1538', '美咲', '今は明るくて', 'b1539'],
  ['b1539', '美咲', '目立たないね', 'b1540'],
  ['b1540', '悠太', '代わりに、ここが', 'b1541'],
  ['b1541', '悠太', '朝を照らします', 'b1542'],
  ['b1542', '美咲', 'ふふ、じゃあ', 'b1543'],
  ['b1543', '美咲', '私たちは', 'b1544'],
  ['b1544', '美咲', '朝の自販機だね', 'b1545'],
  ['b1545', '', '美咲は笑って、並ぶ人たちへ手を振った。誰もいなかった歩道に、今は朝ごはんを待つ声が満ちていた。', 'b283'],
];

const b282 = g.scenes.find(n => n.id === 'b282');
if (!b282) throw new Error('anchor not found');
if (b282.jump) throw new Error(`b282.jump mismatch: ${b282.jump}`);
if (!g.scenes.some(n => n.id === 'b283')) throw new Error('b283 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

b282.jump = 'b1532';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'b1533') { node.face = 'smile'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b282 -> b1532..b1545 -> b283 (14 new nodes)');
