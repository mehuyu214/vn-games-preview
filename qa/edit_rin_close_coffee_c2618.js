// W2 質的改善：凛編 選択肢 c126「熱いコーヒーを淹れて起こす」
// （close=0）経路の、隣で数値を一緒に見て一人で耐えさせない約束への
// 履行欠落解消。起こすことを濃さの合格にも起こし続けることにも
// しない選び直し c2619-c2635 を、close 分岐 c2618 経由で
// close=0 経路だけに挿入し、合流 c134 へ接続
// 診断（2026-12-21 21:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛 c126 close=0 経路の照合）を実施した。
// 選択直前の c1606 で地の文はコーヒーを淹れれば弱さを見せずに済む
// 代わりに疲れた体を起こし続けることになると警告し、悠太は
// 「コーヒーは楽なんです。断られずに済むから」（c1612-c1615）と
// 認め、凛は「平気、はね。頼るのが怖いよ」（c1616-c1618）と言い、
// 悠太は「コーヒーなら、隣で数値を一緒に見ます。一人で耐えさせ
// ません」（c1623-c1627）と約束し、凛は「眠るか、見るか。どちらも、
// 一人じゃないね」（c1628-c1630）と受けて c1631「肩を貸すことも、
// コーヒーを淹れることも、彼女に一人で耐えさせず、弱さの隣に立つ
// ための手だった」で c126 へ進む。ところが close=0 経路は選択肢
// から直接コーヒーの c131 へ入り、凛の「助かるわ。……ふふ、覚えた
// わね、助手くん。合格よ、その濃さは」（c132-c1153）と悠太の内心
// 「（この笑顔があれば、あと3割でも戦える、俺は、きっと）」
// （c133-c520）の後、そのまま夜明けの c134 へ直行していた。
// 「隣で数値を一緒に見ます。一人で耐えさせません」の履行——
// 起きていられたことが凛の言葉で決められ、数値を隣で一緒に見る
// こと——も、凛の「合格よ、その濃さは」への答え——起こすことが
// 濃さの合格で閉じられていないこと——も描かれていなかった。
// コーヒーは凛の「合格よ」で濃さの合格としてその場で成立し、
// 悠太は内心で呟くだけで、起こすことが断られずに済む楽な手段に
// なっていないことも、起き続けるかどうかが凛の言葉で決められた
// ことも示されないままだった。なおコーヒーの場面 c131-c520 は
// close=1 経路の c2471 からも合流する共有場面であり、close=0
// 経路にはその前後に固有の場面が一つもなかった。close=1 経路には
// 30分を延ばすものにも早めるものにもしない履行（c2436-c2471）が
// あるのに対し、close=0 経路は合格と内心の呟きのみで、起こす
// ことが何をすることなのかも示されないままだった。下流の close=0
// 回顧（c1284-c1288「あの夜、熱いコーヒーを淹れてくれた。起きて
// いられた。あなたのおかげ」、c1377-c1382「起きていられたのに、
// 言葉は残せなかった」、c1449-c1456「起きていられた。支えられて
// いたの。今は、分担できるの」）は起きていられたことと支えられて
// いたことを言える根拠にするが、経路上の根拠は凛の「合格よ」と
// 悠太の内心のみで、起きていられたことが凛の決めた起き方である
// 根拠も、支えが隣で数値を見る行為として示された根拠もないまま
// だった。既存の選び直しとの切り分け：選択直前の c1631 が一人で
// 耐えさせず弱さの隣に立つ判断の軸、close=1 経路の c2471 が30分を
// 延ばすものにも早めるものにもしない軸、下流の c1973 が話す勇気を
// 支え方の成果にしない軸、c2125 が頼れたことを借りにしない軸、
// c2566 が支えることを世話の代わりにも見張りにもしない軸であるの
// に対し、ここでは「熱いコーヒーを淹れて起こすこと」の中身その
// もの——起こすことを、凛の「合格よ、その濃さは」で俺の濃さの
// 合格として閉じることでも、「断られずに済む」コーヒーで疲れた体
// を起こし続けることでもなく、起き続けるかどうかを凛が自分の言葉
// で決め、止める合図が彼女の言葉のままであるよう言い直すこと——
// という起こすことの帰属の軸が別であることを現行テキストで確認
// して対象にした（新規フレーズは凛編に未使用、「合格よ、その濃さ
// は」「断られずに済む」「起こし続ける」「隣で数値を一緒に見ます」
// 「この笑顔があれば、あと3割でも戦える」「起きていられた。支え
// られていたの」は選択直前の約束と下流回顧への意図的な回収として
// 再使用する）。
// 対応：共有場面の末尾 c520 の jump を c134 から新規 branch c2618
// （close>=1 は従来どおり c134、close=0 は新規場面）へ付け替え、
// close=0 経路だけに挿入した（c126 の選択肢自体と共有場面は不変。
// close=1 経路は c2618 から従来どおり c134 へ合流）。新規場面では
// 合格で終わりにしたと気づいた悠太が言い直しにかかるが、凛は
// 「濃さの合格よ、それだけ」と小さく衝突する。悠太は「断られずに
// 済むから、と」と楽な手段の正体を認め、凛は「起こすかどうかは
// 私が決めるの」と本音を口にする。悠太は「起こし続けるためじゃ
// なく、隣で数値を一緒に見ます」と向き合い方を選び直し、凛は
// 「止める合図は、私が出すわ。隣で読んで」と受ける。地の文
// 「熱いコーヒーを淹れて起こすことを、凛の『合格よ、その濃さは』で
// 俺の濃さの合格として閉じることにも、『断られずに済む』コーヒーで
// 疲れた体を起こし続けることにもせず、彼女が自分の言葉で『起こす
// かどうかは私が決めるの』と言える起きていられたことが俺の『この
// 笑顔があれば、あと3割でも戦える』で俺の燃料にされず、『起きて
// いられた。支えられていたの』と後で読まれる手にもされず、止める
// 合図が彼女の言葉のままであるよう、起こすことを濃さの合格にも
// 起こし続けることにもしないための手だった。凛はカップを置き、表を
// こちらへ向けた」で c134 へ接続した。c134 の夜明けは数値を隣で
// 一緒に見た夜の続きとして、下流回顧の「起きていられた。支えられ
// ていたの」は濃さの合格ではなく凛の決めた起き方として地続きに
// なった。選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c520／c134 へ
// 到達する状態が close 0/1 であること、変更後に新規場面へ到達する
// 状態が close=0 のみ・c134 へ両経路が到達すること・両ED到達を
// 検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2619', '', '「合格よ、その濃さは」——凛さんはそう言った。俺は「この笑顔があれば、あと3割でも戦える」と思っていた。でもコーヒーは、断られずに済むから楽なはずだった。起こせば、残り3割は進む。凛さんはカップを持ったまま、表を見ていなかった。', 'c2620'],
  ['c2620', '悠太', '合格で、終わりに', 'c2621'],
  ['c2621', '悠太', 'しました', 'c2622'],
  ['c2622', '凛', '濃さの合格よ、', 'c2623', { face: 'serious', char: true }],
  ['c2623', '凛', 'それだけ', 'c2624', { face: 'serious', char: true }],
  ['c2624', '悠太', '断られずに', 'c2625'],
  ['c2625', '悠太', '済むから、と', 'c2626'],
  ['c2626', '凛', '起こすかどうかは', 'c2627', { face: 'serious', char: true }],
  ['c2627', '凛', '私が決めるの', 'c2628', { face: 'serious', char: true }],
  ['c2628', '悠太', '起こし続ける', 'c2629'],
  ['c2629', '悠太', 'ためじゃなく、', 'c2630'],
  ['c2630', '悠太', '隣で数値を', 'c2631'],
  ['c2631', '悠太', '一緒に見ます', 'c2632'],
  ['c2632', '凛', '止める合図は、', 'c2633', { face: 'smile', char: true }],
  ['c2633', '凛', '私が出すわ', 'c2634', { face: 'smile', char: true }],
  ['c2634', '凛', '隣で読んで', 'c2635', { face: 'smile', char: true }],
];

