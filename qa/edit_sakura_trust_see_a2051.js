// W2 質的改善：桜編 選択肢 a197「一緒に開けよう。真実を見よう」
// （trust=3）経路の、隣で見る約束への履行欠落解消。開けることを
// 破ることにも済ませることにもしない選び直し a2051-a2071 を挿入し、
// 合流 a206 へ接続
// 診断（2026-12-21 08:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a197 trust=3 経路の照合）を実施した。
// 選択直前の a1252 で地の文は開けることを「さくらが守り番として
// 過ごした何年かを、見ることで終わらせること」と警告し、悠太は
// 「見たいだけかもしれません」（a1253-a1255）と自覚し、さくらは
// 「守り番を、破らせないで」（a1256-a1257）「見たいのに真実が
// 怖いの」（a1262-a1264）と言い、悠太は「開けるなら、隣で見ます。
// 重くても、一人にしません」（a1265-a1268）と約束して a1276
// 「約束を盾にせず真実から逃げずに彼女の隣に立つための手だった」
// で a197 へ進む。ところが trust=3 経路ではさくらの「ほんとに、
// いいの？　開けちゃうの？」（a198/a434）に対し悠太は「決めろと
// 言った。決めるには、見るしかないだろ」（a199-a585）と論理の
// 必然で答え、さくらは「うん、そうだね。わたしも、怖いけど。
// 見たい」（a200-a646）と言って、そのまま a206 へ直行していた。
// 「隣で見ます。重くても、一人にしません」の履行——見た先の重さを
// 隣で受けること——も、「破らせないで」への答え——開けることが
// 守り番を破ることになっていないこと——も描かれていなかった。
// 開けることが「見るしかない」という必然の論理でその場で成立し、
// 悠太自身の「見たいだけかもしれない」という自覚への答えも、
// 彼女の目で開ける行為も示されないままだった。trust=1 経路には
// 前ランで扉の向こうで待つ履行が入ったのに対し、trust=3 経路は
// 必然の言葉のみで、隣で見ることが何をすることなのかも示されない
// ままだった。下流の trust=3 回顧（a932-a936「一緒に開けようって
// 言ってくれた。怖くないよ、悠太となら。じゃあ、開けよう」、
// a1084-a1092「一緒に開けようって言ってくれた。真実を見たから、
// 今日があるの。開けて、よかった」）は言ってくれたことと怖く
// ないことを開けてよかった根拠にするが、経路上の悠太の言葉は
// 「見るしかないだろ」のみで、隣で見ると言った根拠も彼女が自分の
// 目で開けた根拠も示されないままだった。既存の選び直しとの
// 切り分け：選択直前の a1276 が開けるか渡すかの判断の軸、後の
// a1336 が開けようと言う／黙って待つを彼女の決断の受け方にする軸、
// a1736 が決める理由を彼女のものにする軸、a1844 が開けること／
// 渡すことを信頼／約束の証拠にしない軸であるのに対し、ここでは
// 「一緒に開けること」の中身そのもの——開けることを、俺の
// 「見るしかない」で守り番を破ることでも、見たいだけの俺の目で
// 真実を済ませることでもなく、彼女が自分の目で開け、見た先まで
// 隣で受け止めること——という見ることの帰属の軸が別であることを
// 現行テキストで確認して対象にした（「見るしかない」が残っていた」
// 「見ることで終わらせる理由」「見た先を一人で」「背負うこと
// だった」「見るしかない、は」「守り番を破る」「理由でした」
// 「見たいって」「言えたのに」「見れば済むと」「思えていました」
// 「怖いのは」「見た先を」「一人で見ること」「開けるのは」
// 「さくらの目です」「重い先まで」「受け止めます」「じゃあ、隣で」
// 「見てて」「私の目で」「開けるの」「破ることにも済ませることに
// もしない」「俺の目で真実を済ませる」「破られず」「見た先まで
// 彼女の目」「缶の蓋に手を添え」「隣で息を止めた」は桜編に未使用。
// 「見るしかない」「破らせないで」「隣で見ます」「見たいだけ」
// 「一緒に開けようって言ってくれた」「怖くないよ、悠太となら」は
// 選択直前の約束と下流回顧への意図的な回収として再使用する）。
// 対応：a646 の jump を a206 から新規場面へ付け替え、trust=3 経路
// だけに挿入した（trust=1 経路は a2050 から従来どおり a206 へ合流）。
// 新規場面では「わたしも、怖いけど。見たい」と言ったさくらの前で、
// 悠太が「見るしかない、は守り番を破る理由でした」と言い直しに
// かかるが、さくらは「見たいって言えたのに」と小さく衝突する。
// 悠太は「見れば済むと思えていました」と済ませる目線の正体を認め、
// さくらは「怖いのは見た先を一人で見ること」と本音を口にする。
// 悠太は「開けるのはさくらの目です。隣で見ます。重い先まで
// 受け止めます」と向き合い方を選び直し、さくらは「じゃあ、隣で
// 見てて。私の目で開けるの」と受ける。地の文「一緒に開けることを、
// 俺の「見るしかない」で守り番を破ることにも、見たいだけの俺の目で
// 真実を済ませることにもせず、彼女が自分の言葉で「破らせないで」と
// 言える守り番が俺の「しかない」で破られず、「一緒に開けようって
// 言ってくれた」「怖くないよ、悠太となら」と後で読まれる手にも
// されず、見た先まで彼女の目と俺の隣であるよう、開けることを
// 破ることにも済ませることにもしないための手だった。さくらは缶の
// 蓋に手を添え、俺はその隣で息を止めた」で a206 へ接続した。
// a206 の決断の夜は彼女の目で開けると決めた夜の続きとして、下流
// 回顧の「言ってくれた」は隣で見ると言った行為として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID
// 不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a646 へ到達する
// 状態が trust=3 のみ・a206 へ到達する状態が trust 1/3 であること、
// 変更後に新規場面へ到達する状態が trust=3 のみ・a206 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2051', '', '「わたしも、怖いけど。見たい」と言ったさくらの前で、俺の「見るしかない」が残っていた。しかない、と言えば、彼女が守り番として過ごした何年かを、見ることで終わらせる理由にできた。でも彼女が怖いのは真実そのものではなく、見た先を一人で背負うことだったはずだ。', 'a2052'],
  ['a2052', '悠太', '見るしかない、は', 'a2053'],
  ['a2053', '悠太', '守り番を破る', 'a2054'],
  ['a2054', '悠太', '理由でした', 'a2055'],
  ['a2055', 'さくら', '見たいって', 'a2056', { face: 'serious', char: true }],
  ['a2056', 'さくら', '言えたのに', 'a2057', { face: 'serious', char: true }],
  ['a2057', '悠太', '見れば済むと', 'a2058'],
  ['a2058', '悠太', '思えていました', 'a2059'],
  ['a2059', 'さくら', '怖いのは', 'a2060', { face: 'serious', char: true }],
  ['a2060', 'さくら', '見た先を', 'a2061', { face: 'serious', char: true }],
  ['a2061', 'さくら', '一人で見ること', 'a2062', { face: 'serious', char: true }],
  ['a2062', '悠太', '開けるのは', 'a2063'],
  ['a2063', '悠太', 'さくらの目です', 'a2064'],
  ['a2064', '悠太', '隣で見ます', 'a2065'],
  ['a2065', '悠太', '重い先まで', 'a2066'],
  ['a2066', '悠太', '受け止めます', 'a2067'],
  ['a2067', 'さくら', 'じゃあ、隣で', 'a2068', { face: 'smile', char: true }],
  ['a2068', 'さくら', '見てて', 'a2069', { face: 'smile', char: true }],
  ['a2069', 'さくら', '私の目で', 'a2070', { face: 'smile', char: true }],
  ['a2070', 'さくら', '開けるの', 'a2071', { face: 'smile', char: true }],
];

