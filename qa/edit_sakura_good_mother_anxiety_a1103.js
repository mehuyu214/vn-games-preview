// W2 質的改善：桜編 GOOD ルートに「母親になる不安と写真を続ける決意」の
// 小さな衝突と和解 a1103-a1127 を挿入する
// 診断（2026-12-14 18:46 ラン、現行テキスト照合）：全5作品の判定＋副次
// フラグの両エンディング回収は前ランまでに揃ったため、本ランはレビュー
// 残項目（桜 D2「写真家としての軸が告白後に消失」、E1「告白後に物語的な
// 対立・障害が皆無」）を現行テキストで再照合した。現行 GOOD ルートでは
// a265 で「個展の写真は小さな賞を取り」と写真家軸は前進しているが、
// 妊娠報告 a266-a525 から祝杯 a269-a671 を経て命名 a272 へ直行し、
// 母になることと写真を続けることの両立への不安・二人のすれ違いは
// 一度も描かれない。命名の意味（暗室の灯）も不安を経ないため軽い。
// 対応：祝杯の場面 a671（ミキ「祝杯なの！？」）の直後・命名 a272
// （「名前、考えたんだ」）の直前に、その夜の二人きりの場面を挿入する。
// さくらが「母になっても、写真、続けられるかな。怖いの、少し」と不安を
// 初めて口にし、悠太は「無理しなくていいよ」と善意で応えるが、それが
// さくらには夢を諦めさせる言葉に聞こえ「無理じゃ、ないの。続けたいの。
// 止めないで、ほしいの」と小さく衝突する。悠太は謝って言い直し
// 「止めるつもりじゃなかった。支えるよ。撮影の日は、俺がこの子と
// 待ってる」と支える側へ回り、さくらは「じゃあ、家族で撮ろう。次の
// 展示は、この子も一緒に」と受けて命名 a272 へ接続する。命名の「暗室の
// 灯みたいに、暗い場所でも誰かを守れる子に」が、不安を越えた決意の
// 言葉として読めるようになり、エンド a527「わたしたち家族だね」へ
// 写真家軸（a265 の受賞）と家族の両立として接続する。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_sakura_good_mother_anxiety_a1103.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const SCENE = [
  ['a1103', '', 'その夜。祝いの声が引いた店内で、さくらはカメラをそっと撫でていた。祖父の形見の、巻き上げレバーの感触を確かめるように。', 'a1104'],
  ['a1104', 'さくら', 'ねえ、悠太。', 'a1105'],
  ['a1105', 'さくら', '母になっても、', 'a1106'],
  ['a1106', 'さくら', '写真、続けられる', 'a1107'],
  ['a1107', 'さくら', 'かな。わたし、', 'a1108'],
  ['a1108', 'さくら', '怖いの、少し。', 'a1109'],
  ['a1109', '悠太', 'さくら。無理', 'a1110'],
  ['a1110', '悠太', 'しなくていいよ。', 'a1111'],
  ['a1111', '悠太', '店は、俺も', 'a1112'],
  ['a1112', '悠太', '手伝うから。', 'a1113'],
  ['a1113', 'さくら', '……無理じゃ、', 'a1114'],
  ['a1114', 'さくら', 'ないの。続けたい', 'a1115'],
  ['a1115', 'さくら', 'の。止めないで、', 'a1116'],
  ['a1116', 'さくら', 'ほしいの。', 'a1117'],
  ['a1117', '悠太', '……ごめん。', 'a1118'],
  ['a1118', '悠太', '止めるつもりじゃ', 'a1119'],
  ['a1119', '悠太', 'なかった。支える', 'a1120'],
  ['a1120', '悠太', 'よ。撮影の日は、', 'a1121'],
  ['a1121', '悠太', '俺がこの子と', 'a1122'],
  ['a1122', '悠太', '待ってる。', 'a1123'],
  ['a1123', 'さくら', '……ありがとう。', 'a1124'],
  ['a1124', 'さくら', 'じゃあ、家族で', 'a1125'],
  ['a1125', 'さくら', '撮ろう。次の', 'a1126'],
  ['a1126', 'さくら', '展示は、', 'a1127'],
  ['a1127', 'さくら', 'この子も一緒に。', 'a272'],
];

// 判定ゲート a207（trust>=2 で a208=GOOD、他は a277=NORMAL）
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 a671（ミキ「祝杯なの！？」、jump で a272 へ）と合流点 a272
// （さくら「名前、考えたんだ」）
const a1 = g.scenes.find(x => x.id === 'a671');
if (!a1 || a1.jump !== 'a272' || a1.name !== 'ミキ' || a1.text !== '祝杯なの！？') {
  throw new Error(`a671 mismatch: ${JSON.stringify(a1)}`);
}
const m1 = g.scenes.find(x => x.id === 'a272');
if (!m1 || m1.name !== 'さくら' || m1.text !== '名前、考えたんだ' || m1.jump !== 'a634') {
  throw new Error(`a272 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：a265（個展の受賞＝写真家軸の前進）と妊娠報告 a266/a525
const p1 = g.scenes.find(x => x.id === 'a265');
if (!p1 || !(p1.text || '').includes('個展の写真は小さな賞を取り')) {
  throw new Error(`a265 mismatch: ${JSON.stringify(p1 && p1.text)}`);
}
const p2 = g.scenes.find(x => x.id === 'a525');
if (!p2 || p2.name !== 'さくら' || p2.text !== '赤ちゃんがいるの' || p2.jump !== 'a269') {
  throw new Error(`a525 mismatch: ${JSON.stringify(p2)}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a671 への全到達状態が
// GOOD（a208 通過済み・a277 未通過・trust=3）のみであること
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
let anchorHits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a671') {
    anchorHits++;
    if (!isGood || isNormal) throw new Error(`a671 reached off GOOD route: ${JSON.stringify(f)}`);
    if ((f.trust || 0) !== 3) throw new Error(`a671 reached with trust!=3: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: a671=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a671').jump = 'a1103';
for (const [id, name, text, jump] of SCENE) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a671 -> a1103..a1127 -> a272 (25 new nodes, anchor hits ${anchorHits})`);
