// W2 質的改善：セレナ編 GOOD ルートへ冒頭の対句「深呼吸を三回」の
// 回収場面を挿入
// 診断（本ラン着手前）：各作品の冒頭と結末の対句確認で、セレナ編冒頭
// e01「門の前で深呼吸を三回した。その三回がなければ、俺の足は一歩も
// 前に出なかった」は本文中でこの1件のみ（「深呼吸」「三回」とも1件）で、
// GOOD 結末 e266 が「一年前、緊張で震えながら門を叩いた俺」と振り返る
// ものの、深呼吸三回という具体的な提示への回収がなかった。
// 対応：GOOD ルートの「わたしたちの館」場面末尾 e862 と「数ヶ月後」
// e266 の間に新規14ノード e877〜e890 を挿入。門の前で悠太が一年前の
// 深呼吸三回を明かし、今は横にセレナがいるから一回でいい、と結ぶ。
// e862 へは GOOD ルートからのみ到達するため NORMAL に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_breath_e877.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const NODES = [
  ['e877', '', '門の前を通りかかった時、俺は思わず足を止めた。一年前、ここで深呼吸を三回しなければ、一歩も前に出られなかった。', 'e878'],
  ['e878', '悠太', '（あの日の俺は', 'e879'],
  ['e879', '悠太', '震えてたな）', 'e880'],
  ['e880', 'セレナ', '悠太、どうしたの。', 'e881'],
  ['e881', '悠太', '初めて来た日、', 'e882'],
  ['e882', '悠太', 'ここで深呼吸を', 'e883'],
  ['e883', '悠太', '三回したんだ。', 'e884'],
  ['e884', 'セレナ', '三回も？', 'e885'],
  ['e885', '悠太', '三回ないと', 'e886'],
  ['e886', '悠太', '門をくぐれなくて', 'e887'],
  ['e887', 'セレナ', 'ふふ、今は？', 'e888'],
  ['e888', '悠太', '今は、一回でいい。', 'e889'],
  ['e889', '悠太', '横に君がいるから。', 'e890'],
  ['e890', '', 'セレナは笑って俺の手を取った。二人で一度、ゆっくり息を吸う。門の向こうの館が、帰る場所として待っていた。', 'e266'],
];

const e862 = g.scenes.find(n => n.id === 'e862');
if (!e862) throw new Error('anchor not found');
if (e862.jump !== 'e266') throw new Error(`e862.jump mismatch: ${e862.jump}`);
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

e862.jump = 'e877';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'e877') { node.bg = 'mansion'; node.loc = 'ヴェルディア邸・門前'; node.loctime = '夕方'; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e862 -> e877..e890 -> e266 (14 new nodes)');
