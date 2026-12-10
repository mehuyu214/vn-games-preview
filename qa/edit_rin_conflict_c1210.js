// W2 質的改善：凛編GOODルートへ小さな対立シーンを挿入
// 診断（本ラン着手前）：凛編は告白後に対立・障害が皆無
// （反対・喧嘩・すれ違い・誤解・怒った・別れは0件、不安1件・心配4件）。
// 初夜の約束（c789「一生です。」）から「一年後」c261 まで直線で、
// 凛の「一人で抱える」癖が関係の中でどう変わるかが描かれていない。
// 挿入位置：c789 と「一年後」c261 の間。
// c789 へは GOOD ルートからのみ到達するため NORMAL ルートには影響しない。
// 内容：数週間後、凛が後輩の照合を一人で引き受けて深夜まで残り、
// 悠太が「共犯、ですよね」と咎め、仕事を半分に分けて二人で
// 最終電車に乗る約束をする。c261 研究室の引き継ぎ・c263 最終電車への接続にもなる。
// 方式：既存ノードID不変。c789.jump を c1210 へ変更し、新規ノード
// c1210〜c1232 を scenes 配列末尾へ追加。末尾 c1232 の jump は c261。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_rin_conflict_c1210.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, face, jump]
const NEW = [
  ['c1210', '', '数週間後、深夜の研究室。最終電車が近づいても、凛の席だけに明かりが残っていた。後輩の照合表を、一人で全部引き受けていたのだ。', null, null],
  ['c1211', '悠太', '凛さん、まだ？', null, 'c1212'],
  ['c1212', '凛', 'あと少しよ。', 'serious', 'c1213'],
  ['c1213', '悠太', 'それ、後輩の分。', null, 'c1214'],
  ['c1214', '凛', '私が見る方が早い。', 'serious', 'c1215'],
  ['c1215', '悠太', '共犯、ですよね。', null, 'c1216'],
  ['c1216', '凛', '……それは、', 'sad', 'c1217'],
  ['c1217', '凛', 'あの時の話でしょ。', 'sad', 'c1218'],
  ['c1218', '悠太', '隣にいてって、', null, 'c1219'],
  ['c1219', '悠太', '約束しましたよね。', null, 'c1220'],
  ['c1220', '凛', '頼るのは、甘えよ。', 'sad', 'c1221'],
  ['c1221', '悠太', '甘えじゃないです。', null, 'c1222'],
  ['c1222', '悠太', '分担です、二人の。', null, 'c1223'],
  ['c1223', '凛', '……悠太は、', 'shy', 'c1224'],
  ['c1224', '凛', '本当にしつこい。', 'shy', 'c1225'],
  ['c1225', '悠太', '半分、ください。', null, 'c1226'],
  ['c1226', '凛', 'じゃあ、右半分。', 'smile', 'c1227'],
  ['c1227', '凛', '誤差は認めないわ。', 'smile', 'c1228'],
  ['c1228', '悠太', 'はい、凛先生。', null, 'c1229'],
  ['c1229', '凛', '終わったら、二人で', 'love', 'c1230'],
  ['c1230', '凛', '最終電車に乗るの。', 'love', 'c1231'],
  ['c1231', '悠太', 'はい、一緒に。', null, 'c1232'],
  ['c1232', '', '照合表は半分ずつに分かれ、二つのペンの音が静かに重なった。一人で抱える夜は、もう終わっていた。', null, 'c261'],
];

const c789 = g.scenes.find(n => n.id === 'c789');
if (!c789) throw new Error('not found: c789');
if (c789.jump !== 'c261') throw new Error(`c789.jump mismatch: ${c789.jump}`);
for (const [id, name, text, face] of NEW) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy'].includes(face)) throw new Error(`unknown face: ${face}`);
}

c789.jump = 'c1210';
for (const [id, name, text, face, jump] of NEW) {
  const node = { id, name, text };
  if (id === 'c1210') { node.bg = 'lab'; node.loc = '高峰研究室'; node.loctime = '数週間後・深夜'; }
  if (face) node.face = face;
  if (name === '凛' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c789 -> c1210..c1232 -> c261 (23 new nodes)');
