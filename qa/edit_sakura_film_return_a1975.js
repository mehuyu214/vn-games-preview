// W2 質的改善：桜編 選択肢 a232「フィルムは藤堂家へ返す」
// （film=1）経路の、宝を軽くしない約束への履行欠落解消。返すことを
// 軽くすることにも終わらせることにもしない選び直し a1975-a1999 を
// 挿入し、合流 a241 へ接続
// 診断（2026-12-21 04:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a232 の両経路の照合）を実施した。
// 選択直前の a1277-a1305 で悠太は「肩を軽くしたいだけかも
// しれません」（a1279-a1282）と自覚し、さくらは「私の宝を、
// 軽くしないで」（a1283-a1284）、「手放すのは怖いよ。でも、抱える
// のも違うの」（a1288-a1291）と言い、悠太は「返すなら、藤堂さんの
// 前で一緒に宝のまま渡します」（a1292-a1296）と約束して a1305
// 「フィルムを藤堂家へ返すことも、館に保管し二人で守ることも、
// 彼女の宝を軽くせず抱え込まず、祖父の真実を託すための手だった」
// で a232 へ進む。ところが film=1 経路では藤堂の「ありがとう
// ございます。一生、大切に」（a233-a437）とさくらの「おじいちゃん
// も、喜ぶと思う」（a234-a625）の後、悠太は「守る役目は、今日で
// 終わりだな」（a235-a575）と言い、さくらは「うん。……肩が、
// 軽いや」（a236-a716）と受けて、そのまま a241 の個展へ直行して
// いた。「宝のまま一緒に渡します」の履行——宝のまま、彼女と一緒に
// 託すこと——も、「軽くしないで」の履行——肩が軽くなっても宝は
// 軽くならないこと——も描かれていなかった。返すことが肩を軽く
// して守る役目を終えることとしてその場で成立し、手放す怖さへの
// 答えも、藤堂が宝として受け取る行為も示されないままだった。
// film=0 経路には「鍵は二人で」「守り番は、二人で交代だな」という
// 二人で担う形があるのに対し、film=1 経路は役目の終了と肩の軽さ
// のみで、宝が誰の手へどう渡ったのかも示されないままだった。
// 下流の film=1 回顧（a902-a908「フィルム、返してよかったね。
// 藤堂さんの家で大事にされる」、a1025-a1031「藤堂家へ返したよね。
// あちらの家で、大事にされてる。真実も、幸せも、守られてるの」）
// は藤堂家で大事にされることを返してよかった根拠にするが、
// 経路上の行為は「一生、大切に」という約束の言葉と肩の軽さのみで、
// 宝として受け取られた根拠が示されないままだった。既存の
// 選び直しとの切り分け：選択直前の a1305 が「彼女の宝を軽くせず
// 抱え込まず、祖父の真実を託すための手だった」という返すか守るか
// の判断の軸、後の a1450 が返すこと／守ることを真実と幸せが
// 守られた証明にせず灯里へ真実を渡す軸であるのに対し、ここでは
// 「藤堂家へ返すこと」の中身そのもの——返すことを、肩を軽くして
// 守る役目を終えることでも、藤堂さんの「一生、大切に」で宝の
// 行く末を済ませることでもなく、怖さを抱えたまま宝のまま一緒に
// 託し、役目が形を変えて藤堂も担うこと——という軽さの帰属の軸が
// 別であることを現行テキストで確認して対象にした（「缶を置いた跡」
// 「何度も辿っていた」「軽くなったのは肩」「宝まで軽くした」
// 「軽い、は」「役目が終わった」「意味でした」「宝まで、」
// 「軽くなったみたい」「返したら、」「軽くなれると」「思ってました」
// 「手放すのは、」「怖かったの」「大切に、と」「言われても」
// 「宝のまま、」「一緒に渡します」「役目は、形を」「変えます」
// 「私も担います」「宝として、」「受け取ります」
// 「軽くならなくて、」「託す、だね」「肩を軽くして」
// 「守る役目を終える」「宝の行く末」「宝が宝のまま」
// 「軽くすることにも終わらせることにもしない」
// 「缶を両手で受け取り」「そっと手を離した」は桜編に未使用。
// 「肩が、軽いや」「今日で終わり」「一生、大切に」「私の宝を、」
// 「軽くしないで」「大事にされる」は選択直前の彼女の言葉と
// 下流回顧への意図的な回収として再使用する）。
// 対応：a716 の jump を a241 から新規場面へ付け替え、film=1 経路
// だけに挿入した（film=0 経路は a668 から従来どおり a241 へ合流）。
// 新規場面では「肩が、軽いや」と笑ったさくらの前で、悠太が
// 「軽い、は役目が終わった意味でした」と言い直しにかかるが、
// さくらは「宝まで、軽くなったみたい」と小さく衝突する。悠太は
// 「返したら、軽くなれると思ってました」と軽さの正体を認め、
// さくらは「手放すのは、怖かったの。大切に、と言われても」と
// 本音を口にする。悠太は「宝のまま、一緒に渡します。役目は、形を
// 変えます」と向き合い方を選び直し、藤堂は「守る役目は、私も
// 担います。宝として、受け取ります」と答える。さくらは
// 「軽くならなくて、いいの。託す、だね」と受ける。地の文
// 「フィルムを藤堂家へ返すことを、肩を軽くして守る役目を終える
// ことにも、藤堂さんの『一生、大切に』で宝の行く末を済ませる
// ことにもせず、彼女が自分の言葉で『私の宝を、軽くしないで』と
// 言える宝が俺の『今日で終わり』で軽くならず、『大事にされる』と
// 後で読まれる手にもされず、宝が宝のまま藤堂家へ渡るよう、
// 返すことを軽くすることにも終わらせることにもしないための
// 手だった。藤堂さんは缶を両手で受け取り、さくらはそっと手を
// 離した」で a241 へ接続した。a241 の個展は宝のまま託した後の
// 続きとして、下流回顧の「大事にされる」は宝として受け取られた
// 行為として地続きになった。選択肢・フラグ・既存セーブ互換は
// 不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a716 へ到達する
// 状態が film=1 のみ・a241 へ到達する状態が film 0/1 であること、
// 変更後に新規場面へ到達する状態が film=1 のみ・a241 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1975', '', '「肩が、軽いや」と笑ったさくらの指は、缶を置いた跡を何度も辿っていた。軽くなったのは肩のはずなのに、俺の「守る役目は、今日で終わりだな」が、彼女の宝まで軽くしたように聞こえた。', 'a1976'],
  ['a1976', '悠太', '軽い、は', 'a1977'],
  ['a1977', '悠太', '役目が終わった', 'a1978'],
  ['a1978', '悠太', '意味でした', 'a1979'],
  ['a1979', 'さくら', '宝まで、', 'a1980', { face: 'sad', char: true }],
  ['a1980', 'さくら', '軽くなったみたい', 'a1981', { face: 'sad', char: true }],
  ['a1981', '悠太', '返したら、', 'a1982'],
  ['a1982', '悠太', '軽くなれると', 'a1983'],
  ['a1983', '悠太', '思ってました', 'a1984'],
  ['a1984', 'さくら', '手放すのは、', 'a1985', { face: 'serious', char: true }],
  ['a1985', 'さくら', '怖かったの', 'a1986', { face: 'serious', char: true }],
  ['a1986', 'さくら', '大切に、と', 'a1987', { face: 'serious', char: true }],
  ['a1987', 'さくら', '言われても', 'a1988', { face: 'serious', char: true }],
  ['a1988', '悠太', '宝のまま、', 'a1989'],
  ['a1989', '悠太', '一緒に渡します', 'a1990'],
  ['a1990', '悠太', '役目は、形を', 'a1991'],
  ['a1991', '悠太', '変えます', 'a1992'],
  ['a1992', '藤堂', '守る役目は、', 'a1993'],
  ['a1993', '藤堂', '私も担います', 'a1994'],
  ['a1994', '藤堂', '宝として、', 'a1995'],
  ['a1995', '藤堂', '受け取ります', 'a1996'],
  ['a1996', 'さくら', '軽くならなくて、', 'a1997', { face: 'smile', char: true }],
  ['a1997', 'さくら', 'いいの', 'a1998', { face: 'smile', char: true }],
  ['a1998', 'さくら', '託す、だね', 'a1999', { face: 'smile', char: true }],
];

