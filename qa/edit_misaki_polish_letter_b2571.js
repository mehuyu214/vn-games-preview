// W2 質的改善：美咲編 選択肢 b191「傘を磨き、感謝の手紙を添えようと
// 提案する」（s3=1）経路の、選択直前の「磨くなら、傷を消さずに埃だけ
// 落とします」「手紙なら、隣で待ちます」「傷は、残して」「言葉は、隣で」
// 「どちらも、逃げてないね」への履行欠落解消。磨くことを傷まで消して
// 後悔まで落とすことにも彼女の分を背負うことにもせず、埃だけを落として
// 手紙を隣で待つと選び直す b2571-b2593 を s3=1 経路だけに挿入し、
// 合流 b202 へ接続。
// 診断（2026-12-22 16:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（美咲編 b191 s3=1 経路、排他31ノード。s3=0 経路には
// b2404-b2430 の選び直しあり）を照合した。選択直前に悠太は「磨くなら、
// 傷を消さずに埃だけ落とします」（b1929-b1931）「手紙なら、隣で待ちます」
// （b1932-b1933）と約束し、美咲は「傷は、残して」「言葉は、隣で」
// 「どちらも、逃げてないね」（b1937-b1940）と受け、b1943「傘を磨くことも、
// そのまま返すことも、父の傘を飾らず言葉から逃げずに彼女の隣に立つための
// 手だった」で b191 へ進む。ところが s3=1 経路では美咲の「隣で見てて。
// 逃げないでね。書き終わるまで」（b1315-b1006）への答えは「傘は俺が
// 磨きます。柄の傷、一つずつ、丁寧に。五年分の埃、全部落とします」
// （b195-b1087）で、内心は「五年分の埃と一緒に、後悔も落ちればいい。
// 彼女の分も、相沢さんの分も」（b197-b1004）と、磨くことが後悔まで
// 落として彼女の分まで背負うことへ滑ったまま、月末の b202 へ直行して
// いた。手紙を書く時間そのものも、隣で待つ履行も画面から消え、下流の
// 「昨夜、書きました」「やっと、書けました」（b947／b1420）と回顧
// b1622-b1628「傘を磨いて、手紙を添えようって言ってくれた。五年分の
// 言葉、ちゃんと届けられるよ」の根拠も、提案したことと磨いたことのみ
// だった。s3=0 経路には言える保証をしない履行（b2404-b2430）があるのに
// 対し、s3=1 経路は器用さを褒められ（b607）後悔まで落とそうとするのみ
// だった。既存の選び直しとの切り分け：選択直前の b1943 が磨く／そのまま
// を飾らず逃げず隣に立つ手とする軸、s3=0 経路の b2430 が言える保証にも
// 言葉を紙に背負わせることにもしない軸、下流 b2181 が届けられることを
// 提案の成果にしない軸であるのに対し、ここでは磨く／待つことの中身
// そのもの——磨くことを傷まで消して後悔まで落とし彼女の分を背負うことに
// せず、埃だけを落として手紙を隣で待つと選び直すこと——という磨くことの
// 帰属の軸が別であることを現行テキストで確認して対象にした（新規
// フレーズは美咲編に未使用、「隣で見てて」「埃だけ」「隣で待ちます」は
// 約束と頼みへの意図的な回収として再使用する）。
// 対応：b1004 の jump を b202 から新規場面へ付け替え、s3=1 経路だけに
// 挿入した（b191 の選択肢自体は不変。s3=0 経路は b2430 から従来どおり
// b202 へ合流）。新規場面では手紙を書く美咲の隣で傘を磨く悠太の手が
// 強くなり、美咲が「手が強いよ」「傷まで、消さないで」と小さく衝突する。
// 悠太は埃を全部落とせば楽になる気がしたと認め、美咲の「後悔は、
// わたしの分」「言葉も、わたしの分」へ「磨くのは、埃だけです。傷は、
// 残します。手紙は、隣で待ちます」と選び直す。美咲は「それなら、
// 書けるよ。隣で見てて」と受ける。地の文で磨くことを消すことにも
// 背負うことにもしないための手として b202 へ接続した。合流後の月末と
// 下流の「昨夜、書きました」は、後悔まで落とされた傘と背負われた言葉
// ではなく、傷を残して隣で待たれた手紙の根拠として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に b1004 へ到達する
// 状態が s3=1 のみ・b202 へ到達する状態が s3 0/1 であること、変更後に
// 新規場面へ到達する状態が s3=1 のみ・b202 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2571', '', 'その夜、閉店後の店で、美咲さんは手紙を書き、俺は傘を磨いていた。柄の傷を一つずつ確かめるはずが、布はだんだん強くなっていた。五年分の埃と一緒に、後悔も落ちればいい。彼女の分も、相沢さんの分も。そう思った手は、傷の上で止まらなかった。', 'b2572'],
  ['b2572', '美咲', '悠太くん、', 'b2573', { face: 'sad', char: true }],
  ['b2573', '美咲', '手が強いよ', 'b2574', { face: 'sad', char: true }],
  ['b2574', '悠太', '埃を、全部', 'b2575'],
  ['b2575', '悠太', '落とせば', 'b2576'],
  ['b2576', '美咲', '傷まで、', 'b2577', { face: 'serious', char: true }],
  ['b2577', '美咲', '消さないで', 'b2578', { face: 'serious', char: true }],
  ['b2578', '悠太', '落とせば、', 'b2579'],
  ['b2579', '悠太', '楽になる気が', 'b2580'],
  ['b2580', '悠太', 'して', 'b2581'],
  ['b2581', '美咲', '後悔は、', 'b2582', { face: 'sad', char: true }],
  ['b2582', '美咲', 'わたしの分', 'b2583', { face: 'sad', char: true }],
  ['b2583', '美咲', '言葉も、', 'b2584', { face: 'serious', char: true }],
  ['b2584', '美咲', 'わたしの分', 'b2585', { face: 'serious', char: true }],
  ['b2585', '悠太', '磨くのは、', 'b2586'],
  ['b2586', '悠太', '埃だけです', 'b2587'],
  ['b2587', '悠太', '傷は、残します', 'b2588'],
  ['b2588', '悠太', '手紙は、', 'b2589'],
  ['b2589', '悠太', '隣で待ちます', 'b2590'],
  ['b2590', '美咲', 'それなら、', 'b2591', { face: 'smile', char: true }],
  ['b2591', '美咲', '書けるよ', 'b2592', { face: 'smile', char: true }],
  ['b2592', '美咲', '隣で見てて', 'b2593', { face: 'smile', char: true }],
];

