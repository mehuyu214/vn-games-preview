// W2 質的改善：美咲編GOODルートへ小さな対立シーンを挿入
// 診断（本ラン着手前）：美咲編は告白後に対立・障害が皆無
// （反対・喧嘩・すれ違い・誤解・怒った・別れ・結婚・告白は0件、不安1件・心配2件）。
// 告白（b263）から「一年後」b282 まで直線で、関係の摩擦が描かれていない。
// 挿入位置：初夜の夜 b1166 と「一年後」b282 の間。
// b1166 へは GOOD ルートからのみ到達するため NORMAL ルートには影響しない。
// 内容：数週間後、悠太が開店計画を一人で決めて持ってきて、
// 美咲が「選ぶって決めたの」「私の店なのに」と咎め、店名と看板を
// 二人で決める約束をする。直後の b282「朝ごはんの店」・美咲の字の看板への接続にもなる。
// 方式：既存ノードID不変。b1166.jump を b1483 へ変更し、新規ノード
// b1483〜b1505 を scenes 配列末尾へ追加。末尾 b1505 の jump は b282。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_misaki_conflict_b1483.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, face, jump]
const NEW = [
  ['b1483', '', '数週間後、美咲の部屋。悠太は空き店舗の資料と開店計画を一人でまとめ、意気揚々と持ってきた。美咲は計画書をめくり、途中で手を止めた。', null, null],
  ['b1484', '美咲', 'これ、全部？', 'serious', 'b1485'],
  ['b1485', '悠太', '場所も、予算も', null, 'b1486'],
  ['b1486', '悠太', '決めてきました。', null, 'b1487'],
  ['b1487', '美咲', '……悠太くん。', 'sad', 'b1488'],
  ['b1488', '美咲', '私、聞いてない。', 'sad', 'b1489'],
  ['b1489', '悠太', '驚かせたくて。', null, 'b1490'],
  ['b1490', '美咲', '驚いたよ。でも', 'sad', 'b1491'],
  ['b1491', '美咲', '少し、寂しい。', 'sad', 'b1492'],
  ['b1492', '悠太', '寂しい、ですか。', null, 'b1493'],
  ['b1493', '美咲', '選ぶって決めたの。', 'serious', 'b1494'],
  ['b1494', '美咲', '私の店なのに。', 'serious', 'b1495'],
  ['b1495', '悠太', '……すみません。', null, 'b1496'],
  ['b1496', '悠太', '先走りました。', null, 'b1497'],
  ['b1497', '美咲', 'ううん、ありがとう', 'smile', 'b1498'],
  ['b1498', '美咲', 'でも次は二人で。', 'shy', 'b1499'],
  ['b1499', '悠太', '店の名前も、', null, 'b1500'],
  ['b1500', '悠太', '一緒に決めよう。', null, 'b1501'],
  ['b1501', '美咲', 'うん。朝ごはんの', 'smile', 'b1502'],
  ['b1502', '美咲', '店、がいいな。', 'love', 'b1503'],
  ['b1503', '悠太', '美咲さんの字で', null, 'b1504'],
  ['b1504', '悠太', '看板書きましょう。', null, 'b1505'],
  ['b1505', '', '美咲は計画書の白い余白に、ゆっくりと『朝ごはんの店』と書いた。待つだけだった人の字が、二人の未来の看板になっていった。', null, 'b282'],
];

const b1166 = g.scenes.find(n => n.id === 'b1166');
if (!b1166) throw new Error('not found: b1166');
if (b1166.jump !== 'b282') throw new Error(`b1166.jump mismatch: ${b1166.jump}`);
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}
console.log('S1:', NEW.slice(2, 4).map(r => r[2]).join(''));
console.log('S2:', NEW.slice(7, 9).map(r => r[2]).join(''));
console.log('S3:', NEW.slice(10, 12).map(r => r[2]).join(''));
console.log('S4:', NEW.slice(16, 18).map(r => r[2]).join(''));
console.log('S5:', NEW.slice(18, 20).map(r => r[2]).join(''));
console.log('S6:', NEW.slice(20, 22).map(r => r[2]).join(''));

b1166.jump = 'b1483';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'b1483') { node.bg = 'room'; node.loc = '美咲の部屋'; node.loctime = '数週間後・夜'; }
  if (face) node.face = face;
  if (name === '美咲' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1166 -> b1483..b1505 -> b282 (23 new nodes)');
