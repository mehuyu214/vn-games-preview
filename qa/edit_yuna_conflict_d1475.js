// W2 質的改善：優奈編GOODルートへ小さな対立シーンを挿入
// 診断（本ラン着手前）：優奈編は告白後に対立・障害が皆無
// （反対・喧嘩・すれ違い・誤解・怒った・別れ・不安は0件、心配1件）。
// 初夜の翌朝の約束（d1033「効く許可です」）から「翌年の春」d264 まで直線で、
// 優奈の「言葉を一人で抱えて直す」癖が関係の中でどう変わるかが描かれていない。
// 挿入位置：d1033 と「翌年の春」d264 の間。
// d1033 へは GOOD ルートからのみ到達するため NORMAL ルートには影響しない。
// 内容：数週間後、優奈が破れた絵本を閉館後に一人で直しており、
// 悠太が「言葉も、修理も？」と咎め、優奈が初めて自分から
// 「隣に、いてください」と頼み、二人で絵本を直して一緒に読む約束をする。
// d264 の娘へ絵本を読む場面への接続にもなる。
// 方式：既存ノードID不変。d1033.jump を d1475 へ変更し、新規ノード
// d1475〜d1497 を scenes 配列末尾へ追加。末尾 d1497 の jump は d264。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_yuna_conflict_d1475.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, face, jump]
const NEW = [
  ['d1475', '', '数週間後、閉館後の書庫。優奈は破れた絵本を一人で直していた。悠太に声をかけず、黙って糊を塗る背中が小さく見えた。', null, null],
  ['d1476', '悠太', '優奈さん、まだ？', null, 'd1477'],
  ['d1477', '優奈', 'あと少しです。', 'serious', 'd1478'],
  ['d1478', '悠太', 'それ、一人で？', null, 'd1479'],
  ['d1479', '優奈', '慣れてますから。', 'serious', 'd1480'],
  ['d1480', '悠太', '言葉も、修理も？', null, 'd1481'],
  ['d1481', '優奈', '……それは、', 'sad', 'd1482'],
  ['d1482', '優奈', '違います、たぶん。', 'sad', 'd1483'],
  ['d1483', '悠太', '頼ってほしいな。', null, 'd1484'],
  ['d1484', '優奈', '迷惑じゃ、ない？', 'shy', 'd1485'],
  ['d1485', '悠太', '迷惑なわけない。', null, 'd1486'],
  ['d1486', '優奈', 'じゃあ……隣に、', 'shy', 'd1487'],
  ['d1487', '優奈', 'いてください。', 'shy', 'd1488'],
  ['d1488', '悠太', 'はい、隣にいます。', null, 'd1489'],
  ['d1489', '優奈', '糊、持ってて。', 'smile', 'd1490'],
  ['d1490', '悠太', 'はい、優奈先生。', null, 'd1491'],
  ['d1491', '優奈', '先生じゃないです。', 'shy', 'd1492'],
  ['d1492', '優奈', '恋人、ですから。', 'love', 'd1493'],
  ['d1493', '悠太', '……はい、恋人。', null, 'd1494'],
  ['d1494', '優奈', 'この絵本、直ったら', 'smile', 'd1495'],
  ['d1495', '優奈', '一緒に読みたい。', 'smile', 'd1496'],
  ['d1496', '悠太', 'うん、二人で。', null, 'd1497'],
  ['d1497', '', '破れた頁は二人の手でつながり、絵本は新しい背表紙を得た。言えない言葉を一人で直す夜は、もう終わっていた。', null, 'd264'],
];

const d1033 = g.scenes.find(n => n.id === 'd1033');
if (!d1033) throw new Error('not found: d1033');
if (d1033.jump !== 'd264') throw new Error(`d1033.jump mismatch: ${d1033.jump}`);
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}

d1033.jump = 'd1475';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'd1475') { node.bg = 'stacks'; node.loc = '閉館後の書庫'; node.loctime = '数週間後・夜'; }
  if (face) node.face = face;
  if (name === '優奈' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1033 -> d1475..d1497 -> d264 (23 new nodes)');