const choiceNode = g.scenes.find(x => x.id === 'b191');
const expectedChoice = [
  { text: '傘を磨き、感謝の手紙を添えようと提案する', jump: 'b192', set: { s3: 1 } },
  { text: '傘はそのまま返すのがいいと言う', jump: 'b198', set: { s3: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`b191 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'b1004');
if (!tail || tail.name !== '悠太' || tail.text !== '相沢さんの分も）' || tail.jump !== 'b202') {
  throw new Error(`b1004 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b202').slice().sort().join(',') !== 'b1004,b2430') {
  throw new Error(`b202 predecessors mismatch: ${JSON.stringify(predsOf('b202'))}`);
}
if (predsOf('b1004').join(',') !== 'b427') {
  throw new Error(`b1004 predecessors mismatch: ${JSON.stringify(predsOf('b1004'))}`);
}
if (!g.scenes.find(x => x.id === 'b2570')) throw new Error('b2570 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2571) throw new Error(`unexpected id >= b2571: ${n.id}`);
}
const checks = [
  ['b1931', '埃だけ落とします'],
  ['b1933', '隣で待ちます'],
  ['b1937', '傷は、残して'],
  ['b1943', '彼女の隣に立つための手だった'],
  ['b1315', '隣で見てて'],
  ['b713', '後悔も'],
  ['b2430', '言える保証をすることにも言葉を紙に背負わせることにもしないための手だった'],
  ['b947', '昨夜、書きました'],
  ['b202', '月末。予報どおりの雨'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['手が強いよ', '傷まで、', 'わたしの分', '埃だけです', '傷は、残します', '書けるよ', '布の力を抜いた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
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
  const hits = { b2571: new Set(), b1004: new Set(), b202: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b1004.size === 0 || ![...before.hits.b1004].every(s => s === 's3=1')) {
  throw new Error(`b1004 states before mismatch: ${[...before.hits.b1004]}`);
}
if (!before.hits.b202.has('s3=0') || !before.hits.b202.has('s3=1')) {
  throw new Error(`b202 states before mismatch: ${[...before.hits.b202]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1004').jump = 'b2571';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2593', name: '', text: '傘を磨くことを、傷まで消して父の傘を飾ることにも、後悔まで落として彼女の分を背負うことにもせず、手紙を隣で待つことを言葉を紙に背負わせることにもせず、彼女が自分の言葉で「後悔は、わたしの分」「それなら、書けるよ」と言える手紙を俺の器用さの手柄にされず、下流の「昨夜、書きました」「やっと、書けました」が俺に背負われた言葉にもされず、磨くことと待つことが彼女の言葉で受け取られるよう、磨くことを消すことにも背負うことにもしないための手だった。美咲さんは手紙に向き直り、俺は布の力を抜いた。', jump: 'b202' });

const after = explore();
if (![...after.hits.b2571].every(s => s === 's3=1') || after.hits.b2571.size === 0) {
  throw new Error(`b2571 states mismatch: ${[...after.hits.b2571]}`);
}
if (!after.hits.b202.has('s3=0') || !after.hits.b202.has('s3=1')) {
  throw new Error(`b202 merge mismatch: ${[...after.hits.b202]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b202').slice().sort().join(',') !== 'b2430,b2593') {
  throw new Error(`b202 predecessors after edit mismatch: ${JSON.stringify(predsOf('b202'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b2571-b2593 (${SCENE.length + 1} nodes), b1004->b2571, merge b202; ends=${[...after.endsReached].join(',')}`);
