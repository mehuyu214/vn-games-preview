// W2 質的改善：桜編の判定フラグ trust に GOOD／NORMAL 両エンディングの
// 線形回収 a1084-a1102 を与える
// 診断（2026-12-14 15:46 ラン）：全作品の選択フラグ×分岐回収を状態探索で
// 監査した（到達可能状態ごとに分岐ノードがどちらのエンドへ届くかを逆
// 到達可能性で分類）。副次フラグの GOOD／NORMAL 両エンディング回収は
// 全作品で揃ったが、判定フラグ側に残りがあった：桜 trust は判定前
// a931 のみで両エンディング回収なし、凛 stand/join は GOOD 回収なし、
// 優奈 courage は GOOD 回収なし・plan は両エンディング回収なし。
// 本ランは最上流の桜 trust から着手する。
// 桜 trust（a197「一緒に開けよう。真実を見よう（trust:3）／約束は
// 約束だ。開けずに渡そう（trust:1）」）は判定ゲート a207（trust>=2）
// そのもののため、GOOD 到達時は trust=3 のみ、NORMAL 到達時は
// trust=1 のみ（状態探索で検証）。分岐は作らず、各エンディングで
// 決断の事実を線形に回収する。
// 対応1（GOOD）：悠太の内心「現像が楽しみだ）」a390 の直後・さくらの
// 「悠太、灯里。」a276 の直前に「あの日、一緒に開けようって言って
// くれた。真実を見たから、今日があるの。開けて、よかった。ありがとう、
// 悠太。」を挿入する。直前の film 回収 a1024（フィルムの所在）が
// 「物」の回収であるのに対し、こちらは「決断」の回収として対にし、
// 「わたしたち家族だね」a527 へ直接接続する。判定前の trust 回収
// a931（「怖くないよ、悠太となら。じゃあ、開けよう」という未来形）
// とは場面・時制を分けた（こちらは春、灯里の名付けの直後、開けて
// よかったという完了形）。
// 対応2（NORMAL）：横断歩道の地の文 a855（「この時間もいつか、
// 現像される日が来るはずだった」）の直後・エンド a297 の直前に悠太の
// 内心「（あの日、約束は約束だと言った。開けずに渡した。あの約束が、
// 今日の距離を作った。でも、開ける日は、きっと来る）」を挿入する。
// エンド文 a297「いつか二人で開ける日が来ることを、俺はまだ
// 諦めていない」へ直接接続し、GOOD 側の「開けて、よかった」と対に
// なる。個展の日の doubt 回収 a942（「最後は、渡しちゃったね」）とは
// 場面を分けた（こちらは帰り道の横断歩道、見送りの直後）。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_sakura_trust_ending_callback_a1084.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const GOOD = [
  ['a1084', 'さくら', 'あの日、', 'a1085'],
  ['a1085', 'さくら', '一緒に開けようって', 'a1086'],
  ['a1086', 'さくら', '言ってくれた。', 'a1087'],
  ['a1087', 'さくら', '真実を見たから、', 'a1088'],
  ['a1088', 'さくら', '今日があるの。', 'a1089'],
  ['a1089', 'さくら', '開けて、', 'a1090'],
  ['a1090', 'さくら', 'よかった。', 'a1091'],
  ['a1091', 'さくら', 'ありがとう、', 'a1092'],
  ['a1092', 'さくら', '悠太。', 'a276'],
];
const NORMAL = [
  ['a1093', '悠太', '（あの日、', 'a1094'],
  ['a1094', '悠太', '約束は約束だと', 'a1095'],
  ['a1095', '悠太', '言った。', 'a1096'],
  ['a1096', '悠太', '開けずに', 'a1097'],
  ['a1097', '悠太', '渡した。', 'a1098'],
  ['a1098', '悠太', 'あの約束が、', 'a1099'],
  ['a1099', '悠太', '今日の距離を', 'a1100'],
  ['a1100', '悠太', '作った。', 'a1101'],
  ['a1101', '悠太', 'でも、開ける日は、', 'a1102'],
  ['a1102', '悠太', 'きっと来る）', 'a297'],
];

