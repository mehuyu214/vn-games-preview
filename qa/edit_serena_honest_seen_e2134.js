// W2 質的改善：セレナ編 選択肢 e50「何も見なかったことにする」
// （honest=0）経路の、「守るために黙ります」「逃げません」の約束
// 未履行解消。黙ることを見たことを消す嘘にすることにも優しいと
// 受け取られて楽になる配慮にすることにもしない選び直し
// e2134-e2164 を挿入し、合流 e64 へ接続
// 診断（2026-12-20 23:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（セレナ e50 の短い側「何も見なかった
// ことにする」19ノード側、合流 e64 の照合）を実施した。選択直前の
// e1260-e1288 でベルタは「見ぬふりが一番、楽です」と言い、悠太は
// 「楽に、なりたいだけかもしれません」と逃げを自覚し、セレナは
// 「楽な嘘は、いりませんわ」「わたくしも、嘘のままでいたくないの」
// と言い、悠太は「黙るなら、守るために黙ります」「逃げません」と
// 約束してから e50 へ進む。ところが honest=0 経路では悠太が
// 「……何も見てません。聞いてもいません」（e58-e405）と見たことを
// 消す言い方をし、セレナに「優しい嘘ですわね。ありがとう、先生」
// （e59-e327）と礼を言われると「嘘じゃなくて、配慮です」と名づけ
// 直し、ベルタに「判定、今のは嘘です」と判定されても内心で
// 「少しは配慮を」と冗談にするだけで e64「翌週」へ直行していた。
// 選択直前に否定したはずの楽な嘘と、嘘をつく側になる言い方が
// その場で成立し、「守るために黙る」履行——見たことを消さず、
// 言える日まで目をそらさず待つこと——も「逃げません」への答えも
// 描かれていなかった。honest=1 経路には「理由はあります。でも今は
// 言えませんの」「来ますわ。きっと、先生ご自身の手で」という言える
// 日への具体的な橋があるのに対し、honest=0 経路は配慮という
// 名づけ直しのみで、翌週のグレゴリー来訪へどう日常が続くのかも
// 示されないままだった。下流の honest=0 回顧（e912-e917「あの
// 優しい嘘が、わたくしを守ってくれたの」、e1097-e1101「あの優しい
// 嘘に、守られましたわ」）は優しい嘘に守られたことを根拠にするが、
// 経路上の行為は見てませんという否認と配慮への名づけ直しのみで、
// 守った根拠が示されないままだった。既存の選び直しとの切り分け：
// 選択直前の e1288 が「聞くことも、黙ることも、セレナの嘘から目を
// そらさないための手だった」という聞くか黙るかの判断の軸、後の
// e1500／e1533 が最初の日を今日の言葉の資格・採点にしない軸、
// e1566／e1604 が最初の日を言えなかったことの答えにしない軸、
// e1715／e1754 が最初の日を今夜の資格・手柄にしない軸であるのに
// 対し、ここでは黙ることの中身そのもの——黙ることを、見てませんと
// 見たことを消す嘘にすることでも、優しいと礼を言われて楽になる
// 配慮にすることでもなく、見たことを消さず守るために黙り、目を
// そらさず待つこと——という黙ることの帰属の軸が別であることを
// 現行テキストで確認して対象にした（「配慮、は」「嘘でした」
// 「配慮、と」「言ったのに」「見てませんと」「元通りだと」「思えて」
// 「礼を言われて」「終われると」「思いました」「見たことは、」
// 「消さないで」「消しません」「配慮とも」「言いません」
// 「目をそらさず」「待っています」「嘘か、配慮か。」「わたくしの
// 嘘ね」「ここで、待ってね」「この場は丸く収まる」「見たことを
// 消して楽になる嘘」「見たことを消す嘘」「優しいと受け取られて
// 楽になる配慮」「冷めたお茶を一口」「向かいに座り直した」
// 「教科書を開き」「笑顔のまま俺を見た」「言える日のまま」
// 「礼を受け取る」「楽になる言葉」「判定のあと」「お茶の湯気の
// 向こうでセレナは笑ったままだった」はセレナ編に未使用。
// 「楽な嘘は、」「いりませんわ」「逃げないで」「くださいまし」
// 「黙るなら、」「守るために」「黙ります」は選択直前の彼女と
// 悠太の言葉への意図的な回収として再使用する）。対応：e408 の
// jump を e64 から新規場面へ付け替え、honest=0 経路だけに挿入
// した（honest=1 経路は e579 から従来どおり e64 へ合流）。新規
// 場面ではベルタの判定のあと、お茶の湯気の向こうで笑ったままの
// セレナの前で、悠太が「配慮、は嘘でした」と言い直しにかかるが、
// セレナは「配慮、と言ったのに」と小さく衝突する。悠太は
// 「見てませんと元通りだと思えて。礼を言われて終われると思いました」
// と逃げの正体を認め、セレナは「楽な嘘はいりませんわ。見たことは、
// 消さないで。逃げないでくださいまし」と本音を口にする。悠太は
// 「見たことは、消しません。配慮とも言いません。黙るなら、守る
// ために黙ります。目をそらさず待っています」と向き合い方を選び
// 直し、セレナは「嘘か、配慮か。どちらも、わたくしの嘘ね。ここで、
// 待ってね」と受ける。地の文「何も見なかったことにすることも、
// 優しい配慮と名づけて礼を受け取ることも、彼女が自分の言葉で
// 『楽な嘘はいりませんわ』と言える嘘を俺の『見てません』で消さず、
// 『ありがとう』と楽になる言葉にもせず、見たことが彼女の言える
// 日のままであるよう、黙ることを見たことを消す嘘にすることにも
// 優しいと受け取られて楽になる配慮にすることにもしないための
// 手だった。俺は冷めたお茶を一口飲み、彼女の向かいに座り直した。
// セレナは教科書を開き、笑顔のまま俺を見た」で e64 へ接続した。
// e64 の翌週は見たことを消さず向かいに座り直して日常が続いた
// 続きとして、下流回顧の「優しい嘘に守られた」は見たことを消さず
// 守るために黙って待った行為として地続きになった。選択肢・
// フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。edit スクリプトのフラグ付き状態探索で、
// 変更前に e408 へ到達する状態が honest=0 のみ・e64 へ到達する
// 状態が honest 0/1 であること、変更後に新規場面へ到達する状態が
// honest=0 のみ・e64 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2134', '', 'ベルタさんの判定のあと、お茶の湯気の向こうでセレナは笑ったままだった。「配慮」と言えば、この場は丸く収まる。だがそれは、見たことを消して楽になる嘘だった。', 'e2135'],
  ['e2135', '悠太', '配慮、は', 'e2136'],
  ['e2136', '悠太', '嘘でした', 'e2137'],
  ['e2137', 'セレナ', '配慮、と', 'e2138', { face: 'sad', char: true }],
  ['e2138', 'セレナ', '言ったのに', 'e2139', { face: 'sad', char: true }],
  ['e2139', '悠太', '見てませんと', 'e2140'],
  ['e2140', '悠太', '元通りだと', 'e2141'],
  ['e2141', '悠太', '思えて', 'e2142'],
  ['e2142', '悠太', '礼を言われて', 'e2143'],
  ['e2143', '悠太', '終われると', 'e2144'],
  ['e2144', '悠太', '思いました', 'e2145'],
  ['e2145', 'セレナ', '楽な嘘は、', 'e2146', { face: 'serious', char: true }],
  ['e2146', 'セレナ', 'いりませんわ', 'e2147', { face: 'serious', char: true }],
  ['e2147', 'セレナ', '見たことは、', 'e2148', { face: 'serious', char: true }],
  ['e2148', 'セレナ', '消さないで', 'e2149', { face: 'serious', char: true }],
  ['e2149', 'セレナ', '逃げないで', 'e2150', { face: 'serious', char: true }],
  ['e2150', 'セレナ', 'くださいまし', 'e2151', { face: 'serious', char: true }],
  ['e2151', '悠太', '見たことは、', 'e2152'],
  ['e2152', '悠太', '消しません', 'e2153'],
  ['e2153', '悠太', '配慮とも', 'e2154'],
  ['e2154', '悠太', '言いません', 'e2155'],
  ['e2155', '悠太', '黙るなら、', 'e2156'],
  ['e2156', '悠太', '守るために', 'e2157'],
  ['e2157', '悠太', '黙ります', 'e2158'],
  ['e2158', '悠太', '目をそらさず', 'e2159'],
  ['e2159', '悠太', '待っています', 'e2160'],
  ['e2160', 'セレナ', '嘘か、配慮か。', 'e2161', { face: 'smile', char: true }],
  ['e2161', 'セレナ', 'どちらも、', 'e2162', { face: 'smile', char: true }],
  ['e2162', 'セレナ', 'わたくしの嘘ね', 'e2163', { face: 'smile', char: true }],
  ['e2163', 'セレナ', 'ここで、待ってね', 'e2164', { face: 'smile', char: true }],
];

