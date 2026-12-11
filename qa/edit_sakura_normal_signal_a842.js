// W2 質的改善：桜編 NORMAL ルートへ題名モチーフ「桜色の信号」の
// 未回収場面を挿入
// 診断（本ラン着手前）：題名モチーフの伏線 a816-a827（横断歩道の赤信号、
// 「待つ時間も写真の一部」「桜色の信号、青に変わる瞬間が一番好き」）は
// 共通ルート、回収 a828-a841 は GOOD ルートのみ。NORMAL 結末は
// a581「、また明日ね」から a297「桜色の信号は、まだ青に変わらない」へ
// 直接跳び、比喩の一文だけで横断歩道の実場面がなかった
// （「信号」は a297/a816/a824/a827/a828/a836/a841 の7件、NORMAL 結末側は
// a297 の1件のみ）。
// 対応：NORMAL ルート末尾 a581 と a297（NORMAL END）の間に新規14ノード
// a842〜a855 を挿入。帰り道の横断歩道で赤信号を待ち、彼女の信号は
// 青に変わって渡っていくが、俺は白線の手前に残る、と結んで a297 へ
// つなぐ。a581 へは NORMAL ルートからのみ到達するため GOOD ルートに
// 影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_normal_signal_a842.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const NODES = [
  ['a842', '', '帰り道、駅前の横断歩道。信号は赤で、さくらは白線の手前で、ぴたりと止まった。あの日の朝と同じ、まっすぐな立ち姿だった。', 'a843'],
  ['a843', 'さくら', '赤だね、悠太', 'a844'],
  ['a844', '悠太', '青まで待とう', 'a845'],
  ['a845', 'さくら', 'うん。待つ時間も', 'a846'],
  ['a846', 'さくら', '写真の一部、だよ', 'a847'],
  ['a847', '悠太', '……覚えてる', 'a848'],
  ['a848', 'さくら', '当然だよ', 'a849'],
  ['a849', '', '信号が青に変わった。さくらは一度だけ振り返って、小さく手を振った。', 'a850'],
  ['a850', 'さくら', 'また明日、悠太', 'a851'],
  ['a851', '悠太', 'ああ、また明日', 'a852'],
  ['a852', '', '横断歩道を渡っていく背中を、俺は白線の手前で見送った。一緒に渡る理由は、まだ作れていなかった。', 'a853'],
  ['a853', '悠太', '（桜色の信号、', 'a854'],
  ['a854', '悠太', 'まだ赤のままだ）', 'a855'],
  ['a855', '', '彼女の信号は青に変わっても、俺の信号はまだ赤のままだった。待つ時間も写真の一部なら、この時間もいつか、現像される日が来るはずだった。', 'a297'],
];

const anchor = g.scenes.find(n => n.id === 'a581');
if (!anchor) throw new Error('anchor not found');
if (anchor.jump !== 'a297') throw new Error(`a581.jump mismatch: ${anchor.jump}`);
if (!g.scenes.some(n => n.id === 'a297')) throw new Error('a297 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

anchor.jump = 'a842';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (name === 'さくら') { node.face = 'sad'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a581 -> a842..a855 -> a297 (14 new nodes)');
