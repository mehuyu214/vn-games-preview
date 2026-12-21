// W2 質的改善：美咲編 選択肢 b155「店長に、相沢の連絡先を聞く」
// （seek=1）経路の、彼女の言葉で聞く約束への履行欠落解消。聞くことを
// 必然で済ませることにも残りにすることにもしない選び直し
// b2515-b2533 を挿入し、合流 b160 へ接続
// 診断（2026-12-21 09:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（美咲 b155 両経路の照合）を実施した。
// 選択直前の b2333 で地の文は聞くことを「彼女の選んだ待つことを
// 俺の段取りで終わらせること」と警告し、悠太は「聞くなら、段取りに
// せず彼女の言葉で聞きます」（b2349-b2352）「待つなら、目を逸らさず
// 隣で待ちます」（b2353-b2355）と約束し、美咲は「段取りか、目を
// 逸らすかどちらも、私の待つことね。逃げじゃないんだね。……決めて
// 悠太くん」（b2356-b2363）と言って b2364「連絡先を聞くことも、雨を
// 待つことも、彼女の選んだ待つことを俺の段取りで終わらせるものにも、
// 待つ姿から目を逸らすものにもしないための手だった」で b155 へ進む。
// ところが seek=1 経路では店長の「連絡先は、知らないよ。本当に。
// 来るかどうかも、彼次第さ」（b156-b1187）の後、悠太は「じゃあ、
// 本当に待つしかないんですね。最後の雨を」（b157-b665）と言って、
// そのまま b160 へ直行していた。「彼女の言葉で聞きます」の履行——
// 聞いた先でも彼女の言葉で待つことを選び直すこと——も、「待つのは、
// 私が選んだの」（b1819-b1821）への答え——待つことが選んだもので
// あり続けること——も描かれていなかった。聞くことが「知らない」で
// 失敗した段取りとして終わり、待つことは「しかない」という必然の
// 残りとしてその場で成立していた。seek=0 経路には美咲の「待ちます。
// 五年間、そうしてきたんです」という彼女自身の待つ声があるのに対し、
// seek=1 経路は彼女が一言も発しないまま合流していた。下流の seek=1
// 回顧（b1576-b1581「あの時、連絡先を聞こうとしたけど店長も知らなくて
// 待つしかなかったから、今ここで会えたんだね」、b1740-b1745「探そうと
// したけど、待つしかなかった。その時間が、今につながった」）は
// 「待つしかなかった」ことを会えた・つながった根拠にするが、経路上の
// 行為は知らないという答えと「しかない」という悠太の言葉のみで、
// 彼女が自分の言葉で待ち直した根拠が示されないままだった。既存の
// 選び直しとの切り分け：選択直前の b2364 が聞くか待つかの判断の軸、
// 後の b2293 がありがとうを五年の答えにしない軸、b2111 が五年を
// 今につながる正解にしない軸、b2222 が言えるを助けの理由にしない軸
// であるのに対し、ここでは「連絡先を聞くこと」の中身そのもの——
// 聞くことを、店長の「知らないよ」で彼女の選んだ待つことを「待つ
// しかない」という必然の残りにすることでも、俺の段取りで五年を
// 終わらせることでもなく、聞いた先でも彼女の言葉で待つことを
// 選び直すこと——という聞くことの帰属の軸が別であることを現行
// テキストで確認して対象にした（「店長の前で残っていた」「しかない、
// と言えば」「連絡先が分からなかった残り」「知らないと言われたから
// ではなかった」「待つしかない、は」「残りにする」「言い方でした」
// 「聞いてくれたのに」「聞けば、五年を」「終わらせられると」
// 「思えていました」「知らない、でも」「待つのは私の」「選んだ
// ことなの」「待つのは、あなたの」「言葉で、選び直して」「隣で、
// 聞いています」「じゃあ、選び直す」「待つの。私の言葉で」「必然の
// 残りにすること」「残りにされず」「聞いた先も彼女の言葉で待つ」
// 「必然で済ませることにも残りにすることにもしない」「傘の柄に
// そっと触れた」「湯のみを置いた」は美咲編に未使用。「選んだ待つ
// ことを」「知らないよ」「彼女の言葉で」「待つのは、私が選んだの」
// 「待つしかなかった」は選択直前の約束と下流回顧への意図的な回収
// として再使用する）。
// 対応：b665 の jump を b160 から新規場面へ付け替え、seek=1 経路
// だけに挿入した（seek=0 経路は b1213 から従来どおり b160 へ合流）。
// 新規場面では「本当に待つしかないんですね」と言った悠太が「待つ
// しかない、は選んだ待つことを残りにする言い方でした」と言い直しに
// かかるが、美咲は「聞いてくれたのに」と小さく衝突する。悠太は
// 「聞けば、五年を終わらせられると思えていました」と段取りの正体を
// 認め、美咲は「知らない、でも待つのは私の選んだことなの」と本音を
// 口にする。悠太は「待つのは、あなたの言葉で、選び直してください。
// 隣で、聞いています」と向き合い方を選び直し、美咲は「じゃあ、
// 選び直す。待つの。私の言葉で」と受ける。地の文「連絡先を聞くことを、
// 店長の『知らないよ』で彼女の選んだ待つことを『待つしかない』と
// いう必然の残りにすることにも、俺の段取りで五年を終わらせることに
// もせず、彼女が自分の言葉で『待つのは、私が選んだの』と言える
// 待つことが俺の『しかない』で残りにされず、『待つしかなかったから、
// 今ここで会えたんだね』と後で読まれる手にもされず、聞いた先も
// 彼女の言葉で待つよう、聞くことを必然で済ませることにも残りに
// することにもしないための手だった。美咲さんは傘の柄にそっと触れた。
// 店長は黙って、湯のみを置いた」で b160 へ接続した。b160 の藤井の
// 登場は彼女の言葉で待ち直した後の続きとして、下流回顧の「待つしか
// なかった」は知らないという事情の中でも選び直された待つこととして
// 地続きになった。選択肢・フラグ・既存セーブ互換は不変、台詞は
// 9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に b665 へ到達する
// 状態が seek=1 のみ・b160 へ到達する状態が seek 0/1 であること、
// 変更後に新規場面へ到達する状態が seek=1 のみ・b160 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2515', '', '「本当に待つしかないんですね」と言った俺の言葉が、店長の前で残っていた。しかない、と言えば、彼女が選んだ待つことを、連絡先が分からなかった残りにできた。でも彼女が待つのは、知らないと言われたからではなかったはずだ。', 'b2516'],
  ['b2516', '悠太', '待つしかない、は', 'b2517'],
  ['b2517', '悠太', '選んだ待つことを', 'b2518'],
  ['b2518', '悠太', '残りにする', 'b2519'],
  ['b2519', '悠太', '言い方でした', 'b2520'],
  ['b2520', '美咲', '聞いてくれたのに', 'b2521', { face: 'serious', char: true }],
  ['b2521', '悠太', '聞けば、五年を', 'b2522'],
  ['b2522', '悠太', '終わらせられると', 'b2523'],
  ['b2523', '悠太', '思えていました', 'b2524'],
  ['b2524', '美咲', '知らない、でも', 'b2525', { face: 'serious', char: true }],
  ['b2525', '美咲', '待つのは私の', 'b2526', { face: 'serious', char: true }],
  ['b2526', '美咲', '選んだことなの', 'b2527', { face: 'serious', char: true }],
  ['b2527', '悠太', '待つのは、あなたの', 'b2528'],
  ['b2528', '悠太', '言葉で、選び直して', 'b2529'],
  ['b2529', '悠太', 'ください', 'b2530'],
  ['b2530', '悠太', '隣で、聞いています', 'b2531'],
  ['b2531', '美咲', 'じゃあ、選び直す', 'b2532', { face: 'smile', char: true }],
  ['b2532', '美咲', '待つの。私の言葉で', 'b2533', { face: 'smile', char: true }],
];

