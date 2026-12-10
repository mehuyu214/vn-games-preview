// W2 質的改善：美咲編 NORMAL ルートへ冒頭モチーフ「自販機／
// 真夜中のコンビニ」の未回収場面を挿入
// 診断（本ラン着手前）：美咲編冒頭 b01「通りの向かいの自販機だけが、
// 誰もいない歩道を青白く照らしていた」、b1507-b1516 で「真夜中の
// コンビニって、誰かの帰り道なんだよね」「私は、ここで帰る場所を
// 待ってた」と提示。GOOD ルートでは b1532-b1545（自販機）と
// b1518-b1531（真夜中）で回収済みだが、NORMAL ルート b257-b260 は
// 傘と唐揚げ供養の回収のみで、自販機・真夜中の提示への言及が
// 一切なかった（「自販機」は b01 と GOOD 回収の計4件のみ）。
// 対応：NORMAL ルート末尾 b1281 と b260（NORMAL END）の間に新規
// 14ノード b1546〜b1559 を挿入。移った先の店でも通りの向かいの
// 自販機が青白く歩道を照らし、美咲が「真夜中のコンビニは誰かの
// 帰り道」と言い直して、帰る場所を待つ夜勤が続く b260 へつなぐ。
// b1281 へは NORMAL ルートからのみ到達するため GOOD に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_normal_vending_b1546.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const NODES = [
  ['b1546', '', '店を出ると、通りの向かいの自販機だけが、誰もいない歩道を青白く照らしていた。店が変わっても、その明かりだけは前の店の夜と何ひとつ変わらなかった。', 'b1547'],
  ['b1547', '美咲', 'ねえ、悠太くん', 'b1548'],
  ['b1548', '悠太', 'はい、美咲さん', 'b1549'],
  ['b1549', '美咲', '真夜中の', 'b1550'],
  ['b1550', '美咲', 'コンビニって、', 'b1551'],
  ['b1551', '美咲', '誰かの帰り道', 'b1552'],
  ['b1552', '美咲', 'なんだよね', 'b1553'],
  ['b1553', '悠太', '……覚えてます', 'b1554'],
  ['b1554', '悠太', 'その言葉', 'b1555'],
  ['b1555', '美咲', '私の帰り道は、', 'b1556'],
  ['b1556', '美咲', 'まだ途中かな', 'b1557'],
  ['b1557', '悠太', '（言いたいことは', 'b1558'],
  ['b1558', '悠太', 'あるのに）', 'b1559'],
  ['b1559', '', '美咲さんは自販機の明かりに背を向けて、店の入口へ戻っていった。帰る場所を待つ真夜中の夜勤は、今夜も静かに続いていく。', 'b260'],
];

const anchor = g.scenes.find(n => n.id === 'b1281');
if (!anchor) throw new Error('anchor not found');
if (anchor.jump !== 'b260') throw new Error(`b1281.jump mismatch: ${anchor.jump}`);
if (!g.scenes.some(n => n.id === 'b260')) throw new Error('b260 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

anchor.jump = 'b1546';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'b1547') { node.face = 'smile'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1281 -> b1546..b1559 -> b260 (14 new nodes)');