// 判定ゲート a207（trust>=2 で GOOD a208、他は NORMAL a277）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// GOOD 挿入点 a390（悠太「現像が楽しみだ）」、jump で a276 へ）と前任 a672
const a1 = g.scenes.find(x => x.id === 'a390');
const a1p = g.scenes.find(x => x.id === 'a672');
if (!a1 || a1.jump !== 'a276' || a1.name !== '悠太' || a1.text !== '現像が楽しみだ）' ||
    !a1p || a1p.jump !== 'a390' || a1p.name !== '悠太' || a1p.text !== 'この先の人生も、') {
  throw new Error(`a390 mismatch: ${JSON.stringify(a1)} ${JSON.stringify(a1p)}`);
}
// GOOD 合流点 a276（さくら「悠太、灯里。」）とエンド a527
const m1 = g.scenes.find(x => x.id === 'a276');
const e1 = g.scenes.find(x => x.id === 'a527');
if (!m1 || m1.name !== 'さくら' || m1.text !== '悠太、灯里。' || m1.jump !== 'a527' ||
    !e1 || !e1.end || e1.text !== 'わたしたち家族だね') {
  throw new Error(`a276/a527 mismatch: ${JSON.stringify(m1)} ${JSON.stringify(e1)}`);
}
// NORMAL 挿入点 a855（地の文、jump で a297 へ）とエンド a297
const a2 = g.scenes.find(x => x.id === 'a855');
const e2 = g.scenes.find(x => x.id === 'a297');
if (!a2 || a2.jump !== 'a297' || a2.name !== '' ||
    !a2.text.includes('現像される日が来るはずだった') ||
    !e2 || !e2.end || !e2.text.includes('いつか二人で開ける日')) {
  throw new Error(`a855/a297 mismatch: ${JSON.stringify(a2)} ${JSON.stringify(e2)}`);
}
// 判定前の trust 回収 a931（場面を分ける前提）
const p1 = g.scenes.find(x => x.id === 'a931');
if (!p1 || !p1.branch || p1.branch.flag !== 'trust' || p1.branch.min !== 2 ||
    p1.branch.then !== 'a932' || p1.branch.else !== 'a937') {
  throw new Error(`a931 branch mismatch: ${JSON.stringify(p1)}`);
}
// trust の型前提を検証（設定箇所は a197 のみ、trust:3／trust:1）
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'trust' in c.set && n.id !== 'a197') throw new Error(`unexpected trust setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a390 への全到達状態が
// GOOD（a208 通過済み・a277 未通過・trust=3）のみ、a855 への全到達
// 状態が NORMAL（a277 通過済み・a208 未通過・trust=1）のみであること
// （線形回収の前提）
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
const anchorHits = { a390: 0, a855: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a390') {
    anchorHits.a390++;
    if (!isGood || isNormal) throw new Error(`a390 reached off GOOD route: ${JSON.stringify(f)}`);
    if ((f.trust || 0) !== 3) throw new Error(`a390 reached with trust!=3: ${JSON.stringify(f)}`);
  }
  if (id === 'a855') {
    anchorHits.a855++;
    if (!isNormal || isGood) throw new Error(`a855 reached off NORMAL route: ${JSON.stringify(f)}`);
    if ((f.trust || 0) !== 1) throw new Error(`a855 reached with trust!=1: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits.a390 || !anchorHits.a855) {
  throw new Error(`anchor reachability: ${JSON.stringify(anchorHits)}`);
}
for (const [id, name, text] of [...GOOD, ...NORMAL]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a390').jump = 'a1084';
g.scenes.find(x => x.id === 'a855').jump = 'a1093';
for (const [id, name, text, jump] of [...GOOD, ...NORMAL]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a390 -> a1084..a1092 -> a276 / a855 -> a1093..a1102 -> a297 (19 new nodes, anchors a390=${anchorHits.a390} a855=${anchorHits.a855})`);
