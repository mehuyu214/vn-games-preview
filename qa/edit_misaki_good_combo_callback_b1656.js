// W2 質的改善：美咲編 GOOD ルートに s1/s2/s3 組合せ型の回収分岐 b1656 を与える
// 診断（2026-12-13 01:46 ラン）：前ラン候補「GOOD 側の型区別：美咲 GOOD の
// s1/s2/s3 組合せ型（3つ全部／2つ）」。美咲編の判定 b213-b217 は
// s1（b35 バックヤードへ見に行く）・s2（b108 台帳を手伝う）・
// s3（b191 傘を磨き手紙を添える）のうち2つ以上で GOOD（b218）になる。
// NORMAL 側は b1636 で近接型／ゼロ型を区別した一方、GOOD 側には型の
// 区別がなかった。GOOD 到達は4型に分かれる：
// (a) 3つ全部 (1,1,1)、(b) s3 のみ欠け (1,1,0)＝傘はそのまま返した型、
// (c) s2 のみ欠け (1,0,1)＝台帳は後回しにした型、
// (d) s1 のみ欠け (0,1,1)＝あの日はレジを守った型。
// 相沢が去り美咲が「……夢みたいだ」と漏らした直後（b1309）・悠太の
// 告白導入「美咲さん。」b243 の直前に、s1→s2→s3 の順に判定する連鎖
// branch b1656-b1658 を挿入する。GOOD ルート内では s1=1・s2=0 なら
// s3=1 が、s1=0 なら s2=s3=1 が確定する（2つ未満は NORMAL になるため）。
// 各型を美咲自身の言葉で「だから、言えた」と回収して b243 へ合流する。
// 判定直前の s1/s2/s3 回収（b1588/b1602/b1621）は言い出す直前の場面で
// あり、こちらは言い終えた後の振り返りとして場面を分けた。全分岐とも
// GOOD ルートで到達可能。判定条件・既存セーブ互換は不変（flags 未設定は
// engine が 0 として扱う）。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_good_combo_callback_b1656.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const ALL = [ // (1,1,1)
  ['b1659', '美咲', '全部、', 'b1660'],
  ['b1660', '美咲', '寄り添って', 'b1661'],
  ['b1661', '美咲', 'くれたね。', 'b1662'],
  ['b1662', '美咲', 'あの日も、', 'b1663'],
  ['b1663', '美咲', '台帳も、', 'b1664'],
  ['b1664', '美咲', '傘も。', 'b1665'],
  ['b1665', '美咲', 'だから、', 'b1666'],
  ['b1666', '美咲', '言えたんだ。', 'b243'],
];
const MISS_S3 = [ // (1,1,0)
  ['b1667', '美咲', '傘はそのまま、', 'b1668'],
  ['b1668', '美咲', '返したけど。', 'b1669'],
  ['b1669', '美咲', 'あの日と台帳、', 'b1670'],
  ['b1670', '美咲', '二つが背中を', 'b1671'],
  ['b1671', '美咲', '押してくれた。', 'b1672'],
  ['b1672', '美咲', 'だから、言えた。', 'b243'],
];
const MISS_S2 = [ // (1,0,1)
  ['b1673', '美咲', '台帳は、', 'b1674'],
  ['b1674', '美咲', '後回しだった。', 'b1675'],
  ['b1675', '美咲', 'でもあの日と、', 'b1676'],
  ['b1676', '美咲', '傘の手紙が、', 'b1677'],
  ['b1677', '美咲', '背中を押した。', 'b1678'],
  ['b1678', '美咲', 'だから、言えた。', 'b243'],
];
const MISS_S1 = [ // (0,1,1)
  ['b1679', '美咲', 'あの日は、', 'b1680'],
  ['b1680', '美咲', 'レジを守った。', 'b1681'],
  ['b1681', '美咲', '台帳と傘が、', 'b1682'],
  ['b1682', '美咲', '背中を押した。', 'b1683'],
  ['b1683', '美咲', 'だから、言えた。', 'b243'],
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
const anchor = g.scenes.find(x => x.id === 'b1309');
if (!anchor || anchor.jump !== 'b243') throw new Error(`b1309 mismatch: ${JSON.stringify(anchor)}`);
const confess = g.scenes.find(x => x.id === 'b243');
if (!confess || confess.name !== '悠太') throw new Error(`b243 mismatch: ${JSON.stringify(confess)}`);
// s1/s2/s3 の型前提を検証（各選択とも肯定=1／否定=0 を明示代入）
for (const [id, flag] of [['b35', 's1'], ['b108', 's2'], ['b191', 's3']]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || c.choice[0].set[flag] !== 1 || c.choice[1].set[flag] !== 0) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const [id, name, text] of [...ALL, ...MISS_S3, ...MISS_S2, ...MISS_S1]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
for (const id of ['b1656', 'b1657', 'b1658']) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
}

anchor.jump = 'b1656';
g.scenes.push({ id: 'b1656', branch: { flag: 's1', min: 1, then: 'b1657', else: 'b1679' } });
g.scenes.push({ id: 'b1657', branch: { flag: 's2', min: 1, then: 'b1658', else: 'b1673' } });
g.scenes.push({ id: 'b1658', branch: { flag: 's3', min: 1, then: 'b1659', else: 'b1667' } });
for (const [id, name, text, jump] of [...ALL, ...MISS_S3, ...MISS_S2, ...MISS_S1]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1309 -> b1656(s1)/b1657(s2)/b1658(s3) -> b1659..b1666 / b1667..b1672 / b1673..b1678 / b1679..b1683 -> b243 (28 new nodes)');