// 前提：選択肢 c126 の分岐と set、共有場面の末尾 c520
const choiceNode = g.scenes.find(x => x.id === 'c126');
const expectedChoice = [
  { text: '肩を貸して、仮眠させる', jump: 'c127', set: { close: 1 } },
  { text: '熱いコーヒーを淹れて起こす', jump: 'c131', set: { close: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c126 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'c520');
if (!tail || tail.name !== '悠太' || tail.text !== '俺は、きっと）' || tail.jump !== 'c134') {
  throw new Error(`c520 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c134').join(',') !== 'c520') {
  throw new Error(`c134 predecessors mismatch: ${JSON.stringify(predsOf('c134'))}`);
}
if (predsOf('c131').slice().sort().join(',') !== 'c126,c2471') {
  throw new Error(`c131 predecessors mismatch: ${JSON.stringify(predsOf('c131'))}`);
}
// 新規ID帯：c2617 が凛編末尾、c2618 以降は未使用
if (!g.scenes.find(x => x.id === 'c2617')) throw new Error('c2617 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2618) throw new Error(`unexpected id >= c2618: ${n.id}`);
}
// 前提：選択直前の警告と隣で数値を見る約束、共有コーヒー場面の合格と
// 内心、下流 close=0 回顧、既存の軸
const checks = [
  ['c1606', '疲れた体を起こし続けることになる'],
  ['c1614', '断られずに'],
  ['c1615', '済むから'],
  ['c1618', '怖いよ'],
  ['c1624', '隣で数値を'],
  ['c1625', '一緒に見ます'],
  ['c1627', 'させません'],
  ['c1628', '眠るか、見るか'],
  ['c1630', '一人じゃないね'],
  ['c1631', '弱さの隣に立つための手だった'],
  ['c405', '凛さん仕様の濃さで'],
  ['c406', '合格よ、'],
  ['c1153', 'その濃さは。'],
  ['c598', 'あと3割でも'],
  ['c520', '俺は、きっと）'],
  ['c1287', '起きていられた'],
  ['c1288', 'あなたのおかげ'],
  ['c1380', '起きていられた'],
  ['c1453', '支えられて'],
  ['c1455', '今は、分担'],
  ['c2471', '30分を延ばすものにも早めるものにもしない'],
  ['c1973', '話す勇気を支え方の成果にしない'],
  ['c2125', '頼れたことを借りにしない'],
  ['c2566', '支えることを世話の代わりにも見張りにもしない'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['合格で、終わりに', '濃さの合格よ', '起こすかどうかは', '私が決めるの', 'ためじゃなく、', '止める合図は', '私が出すわ', '隣で読んで', '濃さの合格として閉じる', '俺の燃料', '表をこちらへ向けた', 'カップを持ったまま', '起こすことを濃さの合格にも', '止める合図が彼女の言葉のまま']) {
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
  const hits = { c2619: new Set(), c520: new Set(), c134: new Set(), c131: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`close=${f.close || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (!before.hits.c520.has('close=0') || !before.hits.c520.has('close=1')) {
  throw new Error(`c520 states before mismatch: ${[...before.hits.c520]}`);
}
if (!before.hits.c134.has('close=0') || !before.hits.c134.has('close=1')) {
  throw new Error(`c134 states before mismatch: ${[...before.hits.c134]}`);
}
if (!before.hits.c131.has('close=0') || !before.hits.c131.has('close=1')) {
  throw new Error(`c131 states before mismatch: ${[...before.hits.c131]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c520').jump = 'c2618';
g.scenes.push({ id: 'c2618', branch: { flag: 'close', min: 1, then: 'c134', else: 'c2619' } });
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2635', name: '', text: '熱いコーヒーを淹れて起こすことを、凛の「合格よ、その濃さは」で俺の濃さの合格として閉じることにも、「断られずに済む」コーヒーで疲れた体を起こし続けることにもせず、彼女が自分の言葉で「起こすかどうかは私が決めるの」と言える起きていられたことが俺の「この笑顔があれば、あと3割でも戦える」で俺の燃料にされず、「起きていられた。支えられていたの」と後で読まれる手にもされず、止める合図が彼女の言葉のままであるよう、起こすことを濃さの合格にも起こし続けることにもしないための手だった。凛はカップを置き、表をこちらへ向けた。', jump: 'c134' });

// 変更後の検証：新規場面は close=0 のみ、c134 は両経路、両ED到達
const after = explore();
if (![...after.hits.c2619].every(s => s === 'close=0') || after.hits.c2619.size === 0) {
  throw new Error(`c2619 states mismatch: ${[...after.hits.c2619]}`);
}
if (!after.hits.c134.has('close=0') || !after.hits.c134.has('close=1')) {
  throw new Error(`c134 merge mismatch: ${[...after.hits.c134]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c134').slice().sort().join(',') !== 'c2618,c2635') {
  throw new Error(`c134 predecessors after edit mismatch: ${JSON.stringify(predsOf('c134'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c2618 branch + c2619-c2635 (${SCENE.length + 2} nodes), c520->c2618, merge c134; ends=${[...after.endsReached].join(',')}`);