// 前提：選択肢 e50 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'e50');
const expectedChoice = [
  { text: '正直に聞く「なぜ隠すんですか」', jump: 'e51', set: { love: 1, honest: 1 } },
  { text: '何も見なかったことにする', jump: 'e58', set: { honest: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`e50 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'e408');
if (!tail || tail.name !== '悠太' || tail.text !== '少しは配慮を）' || tail.jump !== 'e64') {
  throw new Error(`e408 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e64').slice().sort().join(',') !== 'e408,e579') {
  throw new Error(`e64 predecessors mismatch: ${JSON.stringify(predsOf('e64'))}`);
}
// 新規ID帯：e2133 がセレナ編末尾、e2134 以降は未使用
if (!g.scenes.find(x => x.id === 'e2133')) throw new Error('e2133 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2134) throw new Error(`unexpected id >= e2134: ${n.id}`);
}
// 前提：選択直前の逃げの自覚と条件と約束、選択直前の軸、honest=0 経路の
// 否認と配慮への名づけ直しと判定、honest=1 経路の言える日への橋、
// 下流 honest=0 回顧、既存の選び直し軸
const checks = [
  ['e1260', '見ぬふりをすれば、授業は元通りになる'],
  ['e1265', '楽に、なりたい'],
  ['e1269', '楽な嘘は、'],
  ['e1270', 'いりませんわ'],
  ['e1278', '黙るなら、'],
  ['e1279', '守るために'],
  ['e1280', '黙ります'],
  ['e1283', '逃げないで'],
  ['e1285', '逃げません'],
  ['e1288', 'セレナの嘘から目をそらさないための手だった'],
  ['e727', '見てません。'],
  ['e405', '聞いてもいません。'],
  ['e630', '嘘ですわね。'],
  ['e327', 'ありがとう、先生。'],
  ['e631', '、配慮です。'],
  ['e632', '紙一重ですわ。'],
  ['e728', 'は嘘です。'],
  ['e54', '理由はあります。'],
  ['e56', '来ますわ。きっと、'],
  ['e64', '翌週、館にスーツの男が現れた'],
  ['e915', 'あの優しい嘘が、'],
  ['e917', '守ってくれたの。'],
  ['e1100', 'あの優しい嘘に、'],
  ['e1101', '守られましたわ。'],
  ['e1500', '今日の彼女の言葉が本当だという証明にはならない'],
  ['e1533', '最初の日を採点にしないための手だった'],
  ['e1566', '最後の言葉が出なかったことの答えではない'],
  ['e1604', '言えなかったを最初の日の結果にしないための手だった'],
  ['e1715', '今夜の俺の資格に変えてしまう気がした'],
  ['e1754', '最初の日を今夜の答えにしないための手だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['配慮、は', '嘘でした', '配慮、と', '言ったのに', '見てませんと', '元通りだと', '思えて', '礼を言われて', '終われると', '思いました', '見たことは、', '消さないで', '消しません', '配慮とも', '言いません', '目をそらさず', '待っています', '嘘か、配慮か。', 'わたくしの嘘ね', 'ここで、待ってね', 'この場は丸く収まる', '見たことを消して楽になる嘘', '見たことを消す嘘', '優しいと受け取られて楽になる配慮', '冷めたお茶を一口', '向かいに座り直した', '教科書を開き', '笑顔のまま俺を見た', '言える日のまま', '礼を受け取る', '楽になる言葉', '判定のあと', 'お茶の湯気の向こうでセレナは笑ったままだった']) {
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
  const hits = { e2134: new Set(), e408: new Set(), e64: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`love=${f.love || 0},honest=${f.honest || 0},accept=${f.accept || 0},serious=${f.serious || 0},truth=${f.truth || 0},confess=${f.confess || 0},promise=${f.promise || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e408.size === 0 || ![...before.hits.e408].every(s => s.includes('honest=0'))) {
  throw new Error(`e408 states before mismatch: ${[...before.hits.e408]}`);
}
const e64honestBefore = new Set([...before.hits.e64].map(c => c.split(',')[1]));
if (!e64honestBefore.has('honest=0') || !e64honestBefore.has('honest=1')) {
  throw new Error(`e64 states before mismatch: ${[...before.hits.e64]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e408').jump = 'e2134';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2164', name: '', text: '何も見なかったことにすることも、優しい配慮と名づけて礼を受け取ることも、彼女が自分の言葉で「楽な嘘はいりませんわ」と言える嘘を俺の「見てません」で消さず、「ありがとう」と楽になる言葉にもせず、見たことが彼女の言える日のままであるよう、黙ることを見たことを消す嘘にすることにも優しいと受け取られて楽になる配慮にすることにもしないための手だった。俺は冷めたお茶を一口飲み、彼女の向かいに座り直した。セレナは教科書を開き、笑顔のまま俺を見た。', jump: 'e64' });

// 変更後の検証：新規場面は honest=0 のみ、e64 は両経路、両ED到達
const after = explore();
if (after.hits.e2134.size !== before.hits.e408.size || ![...after.hits.e2134].every(s => s.includes('honest=0'))) {
  throw new Error(`e2134 states mismatch: ${[...after.hits.e2134]} vs e408 before ${[...before.hits.e408]}`);
}
const e64honestAfter = new Set([...after.hits.e64].map(c => c.split(',')[1]));
if (!e64honestAfter.has('honest=0') || !e64honestAfter.has('honest=1')) {
  throw new Error(`e64 merge mismatch: ${[...after.hits.e64]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e64').slice().sort().join(',') !== 'e2164,e579') {
  throw new Error(`e64 predecessors after edit mismatch: ${JSON.stringify(predsOf('e64'))}`);
}
if (predsOf('e2134').join(',') !== 'e408') {
  throw new Error(`e2134 predecessors mismatch: ${JSON.stringify(predsOf('e2134'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted e2134-e2164 (${SCENE.length + 1} nodes), e2134 states=${after.hits.e2134.size}, e64 states=${after.hits.e64.size}`);