// 前提：選択肢 a197 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'a197');
const expectedChoice = [
  { text: '一緒に開けよう。真実を見よう', jump: 'a198', set: { trust: 3 } },
  { text: '約束は約束だ。開けずに渡そう', jump: 'a201', set: { trust: 1 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a197 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'a646');
if (!tail || tail.name !== 'さくら' || tail.text !== '。見たい' || tail.jump !== 'a206') {
  throw new Error(`a646 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('a206').slice().sort().join(',') !== 'a2050,a646') {
  throw new Error(`a206 predecessors mismatch: ${JSON.stringify(predsOf('a206'))}`);
}
// 新規ID帯：a2050 が桜編末尾、a2051 以降は未使用
if (!g.scenes.find(x => x.id === 'a2050')) throw new Error('a2050 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2051) throw new Error(`unexpected id >= a2051: ${n.id}`);
}
// 前提：選択直前の守り番警告と隣で見る約束、trust=3 経路の必然と
// 見たい声、trust=1 経路の履行、下流 trust=3 回顧、既存軸
const checks = [
  ['a1252', '見ることで終わらせる'],
  ['a1254', '見たいだけ'],
  ['a1257', '破らせないで'],
  ['a1263', '真実が'],
  ['a1266', '隣で見ます'],
  ['a1268', '一人にしません'],
  ['a1276', '約束を盾にせず真実から逃げずに彼女の隣に立つための手だった'],
  ['a585', '見るしかない'],
  ['a370', '怖いけど'],
  ['a646', '。見たい'],
  ['a2050', '暗室の扉の向こうで待った'],
  ['a932', '一緒に開けようって'],
  ['a934', '怖くないよ'],
  ['a1085', '一緒に開けようって'],
  ['a1089', '開けて、'],
  ['a1336', '隣で受けるための手だった'],
  ['a1736', '決める理由を彼女のものにしておくための手だった'],
  ['a1844', '信頼の証拠や約束の証拠にせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['見るしかない」が残っていた', '見ることで終わらせる理由', '見た先を一人で', '背負うことだった', '見るしかない、は', '守り番を破る', '理由でした', '見たいって', '言えたのに', '見れば済むと', '思えていました', '怖いのは', '見た先を', '一人で見ること', '開けるのは', 'さくらの目です', '重い先まで', '受け止めます', 'じゃあ、隣で', '見てて', '私の目で', '開けるの', '破ることにも済ませることにもしない', '俺の目で真実を済ませる', '破られず', '見た先まで彼女の目', '缶の蓋に手を添え', '隣で息を止めた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { a2051: new Set(), a646: new Set(), a206: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`trust=${f.trust || 0},todo=${f.todo || 0},open=${f.open || 0},doubt=${f.doubt || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a646.size === 0 || ![...before.hits.a646].every(s => s.includes('trust=3'))) {
  throw new Error(`a646 states before mismatch: ${[...before.hits.a646]}`);
}
const a206trustBefore = new Set([...before.hits.a206].map(c => c.split(',')[0]));
if (!a206trustBefore.has('trust=1') || !a206trustBefore.has('trust=3')) {
  throw new Error(`a206 states before mismatch: ${[...before.hits.a206]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a646').jump = 'a2051';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2071', name: '', text: '一緒に開けることを、俺の「見るしかない」で守り番を破ることにも、見たいだけの俺の目で真実を済ませることにもせず、彼女が自分の言葉で「破らせないで」と言える守り番が俺の「しかない」で破られず、「一緒に開けようって言ってくれた」「怖くないよ、悠太となら」と後で読まれる手にもされず、見た先まで彼女の目と俺の隣であるよう、開けることを破ることにも済ませることにもしないための手だった。さくらは缶の蓋に手を添え、俺はその隣で息を止めた。', jump: 'a206' });

// 変更後の検証：新規場面は trust=3 のみ、a206 は両経路、両ED到達
const after = explore();
if (after.hits.a2051.size !== before.hits.a646.size || ![...after.hits.a2051].every(s => s.includes('trust=3'))) {
  throw new Error(`a2051 states mismatch: ${[...after.hits.a2051]} vs a646 before ${[...before.hits.a646]}`);
}
const a206trustAfter = new Set([...after.hits.a206].map(c => c.split(',')[0]));
if (!a206trustAfter.has('trust=1') || !a206trustAfter.has('trust=3')) {
  throw new Error(`a206 merge mismatch: ${[...after.hits.a206]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a206').slice().sort().join(',') !== 'a2050,a2071') {
  throw new Error(`a206 predecessors after edit mismatch: ${JSON.stringify(predsOf('a206'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2051-a2071 (${SCENE.length + 1} nodes), a646->a2051, merge a206; a646 states=${before.hits.a646.size}, a2051 states=${after.hits.a2051.size}, ends=${[...after.endsReached].join(',')}`);
