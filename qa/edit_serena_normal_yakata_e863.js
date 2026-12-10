// W2 質的改善：セレナ編 NORMAL ルートへ題名モチーフ「セレナの館」の
// 未回収（負の回収）場面を挿入
// 診断（本ラン着手前）：前ランで冒頭 e837〜e848 に「セレナの館と呼ぶ声は
// まだどこにもなかった」という提示を入れ、GOOD ルート e849〜e862 で
// 「わたしたちの館」と名乗り直す回収を入れた。しかし NORMAL ルートでは
// 判定保留のまま館を去る e285 の後にその提示への言及が一切なく、
// 題名モチーフが未回収のまま終わっていた（「セレナの館」は e837/e838/
// e854/e857 の4件のみで、全て共通提示か GOOD 側）。
// 対応：NORMAL 専用の e285（霧の山道を一人で降りる地の文）と
// e286（「いつか、きっと」）の間に新規14ノード e863〜e876 を挿入。
// バス停で振り返り、表札は先代の名のまま、「セレナの館」と呼ぶ者は
// まだいない、次に来る時はその名で呼べる自分でいたい、と結ぶ。
// e285 へは e720 からのみ到達し、NORMAL ルート専用のため GOOD に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_normal_yakata_e863.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const NODES = [
  ['e863', '', 'バス停のベンチで、俺はもう一度だけ山の方を見た。霧の向こうに、館の屋根がかすかに浮かんでいた。', 'e864'],
  ['e864', '悠太', '（表札は、まだ', 'e865'],
  ['e865', '悠太', '先代の名のまま', 'e866'],
  ['e866', '悠太', 'だったな）', 'e867'],
  ['e867', '', '一年住んで、結局あの館を彼女の名で呼ぶ者は現れなかった。俺も、その一人だった。', 'e868'],
  ['e868', '悠太', '（セレナの館、と', 'e869'],
  ['e869', '悠太', '呼べる日は', 'e870'],
  ['e870', '悠太', '来るのかな）', 'e871'],
  ['e871', '', '呼ぶ資格は、嘘のない言葉でしか得られない。今日の俺には、その言葉がまだ足りなかった。', 'e872'],
  ['e872', '悠太', '（次にあの門を', 'e873'],
  ['e873', '悠太', 'くぐる時は、', 'e874'],
  ['e874', '悠太', '本当の言葉を', 'e875'],
  ['e875', '悠太', '持って行く）', 'e876'],
  ['e876', '', 'バスが霧の中から現れた。俺は立ち上がり、館の方へ小さく頭を下げた。', 'e286'],
];

const e285 = g.scenes.find(n => n.id === 'e285');
if (!e285) throw new Error('anchor not found');
if (e285.jump) throw new Error(`e285.jump mismatch: ${e285.jump}`);
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

e285.jump = 'e863';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'e863') { node.bg = 'mansion'; node.loc = '山道・バス停'; node.loctime = '朝'; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e285 -> e863..e876 -> e286 (14 new nodes)');
