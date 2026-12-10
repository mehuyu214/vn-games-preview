// W2 質的改善：セレナ編の題名モチーフ「セレナの館」の伏線と回収を接続
// 診断（本ラン着手前）：題名は『セレナの館』だが、本文で「セレナの館」は
// 0件。「館」は19件あるものの全て先代のヴェルディア邸として描かれ、
// e236 では親族会に彼女の居場所そのものが脅かされる。GOOD 結末 e266 も
// 「館に、また笑い声の主が増える」と言うだけで、館が彼女（たち）のものに
// なったという題名の回収がなかった。
// 対応（2箇所挿入、既存ノードID不変）：
//  (1) 伏線 e837〜e848：冒頭 e03（門前への到着）と e04 の間。
//      表札は先代の名のままで、「セレナの館」と呼ぶ者はまだいない、と提示。
//      共通ルートのため両ルートに効く。
//  (2) 回収 e849〜e862：GOOD ルートのバラ園の夢の提示 e836 と
//      「数ヶ月後」e266 の間。セレナが「ここはもう先代の館じゃないの。
//      セレナの館。いいえ、わたしたちの館よ」と名乗り直す。
//      e836 へは GOOD ルートからのみ到達するため NORMAL には影響しない。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。
// 使い方: node qa/edit_serena_yakata_e837.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, face, jump]
const SETUP = [
  ['e837', '', '表札には『ヴェルディア邸』とだけ刻まれていた。先代当主の名を冠した館で、セレナの館と呼ぶ声は、まだどこにもなかった。', null, 'e838'],
  ['e838', '悠太', '（セレナの館、か', null, 'e839'],
  ['e839', '悠太', 'まだ彼女の物じゃ', null, 'e840'],
  ['e840', '悠太', 'ないみたいだな）', null, 'e841'],
  ['e841', '', '霧に沈む屋根も、閉ざされた窓も、亡き主人の時間を守るように静まり返っていた。住む人の名で呼ばれる日を、館自身が待っているようだった。', null, 'e842'],
  ['e842', '悠太', '（誰の館になるか', null, 'e843'],
  ['e843', '悠太', 'それが一年の', null, 'e844'],
  ['e844', '悠太', '審査なのかもな）', null, 'e845'],
  ['e845', '', '紹介状の『彼女を、よく見なさい』という一文が、ふと頭をよぎった。見るべきは日本語の間違いだけではないのかもしれない。', null, 'e846'],
  ['e846', '悠太', '（まずは、彼女に', null, 'e847'],
  ['e847', '悠太', '会わないとな）', null, 'e848'],
  ['e848', '', '俺は背筋を伸ばし、重い鉄柵の向こうへ一歩を踏み出した。', null, 'e04'],
];
const PAYOFF = [
  ['e849', '', '帰り際、セレナは館を見上げて足を止めた。夕方の光が、窓という窓を金色に染めていた。', null, 'e850'],
  ['e850', 'セレナ', 'ねえ、悠太。', 'smile', 'e851'],
  ['e851', 'セレナ', 'ここはもう', 'smile', 'e852'],
  ['e852', 'セレナ', '先代の館じゃ', 'smile', 'e853'],
  ['e853', 'セレナ', 'ないのよ。', 'love', 'e854'],
  ['e854', 'セレナ', 'セレナの館。', 'love', 'e855'],
  ['e855', 'セレナ', 'いいえ、', 'shy', 'e856'],
  ['e856', 'セレナ', 'わたしたちの館よ', 'love', 'e857'],
  ['e857', '悠太', 'セレナの館、か。', null, 'e858'],
  ['e858', '悠太', 'じゃあ俺は、', null, 'e859'],
  ['e859', '悠太', 'その館の夫だな。', null, 'e860'],
  ['e860', 'セレナ', 'ふふ、そうよ。', 'laugh', 'e861'],
  ['e861', 'セレナ', '横に並ぶ人。', 'love', 'e862'],
  ['e862', '', '二人の笑い声が庭に響いた。館はようやく、住む人の名で呼ばれ始めていた。', null, 'e266'],
];

const e03 = g.scenes.find(n => n.id === 'e03');
const e836 = g.scenes.find(n => n.id === 'e836');
if (!e03 || !e836) throw new Error('anchor not found');
if (e03.jump) throw new Error(`e03.jump mismatch: ${e03.jump}`);
if (e836.jump !== 'e266') throw new Error(`e836.jump mismatch: ${e836.jump}`);
const FACES = ['serious', 'sad', 'smile', 'surprise', 'shy', 'love', 'laugh', 'cry', 'pleasure', 'ecstasy', 'wink', 'confused', 'angry'];
for (const [id, name, text, face] of [...SETUP, ...PAYOFF]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
  if (face && !FACES.includes(face)) throw new Error(`unknown face: ${face}`);
}

e03.jump = 'e837';
e836.jump = 'e849';
for (const [id, name, text, face, jump] of [...SETUP, ...PAYOFF]) {
  const node = { id, name, text };
  if (id === 'e837') { node.bg = 'mansion'; node.loc = 'ヴェルディア邸・門前'; node.loctime = '朝'; }
  if (id === 'e849') { node.bg = 'garden'; node.loc = '館・庭園'; node.loctime = '夕方'; }
  if (face) node.face = face;
  if (name === 'セレナ' && face) node.char = true;
  if (jump) node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e03 -> e837..e848 -> e04 / e836 -> e849..e862 -> e266 (26 new nodes)');
