// W2 質的改善：セレナ編 NORMAL ルートへ冒頭対句「深呼吸を三回」の
// 未回収（負の回収）場面を挿入
// 診断（本ラン着手前）：前々ランで GOOD ルート e877〜e890 に冒頭 e01
// 「門の前で深呼吸を三回した。その三回がなければ、俺の足は一歩も前に
// 出なかった」の回収（今は横にセレナがいるから一回でいい）を入れたが、
// NORMAL ルート結末 e863〜e876→e286→e560 には深呼吸への言及が一切なく、
// 冒頭の具体的な提示が未回収のまま終わっていた（「深呼吸」は e01 と
// GOOD 回収 e877/e882 のみ、NORMAL 側になし）。
// 対応：NORMAL 専用の e876（バスが現れ館へ頭を下げる地の文）と
// e286（「いつか、きっと」）の間に新規14ノード e891〜e904 を挿入。
// 乗り込む前に一年前と同じ深呼吸を三回し、あの日は入るための三回、
// 今日は帰るための三回、と結んで e286 へつなぐ。
// e876 へは NORMAL ルートからのみ到達するため GOOD に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_normal_breath_e891.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const NODES = [
  ['e891', '', 'バスの扉が開いた。乗り込む前に、俺は山の冷たい空気を吸った。一年前、門の前でしたのと同じ、深呼吸を三回。', 'e892'],
  ['e892', '悠太', '（一回目は、', 'e893'],
  ['e893', '悠太', 'あの日の俺へ。', 'e894'],
  ['e894', '悠太', '二回目は、', 'e895'],
  ['e895', '悠太', '今の俺へ。', 'e896'],
  ['e896', '悠太', '三回目は、', 'e897'],
  ['e897', '悠太', '戻る日の俺へ）', 'e898'],
  ['e898', '悠太', '（あの日は入る', 'e899'],
  ['e899', '悠太', 'ための三回。', 'e900'],
  ['e900', '悠太', '今日は、帰る', 'e901'],
  ['e901', '悠太', 'ための三回だ）', 'e902'],
  ['e902', '悠太', '（次に門の前で', 'e903'],
  ['e903', '悠太', '息を吸う時は）', 'e904'],
  ['e904', '', '三回目の息を吐き終えて、俺はバスに乗り込んだ。足は、もう震えていなかった。', 'e286'],
];

const e876 = g.scenes.find(n => n.id === 'e876');
if (!e876) throw new Error('anchor not found');
if (e876.jump !== 'e286') throw new Error(`e876.jump mismatch: ${e876.jump}`);
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

e876.jump = 'e891';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e876 -> e891..e904 -> e286 (14 new nodes)');
