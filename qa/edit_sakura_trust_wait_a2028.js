// W2 質的改善：桜編 選択肢 a197「約束は約束だ。開けずに渡そう」
// （trust=1）経路の、隣で渡し二人で待つ約束への履行欠落解消。渡すことを
// 終わらせることにも一人で待たせることにもしない選び直し
// a2028-a2050 を挿入し、合流 a206 へ接続
// 診断（2026-12-21 06:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a197 両経路の照合）を実施した。
// 選択直前の a1252 で地の文は渡すことを「約束を盾にして真実を
// 見ずに済ませ、彼女が一人で守ってきた重さを終わらせた顔だけを
// 残すこと」と警告し、悠太は「渡す、は逃げられます。約束を盾に
// できます。見ずに済むから」（a1258-a1261）と自覚し、「渡すなら、
// 隣で渡します。開ける日を、二人で待ちます」（a1269-a1272）と
// 約束して a1276「約束を盾にせず真実から逃げずに彼女の隣に立つ
// ための手だった」で a197 へ進む。ところが trust=1 経路では悠太の
// 「藤堂に渡せば、全部終わる」（a202-a664）とさくらの「うん。
// わたしも、楽になれる」（a203-a622）、悠太の内心「（楽、の声が
// 一番、平らだった）」（a204-a516）の後、さくらは「……ごめん、
// 少し一人にさせて」（a205-a569）と言って、そのまま a206 へ
// 直行していた。「隣で渡します。開ける日を、二人で待ちます」の
// 履行——待つ日々を彼女一人に背負わせないこと——も、「全部
// 終わる」への言い直し——渡すことが逃げになっていないこと——も
// 描かれていなかった。渡すことが全部終わらせることとしてその場で
// 成立し、経路は「少し一人にさせて」で閉じ、「一人じゃないね」
// （a1275）と正反対の終わり方になっていた。trust=3 経路には
// さくらの「わたしも、怖いけど。見たい」という彼女自身の見る声が
// あるのに対し、trust=1 経路は平らな「楽になれる」への答えも、
// 明日隣で渡す行為も示されないままだった。下流の trust=1 回顧
// （a937-a941「約束は約束だって言ってくれた。守るって、決めたん
// だよね。じゃあ、渡そう」）は言ってくれたことを渡そうの根拠に
// するが、経路上の悠太の言葉は「全部終わる」のみで、隣で待つと
// 言った根拠が示されないままだった。既存の選び直しとの切り分け：
// 選択直前の a1276 が開けるか渡すかの判断の軸、後の a1844 が
// 開けること／渡すことを信頼／約束の証拠にしない軸、a1337 が
// 平らな笑顔を合図にせず隣で見送る軸であるのに対し、ここでは
// 「開けずに渡すこと」の中身そのもの——渡すことを、全部終わら
// せることでも、「少し一人にさせて」と言った彼女を待つ日々まで
// 一人にすることでもなく、今は扉の向こうで待ち、開ける日を二人で
// 待つこと——という待つことの帰属の軸が別であることを現行
// テキストで確認して対象にした（「全部終わる」が残っていた」
// 「待つ重さまで終わった」「一人になりたいのは」「今この瞬間」
// 「待つ日々まで」「一人で背負う」「背負うことではなかった」
// 「全部終わる、は」「待つことまで」「終わったことに」
// 「する言い方でした」「一人にさせてと」「言ったのに」
// 「逃げられると」「思えました」「楽になれる、は」「待つのが」
// 「怖い、なの」「今は、一人で」「いいです」「明日も、隣で」
// 「じゃあ、扉の」「待ってて」「終わらせることにも一人で待たせる
// ことにもしない」「逃げにされず」「二人の待つ日」「暗室の扉の
// 向こうで待った」「缶のそばで」は桜編に未使用。「全部終わる」
// 「少し一人にさせて」「一人じゃないね」「二人で待ちます」
// 「約束は約束だって言ってくれた」は選択直前の約束と下流回顧への
// 意図的な回収として再使用する）。
// 対応：a569 の jump を a206 から新規場面へ付け替え、trust=1 経路
// だけに挿入した（trust=3 経路は a646 から従来どおり a206 へ合流）。
// 新規場面では「少し一人にさせて」と言ったさくらの前で、悠太が
// 「全部終わる、は待つことまで終わったことにする言い方でした」と
// 言い直しにかかるが、さくらは「一人にさせてと言ったのに」と
// 小さく衝突する。悠太は「渡せば逃げられると思えました」と逃げの
// 正体を認め、さくらは「楽になれる、は待つのが怖い、なの」と
// 本音を口にする。悠太は「今は、一人でいいです。開ける日は、
// 二人で待ちます。明日も、隣で渡します」と向き合い方を選び直し、
// さくらは「じゃあ、扉の向こうで待ってて」と受ける。地の文
// 「開けずに渡すことを、藤堂に渡せば全部終わると終わらせることに
// も、「少し一人にさせて」と言った彼女を待つ日々まで一人にする
// ことにもせず、彼女が自分の言葉で「一人じゃないね」と言える
// 約束が俺の「全部終わる」で逃げにされず、「約束は約束だって
// 言ってくれた」と後で読まれる手にもされず、開ける日が二人の
// 待つ日であるよう、渡すことを終わらせることにも一人で待たせる
// ことにもしないための手だった。俺は暗室の扉の向こうで待った。
// さくらは缶のそばで、小さく息を吐いた」で a206 へ接続した。
// a206 の決断の夜は扉の向こうで待った夜の続きとして、下流回顧の
// 「言ってくれた」は隣で待つと言った行為として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID
// 不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a569 へ到達する
// 状態が trust=1 のみ・a206 へ到達する状態が trust 1/3 であること、
// 変更後に新規場面へ到達する状態が trust=1 のみ・a206 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2028', '', '「少し一人にさせて」と言ったさくらの前で、俺の「全部終わる」が残っていた。渡せば終わる。そう言えば、開ける日を待つ重さまで終わったことにできた。でも彼女が一人になりたいのは今この瞬間で、待つ日々まで一人で背負うことではなかったはずだ。', 'a2029'],
  ['a2029', '悠太', '全部終わる、は', 'a2030'],
  ['a2030', '悠太', '待つことまで', 'a2031'],
  ['a2031', '悠太', '終わったことに', 'a2032'],
  ['a2032', '悠太', 'する言い方でした', 'a2033'],
  ['a2033', 'さくら', '一人にさせてと', 'a2034', { face: 'sad', char: true }],
  ['a2034', 'さくら', '言ったのに', 'a2035', { face: 'sad', char: true }],
  ['a2035', '悠太', '渡せば', 'a2036'],
  ['a2036', '悠太', '逃げられると', 'a2037'],
  ['a2037', '悠太', '思えました', 'a2038'],
  ['a2038', 'さくら', '楽になれる、は', 'a2039', { face: 'serious', char: true }],
  ['a2039', 'さくら', '待つのが', 'a2040', { face: 'serious', char: true }],
  ['a2040', 'さくら', '怖い、なの', 'a2041', { face: 'serious', char: true }],
  ['a2041', '悠太', '今は、一人で', 'a2042'],
  ['a2042', '悠太', 'いいです', 'a2043'],
  ['a2043', '悠太', '開ける日は', 'a2044'],
  ['a2044', '悠太', '二人で待ちます', 'a2045'],
  ['a2045', '悠太', '明日も、隣で', 'a2046'],
  ['a2046', '悠太', '渡します', 'a2047'],
  ['a2047', 'さくら', 'じゃあ、扉の', 'a2048', { face: 'smile', char: true }],
  ['a2048', 'さくら', '向こうで', 'a2049', { face: 'smile', char: true }],
  ['a2049', 'さくら', '待ってて', 'a2050', { face: 'smile', char: true }],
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
const tail = g.scenes.find(x => x.id === 'a569');
if (!tail || tail.name !== 'さくら' || tail.text !== '少し一人にさせて' || tail.jump !== 'a206') {
  throw new Error(`a569 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a206').slice().sort().join(',') !== 'a569,a646') {
  throw new Error(`a206 predecessors mismatch: ${JSON.stringify(predsOf('a206'))}`);
}
// 新規ID帯：a2027 が桜編末尾、a2028 以降は未使用
if (!g.scenes.find(x => x.id === 'a2027')) throw new Error('a2027 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2028) throw new Error(`unexpected id >= a2028: ${n.id}`);
}
// 前提：選択直前の盾警告と隣で待つ約束、trust=1 経路の全部終わると
// 一人にさせて、trust=3 経路の見る声、下流 trust=1 回顧、既存軸
const checks = [
  ['a1252', '約束を盾にして真実を見ずに済ませ'],
  ['a1258', '渡す、は'],
  ['a1259', '逃げられます'],
  ['a1260', '約束を盾にできます'],
  ['a1269', '渡すなら、'],
  ['a1270', '隣で渡します'],
  ['a1272', '二人で待ちます'],
  ['a1275', '一人じゃないね'],
  ['a1276', '約束を盾にせず真実から逃げずに彼女の隣に立つための手だった'],
  ['a664', '全部終わる'],
  ['a622', 'も、楽になれる'],
  ['a516', '一番、平らだった'],
  ['a569', '少し一人にさせて'],
  ['a646', '。見たい'],
  ['a937', '約束は約束だって'],
  ['a938', '言ってくれた。'],
  ['a1844', '信頼の証拠や約束の証拠にせず'],
  ['a1363', '平らな笑顔を助けを求める合図にせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['全部終わる」が残っていた', '待つ重さまで終わった', '一人になりたいのは', '今この瞬間', '待つ日々まで', '一人で背負う', '背負うことではなかった', '全部終わる、は', '待つことまで', '終わったことに', 'する言い方でした', '一人にさせてと', '言ったのに', '逃げられると', '思えました', '楽になれる、は', '待つのが', '怖い、なの', '今は、一人で', 'いいです', '明日も、隣で', 'じゃあ、扉の', '待ってて', '終わらせることにも一人で待たせることにもしない', '逃げにされず', '二人の待つ日', '暗室の扉の向こうで待った', '缶のそばで']) {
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
  const hits = { a2028: new Set(), a569: new Set(), a206: new Set() };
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
if (before.hits.a569.size === 0 || ![...before.hits.a569].every(s => s.includes('trust=1'))) {
  throw new Error(`a569 states before mismatch: ${[...before.hits.a569]}`);
}
const a206trustBefore = new Set([...before.hits.a206].map(c => c.split(',')[0]));
if (!a206trustBefore.has('trust=1') || !a206trustBefore.has('trust=3')) {
  throw new Error(`a206 states before mismatch: ${[...before.hits.a206]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a569').jump = 'a2028';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2050', name: '', text: '開けずに渡すことを、藤堂に渡せば全部終わると終わらせることにも、「少し一人にさせて」と言った彼女を待つ日々まで一人にすることにもせず、彼女が自分の言葉で「一人じゃないね」と言える約束が俺の「全部終わる」で逃げにされず、「約束は約束だって言ってくれた」と後で読まれる手にもされず、開ける日が二人の待つ日であるよう、渡すことを終わらせることにも一人で待たせることにもしないための手だった。俺は暗室の扉の向こうで待った。さくらは缶のそばで、小さく息を吐いた。', jump: 'a206' });

// 変更後の検証：新規場面は trust=1 のみ、a206 は両経路、両ED到達
const after = explore();
if (after.hits.a2028.size !== before.hits.a569.size || ![...after.hits.a2028].every(s => s.includes('trust=1'))) {
  throw new Error(`a2028 states mismatch: ${[...after.hits.a2028]} vs a569 before ${[...before.hits.a569]}`);
}
const a206trustAfter = new Set([...after.hits.a206].map(c => c.split(',')[0]));
if (!a206trustAfter.has('trust=1') || !a206trustAfter.has('trust=3')) {
  throw new Error(`a206 merge mismatch: ${[...after.hits.a206]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a206').slice().sort().join(',') !== 'a2050,a646') {
  throw new Error(`a206 predecessors after edit mismatch: ${JSON.stringify(predsOf('a206'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2028-a2050 (${SCENE.length + 1} nodes), a569->a2028, merge a206; a569 states=${before.hits.a569.size}, a2028 states=${after.hits.a2028.size}, ends=${[...after.endsReached].join(',')}`);
