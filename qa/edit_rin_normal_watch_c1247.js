// W2 質的改善：凛編 NORMAL ルートへ冒頭モチーフ「白衣のポケットの
// 秒針つきの時計／最終電車まであと47分」の未回収場面を挿入
// 診断（本ラン着手前）：凛編冒頭 c01「白衣のポケットに秒針つきの
// 時計を入れ」、c02「最終電車まであと47分、と秒で言える女だ」。
// GOOD ルートでは c1233-c1246 で回収済みだが、NORMAL 結末
// c286-c291 は「最終電車まであと3分」の決め台詞のみで、秒針つきの
// 時計・47分への言及がなかった（「秒針」は c01/c231/c1233 の3件、
// 「47分」は c02/c1240 の2件で、いずれも NORMAL 結末側にない）。
// 対応：NORMAL ルート末尾 c777「私は行くわ。」と c291（NORMAL END）
// の間に新規14ノード c1247〜c1260 を挿入。コートのポケットの時計を
// 見て、最初の夜の「あと47分」を思い出し、今はあと3分しかない、
// 秒針だけが正確に進む、と結んで c291 へつなぐ。c777 へは NORMAL
// ルートからのみ到達するため GOOD ルートに影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_normal_watch_c1247.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, jump]
const NODES = [
  ['c1247', '', '凛はコートのポケットから、あの秒針つきの時計を取り出した。白衣のポケットにいつも入っていた、あの時計だった。', 'c1248'],
  ['c1248', '悠太', 'その時計、', 'c1249'],
  ['c1249', '悠太', 'まだ持って', 'c1250'],
  ['c1250', '悠太', 'たんですね', 'c1251'],
  ['c1251', '凛', '当然よ。誤差は、', 'c1252'],
  ['c1252', '凛', '許さないの', 'c1253'],
  ['c1253', '悠太', '最初の夜は、', 'c1254'],
  ['c1254', '悠太', 'あと47分、', 'c1255'],
  ['c1255', '悠太', 'でしたね', 'c1256'],
  ['c1256', '凛', '……今は、', 'c1257'],
  ['c1257', '凛', 'あと3分よ', 'c1258'],
  ['c1258', '悠太', '短すぎます', 'c1259'],
  ['c1259', '凛', 'ええ、本当に', 'c1260'],
  ['c1260', '', '秒針だけが、正確に進んでいく。47分あった夜も、3分しかない夕方も、同じ速さで過ぎていくのが、少しだけ恨めしかった。', 'c291'],
];

const anchor = g.scenes.find(n => n.id === 'c777');
if (!anchor) throw new Error('anchor not found');
if (anchor.jump !== 'c291') throw new Error(`c777.jump mismatch: ${anchor.jump}`);
if (!g.scenes.some(n => n.id === 'c291')) throw new Error('c291 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

anchor.jump = 'c1247';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'c1251') { node.face = 'cry'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c777 -> c1247..c1260 -> c291 (14 new nodes)');
