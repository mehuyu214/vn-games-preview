// W2 質的改善：優奈編 NORMAL ルートへ冒頭モチーフ「棚卸し／
// 数えるだけの簡単なお仕事」の未回収場面を挿入
// 診断（本ラン着手前）：優奈編冒頭 d01「棚卸し。それは、図書館最大の
// 敵である。その名も『数えるだけの簡単なお仕事』」、d05 で優奈が
// 「ええ、簡単です。」と受け、d543/d1117 で悠太が言い直す提示がある。
// しかし NORMAL ルート末尾 d271-d282 は「言えなかった言葉は、きっと
// まだ修理の途中」という修理モチーフの回収のみで、棚卸し・数える
// だけの簡単なお仕事への言及が一切なかった（「棚卸し」は d01/d02/
// d07b/d327/d490 の5件、「数えるだけ」「簡単なお仕事」は各2件で、
// いずれも NORMAL 結末側にない）。
// 対応：NORMAL ルート末尾 d1242「隣にいます」と d282（NORMAL END）の
// 間に新規14ノード d1498〜d1511 を挿入。来月の棚卸しを優奈が
// 「数えるだけの簡単なお仕事」と言い直し、その日も隣にいてください、
// と結んで d282 へつなぐ。d1242 へは NORMAL ルートからのみ到達する
// ため GOOD ルートに影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_normal_inventory_d1498.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const NODES = [
  ['d1498', '', '帰り際、優奈さんは来月の予定表を指でなぞり、小さく笑った。あの棚卸しの日が、また近づいているらしい。', 'd1499'],
  ['d1499', '優奈', '来月は、棚卸し', 'd1500'],
  ['d1500', '優奈', 'ですよ、悠太さん', 'd1501'],
  ['d1501', '悠太', '数えるだけの', 'd1502'],
  ['d1502', '悠太', '簡単なお仕事、', 'd1503'],
  ['d1503', '悠太', 'でしたっけ', 'd1504'],
  ['d1504', '優奈', 'ええ、簡単です。', 'd1505'],
  ['d1505', '悠太', '（三万冊が）', 'd1506'],
  ['d1506', '悠太', '（簡単、か）', 'd1507'],
  ['d1507', '優奈', 'その日も、', 'd1508'],
  ['d1508', '優奈', '隣にいて', 'd1509'],
  ['d1509', '優奈', 'くださいね', 'd1510'],
  ['d1510', '悠太', '……はい、必ず', 'd1511'],
  ['d1511', '', '本の数は数えられても、言えなかった言葉はまだ数えられない。それでも棚卸しの日は、きっとまた隣で迎えられる。', 'd282'],
];

const anchor = g.scenes.find(n => n.id === 'd1242');
if (!anchor) throw new Error('anchor not found');
if (anchor.jump !== 'd282') throw new Error(`d1242.jump mismatch: ${anchor.jump}`);
if (!g.scenes.some(n => n.id === 'd282')) throw new Error('d282 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

anchor.jump = 'd1498';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'd1499') { node.face = 'smile'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1242 -> d1498..d1511 -> d282 (14 new nodes)');
