// W2 質的改善：セレナ編 NORMAL ルートに truth／confess の線形回収 e1161 を与える
// 診断（2026-12-14 14:46 ラン）：前ラン候補「セレナ編 NORMAL 側の
// truth/confess 回収。NORMAL 到達時は truth=0・confess=0 のみのため、
// 分岐なしの線形回収として挿入すること」に対応。
// セレナ編 truth（e173「本音を言う『認められたい』（love:4, truth:1）／
// 教師面する『授業を続けましょう』（truth:0）」）と confess（e204
// 「告げる『好きです、セレナ』（love:5, confess:1）／言えない
// 『……寒くなってきた』（confess:0）」）は、肯定選択が love:4／love:5 を
// 代入して必ず GOOD になるため、NORMAL（love<4）到達時は両方とも
// 0 の経路しか存在しない（状態探索で検証）。そのため分岐は作らず、
// truth=0（教師の顔で本音を隠した）と confess=0（寒くなってきたと
// 逃げた）の事実を線形に回収する。
// 対応1（truth）：NORMAL 判定直後の悠太の内心 e999-e1005（「昨夜、
// よろしくお願いしますと無難に返した。あの一言が、今日の保留を
// 決めたんだ」）の直後・e1020 の直前に「（あの日も、認められたいと
// 言えなかった。授業を続けましょうと、教師の顔をした。あの顔が、
// 今日まで続いた）」を挿入する。昨夜の「無難な返事」とあの日の
// 「教師の顔」が同じ逃げの反復であることを悠太自身が認める形。
// 対応2（confess）：バス停の serious 回収 e1074 の両分岐合流点
// （e1081／e1087）の直後・誓い e872（「次にあの門をくぐる時は、
// 本当の言葉を持って行く」）の直前に「（あの日、寒くなってきたと
// 逃げた。好きですと、言えなかった。その一言が、今もポケットで
// 温かい）」を挿入する。「ポケットで温かい」は e285 の地の文
// 「言えなかった一言は、ポケットの中で今も温かい」と呼応し、直後の
// 誓いへ自然につながる。
// 判定前の truth 回収 e951・confess 回収 e966（判定前夜）とは場面・
// 時制を分けた（こちらは NORMAL の判定直後とバス停、言えなかった
// という完了形）。GOOD 側の truth 回収 e1129・confess 回収 e1145 の
// 反転（言えた／認められた）とは対になる。
// これでセレナ編の副次フラグ（honest/accept/serious/truth/confess/
// promise）は全て NORMAL エンディング回収を持った（promise は
// e999-e1005 の「昨夜の無難な返事」が NORMAL 側の回収を担う）。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_serena_normal_truth_confess_callback_e1161.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const TRUTH = [
  ['e1161', '悠太', '（あの日も、', 'e1162'],
  ['e1162', '悠太', '認められたいと', 'e1163'],
  ['e1163', '悠太', '言えなかった。', 'e1164'],
  ['e1164', '悠太', '授業を', 'e1165'],
  ['e1165', '悠太', '続けましょうと、', 'e1166'],
  ['e1166', '悠太', '教師の顔を', 'e1167'],
  ['e1167', '悠太', 'した。', 'e1168'],
  ['e1168', '悠太', 'あの顔が、', 'e1169'],
  ['e1169', '悠太', '今日まで', 'e1170'],
  ['e1170', '悠太', '続いた）', 'e1020'],
];
const CONFESS = [
  ['e1171', '悠太', '（あの日、', 'e1172'],
  ['e1172', '悠太', '寒くなってきたと', 'e1173'],
  ['e1173', '悠太', '逃げた。', 'e1174'],
  ['e1174', '悠太', '好きですと、', 'e1175'],
  ['e1175', '悠太', '言えなかった。', 'e1176'],
  ['e1176', '悠太', 'その一言が、', 'e1177'],
  ['e1177', '悠太', '今も', 'e1178'],
  ['e1178', '悠太', 'ポケットで', 'e1179'],
  ['e1179', '悠太', '温かい）', 'e872'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// truth 挿入点 e1005（悠太「決めたんだ）」、jump で e1020 へ）と前任 e1004
const a1 = g.scenes.find(x => x.id === 'e1005');
const a1p = g.scenes.find(x => x.id === 'e1004');
if (!a1 || a1.jump !== 'e1020' || a1.name !== '悠太' || a1.text !== '決めたんだ）' ||
    !a1p || a1p.jump !== 'e1005' || a1p.name !== '悠太' || a1p.text !== '今日の保留を') {
  throw new Error(`e1005 mismatch: ${JSON.stringify(a1)} ${JSON.stringify(a1p)}`);
}
// truth 合流点 e1020（love 分岐）
const m1 = g.scenes.find(x => x.id === 'e1020');
if (!m1 || !m1.branch || m1.branch.flag !== 'love' || m1.branch.min !== 1 ||
    m1.branch.then !== 'e1021' || m1.branch.else !== 'e1028') {
  throw new Error(`e1020 branch mismatch: ${JSON.stringify(m1)}`);
}
// confess 挿入点：serious 回収の両末端 e1081／e1087（どちらも e872 へ）
const a2 = g.scenes.find(x => x.id === 'e1081');
const a3 = g.scenes.find(x => x.id === 'e1087');
if (!a2 || a2.jump !== 'e872' || a2.name !== '悠太' || a2.text !== '言えなかった）' ||
    !a3 || a3.jump !== 'e872' || a3.name !== '悠太' || a3.text !== '続いた）') {
  throw new Error(`e1081/e1087 mismatch: ${JSON.stringify(a2)} ${JSON.stringify(a3)}`);
}
// confess 合流点 e872（悠太「（次にあの門を」）
const m2 = g.scenes.find(x => x.id === 'e872');
if (!m2 || m2.name !== '悠太' || m2.text !== '（次にあの門を' || m2.jump !== 'e873') {
  throw new Error(`e872 mismatch: ${JSON.stringify(m2)}`);
}
// 判定前の truth 回収 e951・confess 回収 e966（場面を分ける前提）
const p1 = g.scenes.find(x => x.id === 'e951');
const p2 = g.scenes.find(x => x.id === 'e966');
if (!p1 || !p1.branch || p1.branch.flag !== 'truth' || p1.branch.min !== 1 ||
    p1.branch.then !== 'e952' || p1.branch.else !== 'e959' ||
    !p2 || !p2.branch || p2.branch.flag !== 'confess' || p2.branch.min !== 1 ||
    p2.branch.then !== 'e967' || p2.branch.else !== 'e974') {
  throw new Error(`e951/e966 branch mismatch: ${JSON.stringify(p1)} ${JSON.stringify(p2)}`);
}
// truth／confess の型前提を検証（設定箇所は e173／e204 のみ、肯定は love 代入付き）
const e173 = g.scenes.find(x => x.id === 'e173');
const e204 = g.scenes.find(x => x.id === 'e204');
if (!e173 || e173.choice[0].set.truth !== 1 || e173.choice[0].set.love !== 4 ||
    e173.choice[1].set.truth !== 0 ||
    !e204 || e204.choice[0].set.confess !== 1 || e204.choice[0].set.love !== 5 ||
    e204.choice[1].set.confess !== 0) {
  throw new Error(`e173/e204 set mismatch: ${JSON.stringify(e173 && e173.choice)} ${JSON.stringify(e204 && e204.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'truth' in c.set && n.id !== 'e173') throw new Error(`unexpected truth setter: ${n.id}`);
    if (c.set && 'confess' in c.set && n.id !== 'e204') throw new Error(`unexpected confess setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e1005／e1081／e1087 への
// 全到達状態が NORMAL（e270 通過済み・e236 未通過・love<4）で、
// truth=0・confess=0 のみであること（線形回収の前提）
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false, false]];
const anchorHits = { e1005: 0, e1081: 0, e1087: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'e236';
  const isNormal = normal || id === 'e270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id in anchorHits) {
    anchorHits[id]++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
    if ((f.love || 0) >= 4) throw new Error(`${id} reached with GOOD love: ${JSON.stringify(f)}`);
    if ((f.truth || 0) !== 0) throw new Error(`${id} reached with truth=1: ${JSON.stringify(f)}`);
    if ((f.confess || 0) !== 0) throw new Error(`${id} reached with confess=1: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits.e1005 || !anchorHits.e1081 || !anchorHits.e1087) {
  throw new Error(`anchor reachability: ${JSON.stringify(anchorHits)}`);
}
for (const [id, name, text] of [...TRUTH, ...CONFESS]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e1005').jump = 'e1161';
g.scenes.find(x => x.id === 'e1081').jump = 'e1171';
g.scenes.find(x => x.id === 'e1087').jump = 'e1171';
for (const [id, name, text, jump] of [...TRUTH, ...CONFESS]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e1005 -> e1161..e1170 -> e1020 / e1081+e1087 -> e1171..e1179 -> e872 (19 new nodes)');
