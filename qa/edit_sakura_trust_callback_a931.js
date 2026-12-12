// W2 質的改善：桜編の選択 a197（trust）に判定直前の回収分岐 a931 を与える
// 診断（2026-12-12 11:46 ラン）：全5作品の選択肢28件すべてに後段回収が
// 付いた前ランの続きとして、フラグ参照の偏りを再計測した。桜編では
// doubt/press/saw/film/todo の各フラグに台詞回収分岐がある一方、
// クライマックスの選択 a197「一緒に開けよう。真実を見よう（trust:3）／
// 約束は約束だ。開けずに渡そう（trust:1）」の trust だけは
// GOOD/NORMAL 判定 a207 に使われるのみで、開ける／渡すを実行する
// 瞬間にさくらがその決断へ言及する台詞がなかった。
// 対応：todo 回収（a916、a923/a930 で合流）の直後・判定 a207 の直前に
// branch a931 を挿入。trust>=2 なら「一緒に開けようって言ってくれた。
// 怖くないよ、悠太となら。じゃあ、開けよう」、else なら「約束は約束
// だって言ってくれた。守るって、決めたんだよね。じゃあ、渡そう」と
// 回収して a207 へ合流する。判定前の共通ルートのため両分岐とも
// 到達可能で、trust の判定条件・既存セーブ互換は不変。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_trust_callback_a931.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a932', 'さくら', '一緒に開けようって', 'a933'],
  ['a933', 'さくら', '言ってくれた。', 'a934'],
  ['a934', 'さくら', '怖くないよ、', 'a935'],
  ['a935', 'さくら', '悠太となら。', 'a936'],
  ['a936', 'さくら', 'じゃあ、開けよう', 'a207'],
];
const ELSE = [
  ['a937', 'さくら', '約束は約束だって', 'a938'],
  ['a938', 'さくら', '言ってくれた。', 'a939'],
  ['a939', 'さくら', '守るって、', 'a940'],
  ['a940', 'さくら', '決めたんだよね。', 'a941'],
  ['a941', 'さくら', 'じゃあ、渡そう', 'a207'],
];

const choice = g.scenes.find(x => x.id === 'a197');
if (!choice || !choice.choice) throw new Error('choice not found: a197');
if (JSON.stringify(choice.choice[0].set) !== '{"trust":3}' ||
    JSON.stringify(choice.choice[1].set) !== '{"trust":1}') {
  throw new Error(`a197 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchors = ['a923', 'a930'].map(id => g.scenes.find(x => x.id === id));
for (const a of anchors) {
  if (!a || a.jump !== 'a207') throw new Error(`${a && a.id}.jump mismatch: ${a && a.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a931')) throw new Error('id collision: a931');

for (const a of anchors) a.jump = 'a931';
g.scenes.push({ id: 'a931', branch: { flag: 'trust', min: 2, then: 'a932', else: 'a937' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a923/a930 -> a931(branch trust) -> a932..a936 / a937..a941 -> a207 (11 new nodes)');
