// W2 質的改善：桜編の選択肢フラグ saw に後段の回収を与える
// 診断（2026-12-11 13:46 ラン）：桜 saw/todo/film が set されるだけで
// branch から一度も参照されていなかった（桜 doubt/press・凛
// guard/close/open は前ランまでで回収済み）。
// 対応：a135「声をかける／見なかったことにして帰る」（saw、雨の夜に
// 缶を持ったさくらを見た場面）の回収を、藤堂との対峙を越えて両 todo
// 分岐が合流する a188「悠太。……そろそろ、話すね」の直前に挿入する。
// 合流点への2つの jump（a396・a662）を branch ノード a886 へ向け、
// saw>=1 なら「あの雨の夜、声をかけてくれたよね」「缶を持った私に
// 逃げなかった」、else なら「気づいてたよ、裏口の影、悠太だって」
// 「待ってくれた」と、どちらの選択も彼女が今話せる理由として回収して
// から a188 へ合流する。共通ルートのため GOOD/NORMAL 両方に効く。
// doubt/press 回収（a197 直前）とは場面を分けて連続回収を避ける。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_saw_callback_a886.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a887', 'さくら', 'あの雨の夜、', 'a888'],
  ['a888', 'さくら', '声をかけて', 'a889'],
  ['a889', 'さくら', 'くれたよね', 'a890'],
  ['a890', 'さくら', '缶を持った私に', 'a891'],
  ['a891', 'さくら', '逃げなかった', 'a892'],
  ['a892', 'さくら', 'だから、話せる', 'a893'],
  ['a893', 'さくら', '聞いて、悠太', 'a188'],
];
const ELSE = [
  ['a894', 'さくら', 'あの雨の夜、', 'a895'],
  ['a895', 'さくら', '気づいてたよ', 'a896'],
  ['a896', 'さくら', '裏口の影、', 'a897'],
  ['a897', 'さくら', '悠太だって', 'a898'],
  ['a898', 'さくら', '待ってくれた', 'a899'],
  ['a899', 'さくら', 'だから、話せる', 'a900'],
  ['a900', 'さくら', '聞いて、悠太', 'a188'],
];

const anchors = ['a396', 'a662'].map(id => {
  const n = g.scenes.find(x => x.id === id);
  if (!n) throw new Error(`anchor not found: ${id}`);
  if (n.jump !== 'a188') throw new Error(`${id}.jump mismatch: ${n.jump}`);
  return n;
});
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a886')) throw new Error('id collision: a886');

for (const a of anchors) a.jump = 'a886';
g.scenes.push({ id: 'a886', branch: { flag: 'saw', min: 1, then: 'a887', else: 'a894' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a396/a662 -> a886(branch saw) -> a887..a893 / a894..a900 -> a188 (15 new nodes)');
