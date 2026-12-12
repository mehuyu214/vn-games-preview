// W2 質的改善：美咲編 NORMAL ルートに s1/s2/s3 組合せ型の回収分岐 b1636 を与える
// 診断（2026-12-12 22:46 ラン）：前ラン候補「NORMAL 側の型区別を他作品へ：
// 美咲 NORMAL の s1/s2/s3 組合せ型」。美咲編の判定 b213-b217 は
// s1（b35 バックヤードへ見に行く）・s2（b108 台帳を手伝う）・
// s3（b191 傘を磨き手紙を添える）のうち2つ以上で GOOD（b218）になる。
// NORMAL 到達は合計0〜1に限られ、(a) ちょうど1つだけ踏み込んだ
// 「近接型」＝(1,0,0)/(0,1,0)/(0,0,1) と、(b) どれも踏み込まなかった
// 「ゼロ型」＝(0,0,0) に分かれる。判定直前の s1/s2/s3 回収
// （b1588/b1602/b1621）は「言えるんだ」と前向きに回収するため、
// NORMAL 側では場面を分ける。三か月後の地の文 b257 の直後・
// 美咲の「悠太くん。」b258 の直前に、s1→s2→s3 の順に判定する
// 連鎖 branch b1636-b1638 を挿入し、近接型には「あの時、一歩だけ、
// 踏み出してくれたね。あと一歩が、足りなかったんだね。それでも、
// ありがとう。」、ゼロ型には「あの時は、何も踏み出せなかった。
// 私も、言葉が出なかった。次は、言いたいな。」と美咲自身の言葉で
// 型を回収して b258 へ合流する。両分岐とも NORMAL ルートで到達可能
// （近接型は3経路、ゼロ型は全否定）。判定条件・既存セーブ互換は
// 不変（flags 未設定は engine が 0 として扱う）。台詞ノードは9字以内
// （検証付き）。全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_normal_combo_callback_b1636.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1639', '美咲', 'あの時、一歩だけ、', 'b1640'],
  ['b1640', '美咲', '踏み出して', 'b1641'],
  ['b1641', '美咲', 'くれたね。', 'b1642'],
  ['b1642', '美咲', 'あと一歩が、', 'b1643'],
  ['b1643', '美咲', '足りなかった', 'b1644'],
  ['b1644', '美咲', 'んだね。', 'b1645'],
  ['b1645', '美咲', 'それでも、', 'b1646'],
  ['b1646', '美咲', 'ありがとう。', 'b258'],
];
const ELSE = [
  ['b1647', '美咲', 'あの時は、', 'b1648'],
  ['b1648', '美咲', '何も', 'b1649'],
  ['b1649', '美咲', '踏み出せ', 'b1650'],
  ['b1650', '美咲', 'なかった。', 'b1651'],
  ['b1651', '美咲', '私も、', 'b1652'],
  ['b1652', '美咲', '言葉が', 'b1653'],
  ['b1653', '美咲', '出なかった。', 'b1654'],
  ['b1654', '美咲', '次は、', 'b1655'],
  ['b1655', '美咲', '言いたいな。', 'b258'],
];

// 判定構造（2つ以上で GOOD）を検証
const gates = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, want] of Object.entries(gates)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
const anchor = g.scenes.find(x => x.id === 'b257');
if (!anchor || anchor.jump !== undefined) throw new Error(`b257 mismatch: ${JSON.stringify(anchor)}`);
const idx257 = g.scenes.findIndex(x => x.id === 'b257');
if (!g.scenes[idx257 + 1] || g.scenes[idx257 + 1].id !== 'b258') {
  throw new Error(`b257 next mismatch: ${g.scenes[idx257 + 1] && g.scenes[idx257 + 1].id}`);
}
const farewell = g.scenes.find(x => x.id === 'b258');
if (!farewell || farewell.name !== '美咲') throw new Error(`b258 mismatch: ${JSON.stringify(farewell)}`);
// s1/s2/s3 の型前提を検証（各選択とも肯定=1／否定=0 を明示代入）
for (const [id, flag] of [['b35', 's1'], ['b108', 's2'], ['b191', 's3']]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || c.choice[0].set[flag] !== 1 || c.choice[1].set[flag] !== 0) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
for (const id of ['b1636', 'b1637', 'b1638']) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
}

anchor.jump = 'b1636';
g.scenes.push({ id: 'b1636', branch: { flag: 's1', min: 1, then: 'b1639', else: 'b1637' } });
g.scenes.push({ id: 'b1637', branch: { flag: 's2', min: 1, then: 'b1639', else: 'b1638' } });
g.scenes.push({ id: 'b1638', branch: { flag: 's3', min: 1, then: 'b1639', else: 'b1647' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b257 -> b1636(s1)/b1637(s2)/b1638(s3) -> b1639..b1646 / b1647..b1655 -> b258 (20 new nodes)');