// 前提：選択肢 b155 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'b155');
const expectedChoice = [
  { text: '店長に、相沢の連絡先を聞く', jump: 'b156', set: { seek: 1 } },
  { text: '店長を信じて、雨を待つ', jump: 'b158', set: { seek: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`b155 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'b665');
if (!tail || tail.name !== '悠太' || tail.text !== '最後の雨を' || tail.jump !== 'b160') {
  throw new Error(`b665 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b160').slice().sort().join(',') !== 'b1213,b665') {
  throw new Error(`b160 predecessors mismatch: ${JSON.stringify(predsOf('b160'))}`);
}
// 新規ID帯：b2514 が美咲編末尾、b2515 以降は未使用
if (!g.scenes.find(x => x.id === 'b2514')) throw new Error('b2514 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2515) throw new Error(`unexpected id >= b2515: ${n.id}`);
}
// 前提：選択直前の段取り警告と彼女の言葉で聞く約束、seek=1 経路の
// 知らないと必然、seek=0 経路の彼女の声、下流 seek=1 回顧、既存軸
const checks = [
  ['b1820', '私が選んだの'],
  ['b2333', '俺の段取りで終わらせる'],
  ['b2351', '彼女の言葉で'],
  ['b2355', '隣で待ちます'],
  ['b2364', '段取りで終わらせるものにも'],
  ['b1248', '知らないよ'],
  ['b1187', '彼次第さ'],
  ['b1044', 'しかないんですね'],
  ['b158', '待ちます'],
  ['b1579', '待つしかなかった'],
  ['b1743', '待つしかなかった'],
  ['b2293', '相沢のありがとうを五年の答えにしない'],
  ['b2111', '今につながる正解にせず'],
  ['b2222', '彼女の今の言葉を俺の助けへの答えにすることだ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['店長の前で残っていた', 'しかない、と言えば', '連絡先が分からなかった残り', '知らないと言われたからではなかった', '待つしかない、は', '残りにする', '言い方でした', '聞いてくれたのに', '聞けば、五年を', '終わらせられると', '思えていました', '知らない、でも', '待つのは私の', '選んだことなの', '待つのは、あなたの', '言葉で、選び直して', '隣で、聞いています', 'じゃあ、選び直す', '待つの。私の言葉で', '必然の残りにすること', '残りにされず', '聞いた先も彼女の言葉で待つ', '必然で済ませることにも残りにすることにもしない', '傘の柄にそっと触れた', '湯のみを置いた']) {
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
  const hits = { b2515: new Set(), b665: new Set(), b160: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},ask=${f.ask || 0},s2=${f.s2 || 0},seek=${f.seek || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b665.size === 0 || ![...before.hits.b665].every(s => s.includes('seek=1'))) {
  throw new Error(`b665 states before mismatch: ${[...before.hits.b665]}`);
}
const b160seekBefore = new Set([...before.hits.b160].map(c => c.split(',')[3]));
if (!b160seekBefore.has('seek=0') || !b160seekBefore.has('seek=1')) {
  throw new Error(`b160 states before mismatch: ${[...before.hits.b160]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b665').jump = 'b2515';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2533', name: '', text: '連絡先を聞くことを、店長の「知らないよ」で彼女の選んだ待つことを「待つしかない」という必然の残りにすることにも、俺の段取りで五年を終わらせることにもせず、彼女が自分の言葉で「待つのは、私が選んだの」と言える待つことが俺の「しかない」で残りにされず、「待つしかなかったから、今ここで会えたんだね」と後で読まれる手にもされず、聞いた先も彼女の言葉で待つよう、聞くことを必然で済ませることにも残りにすることにもしないための手だった。美咲さんは傘の柄にそっと触れた。店長は黙って、湯のみを置いた。', jump: 'b160' });

// 変更後の検証：新規場面は seek=1 のみ、b160 は両経路、両ED到達
const after = explore();
if (after.hits.b2515.size !== before.hits.b665.size || ![...after.hits.b2515].every(s => s.includes('seek=1'))) {
  throw new Error(`b2515 states mismatch: ${[...after.hits.b2515]} vs b665 before ${[...before.hits.b665]}`);
}
const b160seekAfter = new Set([...after.hits.b160].map(c => c.split(',')[3]));
if (!b160seekAfter.has('seek=0') || !b160seekAfter.has('seek=1')) {
  throw new Error(`b160 merge mismatch: ${[...after.hits.b160]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b160').slice().sort().join(',') !== 'b1213,b2533') {
  throw new Error(`b160 predecessors after edit mismatch: ${JSON.stringify(predsOf('b160'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b2515-b2533 (${SCENE.length + 1} nodes), b665->b2515, merge b160; b665 states=${before.hits.b665.size}, b2515 states=${after.hits.b2515.size}, ends=${[...after.endsReached].join(',')}`);
