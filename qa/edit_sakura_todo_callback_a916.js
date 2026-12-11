// W2 質的改善：桜編の選択肢フラグ todo に後段の回収を与える（未参照フラグ最後の1件）
// 診断（2026-12-11 21:46 ラン）：全5作品で choice が set するフラグと
// branch が参照するフラグを突き合わせたところ、未参照は桜 todo のみ。
// 対応：a174「藤堂を追って真意を聞く／さくらの側に残る」の回収を、
// a188 直前の saw 回収・a245 直後の film 回収と連続しないよう、
// 決断の夜 a206「決断の夜は更けた…」と trust 分岐 a207 の間に挿入する。
// a206 は jump なしで次ノードへ進むため、a206.jump を branch ノード
// a916 へ向け、todo>=1 なら「あの日、藤堂さんを追ってくれたよね」
// 「あの人も、ほんとは怯えてたんだね」、else なら「あの日、そばに
// いてくれたよね」「隣が俺の場所だって言ってくれた」と、どちらの
// 選択も彼女が今夜自分で決められる理由として回収して a207 へ合流する。
// trust 分岐より前の共通ルートのため GOOD/NORMAL 両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_todo_callback_a916.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a917', 'さくら', 'あの日、藤堂さんを', 'a918'],
  ['a918', 'さくら', '追ってくれたよね', 'a919'],
  ['a919', 'さくら', 'あの人も、ほんとは', 'a920'],
  ['a920', 'さくら', '怯えてたんだね', 'a921'],
  ['a921', 'さくら', '聞いてくれたから', 'a922'],
  ['a922', 'さくら', 'わたし、決められる', 'a923'],
  ['a923', 'さくら', 'ありがとう、悠太', 'a207'],
];
const ELSE = [
  ['a924', 'さくら', 'あの日、そばに', 'a925'],
  ['a925', 'さくら', 'いてくれたよね', 'a926'],
  ['a926', 'さくら', '隣が俺の場所だって', 'a927'],
  ['a927', 'さくら', '言ってくれた', 'a928'],
  ['a928', 'さくら', 'だから、わたし', 'a929'],
  ['a929', 'さくら', '自分で決められる', 'a930'],
  ['a930', 'さくら', 'ありがとう、悠太', 'a207'],
];

const anchor = g.scenes.find(x => x.id === 'a206');
if (!anchor) throw new Error('anchor not found: a206');
if (anchor.jump) throw new Error(`a206.jump mismatch: ${anchor.jump}`);
const idx = g.scenes.indexOf(anchor);
if (!g.scenes[idx + 1] || g.scenes[idx + 1].id !== 'a207') {
  throw new Error(`a206 next mismatch: ${g.scenes[idx + 1] && g.scenes[idx + 1].id}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a916')) throw new Error('id collision: a916');

anchor.jump = 'a916';
g.scenes.push({ id: 'a916', branch: { flag: 'todo', min: 1, then: 'a917', else: 'a924' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a206 -> a916(branch todo) -> a917..a923 / a924..a930 -> a207 (15 new nodes)');