// 前提：選択肢 a232 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'a232');
const expectedChoice = [
  { text: 'フィルムは藤堂家へ返す', jump: 'a233', set: { film: 1 } },
  { text: '館に保管し、二人で守る', jump: 'a237', set: { film: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a232 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'a716');
if (!tail || tail.name !== 'さくら' || tail.text !== '肩が、軽いや' || tail.jump !== 'a241') {
  throw new Error(`a716 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a241').slice().sort().join(',') !== 'a668,a716') {
  throw new Error(`a241 predecessors mismatch: ${JSON.stringify(predsOf('a241'))}`);
}
// 新規ID帯：a1974 が桜編末尾、a1975 以降は未使用
if (!g.scenes.find(x => x.id === 'a1974')) throw new Error('a1974 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 1975) throw new Error(`unexpected id >= a1975: ${n.id}`);
}
// 前提：選択直前の軽くしない約束と軸、film=1 経路の役目終了と肩の軽さ、
// film=0 経路の二人で担う形、下流 film=1 回顧、既存の選び直し軸
const checks = [
  ['a1277', '藤堂家へ返せば、さくらが守り続けた宝を手放すことになる'],
  ['a1279', 'でも、肩を'],
  ['a1280', '軽くしたい'],
  ['a1283', '私の宝を、'],
  ['a1284', '軽くしないで'],
  ['a1288', '手放すのは'],
  ['a1289', '怖いよ'],
  ['a1292', '返すなら、'],
  ['a1293', '藤堂さんの'],
  ['a1295', '宝のまま'],
  ['a1296', '渡します'],
  ['a1305', '彼女の宝を軽くせず抱え込まず、祖父の真実を託すための手だった'],
  ['a233', 'ありがとう'],
  ['a437', '一生、大切に'],
  ['a234', 'おじいちゃんも、'],
  ['a625', '喜ぶと思う'],
  ['a235', '守る役目は、'],
  ['a575', '今日で終わりだな'],
  ['a716', '肩が、軽いや'],
  ['a237', '館の金庫が、'],
  ['a717', '一番安全だ'],
  ['a626', '鍵は二人で'],
  ['a239', '守り番は、'],
  ['a668', '重くない'],
  ['a902', 'フィルム、返して'],
  ['a905', '大事にされる'],
  ['a1029', '大事にされてる。'],
  ['a1450', '真実と幸せが守られた証明にせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['缶を置いた跡', '何度も辿っていた', '軽くなったのは肩', '宝まで軽くした', '軽い、は', '役目が終わった', '意味でした', '宝まで、', '軽くなったみたい', '返したら、', '軽くなれると', '思ってました', '手放すのは、', '怖かったの', '大切に、と', '言われても', '宝のまま、', '一緒に渡します', '役目は、形を', '変えます', '私も担います', '宝として、', '受け取ります', '軽くならなくて、', '託す、だね', '肩を軽くして', '守る役目を終える', '宝の行く末', '宝が宝のまま', '軽くすることにも終わらせることにもしない', '缶を両手で受け取り', 'そっと手を離した']) {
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
  const hits = { a1975: new Set(), a716: new Set(), a241: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`film=${f.film || 0},open=${f.open || 0},doubt=${f.doubt || 0},press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a716.size === 0 || ![...before.hits.a716].every(s => s.includes('film=1'))) {
  throw new Error(`a716 states before mismatch: ${[...before.hits.a716]}`);
}
const a241filmBefore = new Set([...before.hits.a241].map(c => c.split(',')[0]));
if (!a241filmBefore.has('film=0') || !a241filmBefore.has('film=1')) {
  throw new Error(`a241 states before mismatch: ${[...before.hits.a241]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a716').jump = 'a1975';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a1999', name: '', text: 'フィルムを藤堂家へ返すことを、肩を軽くして守る役目を終えることにも、藤堂さんの「一生、大切に」で宝の行く末を済ませることにもせず、彼女が自分の言葉で「私の宝を、軽くしないで」と言える宝が俺の「今日で終わり」で軽くならず、「大事にされる」と後で読まれる手にもされず、宝が宝のまま藤堂家へ渡るよう、返すことを軽くすることにも終わらせることにもしないための手だった。藤堂さんは缶を両手で受け取り、さくらはそっと手を離した。', jump: 'a241' });

// 変更後の検証：新規場面は film=1 のみ、a241 は両経路、両ED到達
const after = explore();
if (after.hits.a1975.size !== before.hits.a716.size || ![...after.hits.a1975].every(s => s.includes('film=1'))) {
  throw new Error(`a1975 states mismatch: ${[...after.hits.a1975]} vs a716 before ${[...before.hits.a716]}`);
}
const a241filmAfter = new Set([...after.hits.a241].map(c => c.split(',')[0]));
if (!a241filmAfter.has('film=0') || !a241filmAfter.has('film=1')) {
  throw new Error(`a241 merge mismatch: ${[...after.hits.a241]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a241').slice().sort().join(',') !== 'a1999,a668') {
  throw new Error(`a241 predecessors after edit mismatch: ${JSON.stringify(predsOf('a241'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a1975-a1999 (${SCENE.length + 1} nodes), a716->a1975, merge a241; a716 states=${before.hits.a716.size}, a1975 states=${after.hits.a1975.size}, ends=${[...after.endsReached].join(',')}`);
