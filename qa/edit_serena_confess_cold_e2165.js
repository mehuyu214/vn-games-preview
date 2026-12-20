// W2 質的改善：セレナ編 選択肢 e204「言えない「……寒くなってきた」」
// （confess=0）経路の、寒さに隠れる逃げの未言い直し解消。寒くなって
// きたと言うことを部屋へ戻って夜を終える言葉にも言えなかったことを
// 今告げて消す言葉にもしない選び直し e2165-e2190 を挿入し、合流
// e216 へ接続
// 診断（2026-12-21 00:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち）と W2（質的改善の継続）のみ。U 項目は
// すべて完了済みのため W2 を選んだ。前ランの次回候補（セレナ e204
// の短い側「言えない」14ノード側、合流 e216 の照合）を実施した。
// 選択直前の e1377 で悠太は「寒くなってきたと言えば、答えずに済む
// 代わりに、終わるのが怖いという彼女の本音を、夜の寒さの後ろに
// 置き去りにしてしまう」と逃げの正体を自覚し、e1403 で「合格を餌に
// せず寒さに隠れず、彼女が自分の言葉で答えられるよう隣に立つ」
// ことが軸として示されてから e204 へ進む。ところが confess=0 経路
// では悠太が「……寒くなってきましたね、セレナさん。」（e211-e440）
// と寒さの言葉そのもので答えを避け、セレナは「……そうですわね。
// 風邪をひきますわ。」（e212-e441）と寒さの枠を受け入れ、ベルタに
// 「判定、決定的に逃げました。残念です。」（e213-e495）と判定され
// ても悠太は内心で「（分かってる。自分でもよく分かる……）」
// （e214-e658）と思うだけで、セレナの「部屋に戻りますわ。おやすみ
// なさい。」（e215-e496）で夜が閉じ、e216 の満了日前夜へ直行して
// いた。選択直前に否定したはずの「答えずに済む」逃げがその場で
// 成立し、寒さに隠れない履行——言えないまま、寒い夜に隣にいる
// こと——も、彼女が部屋へ戻る背中への答えも描かれていなかった。
// confess=1 経路には「もう一度、言って」「わたしも。ずっと、好き
// だったの。最初から。」という彼女の言葉で閉じる橋があるのに対し、
// confess=0 経路は判定と内心の自覚のみで、夜がどう終わったのかも
// 示されないままだった。下流の confess=0 回顧（e974-e979「寒く
// なってきたと言われましたわ。でも、その目が、本当のことを言って
// いました」、e1154-e1158「寒くなってきたと言えなかった。今日は、
// 言えましたわね」）は彼の目が本当のことを言っていたことと今日
// 言えたことを根拠にするが、経路上の行為は寒さの言葉と内心の
// 自覚のみで、目で語る根拠も夜を閉じなかった根拠も示されない
// ままだった。既存の選び直しとの切り分け：選択直前の e1403 が
// 「好きですと告げることも、寒くなってきたと言えないことも、合格
// を餌にせず寒さに隠れず隣に立つための手だった」という告げるか
// 言えないかの判断の軸、後の e1831 があの時の言葉を明日の答え・
// 判定の前借りにしない軸、e1916 がベルタの同意を判定の証拠に
// しない軸であるのに対し、ここでは寒さの言葉の中身そのもの——
// 寒くなってきたと言うことを、部屋へ戻って夜を終える言葉にする
// ことでも、言えなかったことを今告げて消す言葉にすることでも
// なく、言えないまま寒い夜に隣にいること——という寒さの帰属の
// 軸が別であることを現行テキストで確認して対象にした（「寒くなって、は」
// 「逃げでした」「風邪を、」「ひきますわと」「言ったのに」
// 「寒いと言えば、」「部屋へ戻れて」「思いました」「寒さに、隠」
// 「れないで」「お答えは、」「急ぎませんわ」「隠れません」
// 「今は、言え」「寒い夜に、」「隣にいます」「隠れるか、」
// 「答えを急ぐか。」「わたくしの夜ね」「部屋へ戻る背中」
// 「月明かりの庭」「夜を終える言葉」「言えなかったことを消す」
// 「風が止み」「肩を並べた」「上着の袖をそっとつまみ」
// 「言えないままの夜」はセレナ編に未使用。「答えずに済む」
// 「寒くなって」「隣に、いて」は選択直前の悠太の言葉と e1403 の
// 軸への意図的な回収として再使用する）。対応：e496 の jump を
// e216 から新規場面へ付け替え、confess=0 経路だけに挿入した
// （confess=1 経路は e439 から従来どおり e216 へ合流）。新規場面
// では部屋へ戻る背中を見せたセレナの前で、悠太が「寒くなって、は
// 逃げでした」と言い直しにかかるが、セレナは「風邪を、ひきますわ
// と言ったのに」と小さく衝突する。悠太は「寒いと言えば、部屋へ
// 戻れて。答えずに済むと思ってました」と逃げの正体を認め、セレナは
// 「寒さに、隠れないで。お答えは、急ぎませんわ。隣に、いて」と
// 本音を口にする。悠太は「隠れません。今は、言えません。寒い夜に、
// 隣にいます」と向き合い方を選び直し、セレナは「隠れるか、答えを
// 急ぐか。どちらも、わたくしの夜ね。隣に、いてね」と受ける。
// 地の文「寒くなってきたと言うことを、部屋へ戻って夜を終える言葉
// にも、言えなかったことを今告げて消す言葉にもせず、彼女が自分の
// 言葉で『寒さに、隠れないで』と言える夜が俺の『答えずに済む』の
// 逃げにならず、『その目が、本当のことを』と後で読まれる目にも
// されず、言えないままの夜が彼女の夜のままであるよう、寒さを夜を
// 終える言葉にも言えなかったことを消す言葉にもしないための手
// だった。風が止み、月明かりの庭で俺は彼女と肩を並べた。セレナは
// 上着の袖をそっとつまみ、こちらを見た」で e216 へ接続した。
// e216 の満了日前夜は言えないまま寒い夜に隣にいた夜の続きとして、
// 下流回顧の「その目が、本当のことを言っていました」は寒さに
// 隠れず隣にいた行為として地続きになった。選択肢・フラグ・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・合意
// あり維持。edit スクリプトのフラグ付き状態探索で、変更前に
// e496 へ到達する状態が confess=0 のみ・e216 へ到達する状態が
// confess 0/1 であること、変更後に新規場面へ到達する状態が
// confess=0 のみ・e216 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2165', '', 'セレナは部屋へ戻る背中を見せた。月明かりの庭で、寒くなってきたと言えば夜は終えられる。だがそれは、答えずに済む逃げだった。', 'e2166'],
  ['e2166', '悠太', '寒くなって、は', 'e2167'],
  ['e2167', '悠太', '逃げでした', 'e2168'],
  ['e2168', 'セレナ', '風邪を、', 'e2169', { face: 'sad', char: true }],
  ['e2169', 'セレナ', 'ひきますわと', 'e2170', { face: 'sad', char: true }],
  ['e2170', 'セレナ', '言った、のに', 'e2171', { face: 'sad', char: true }],
  ['e2171', '悠太', '寒いと言えば、', 'e2172'],
  ['e2172', '悠太', '部屋へ戻れて', 'e2173'],
  ['e2173', '悠太', '答えずに済むと', 'e2174'],
  ['e2174', '悠太', '思ってました', 'e2175'],
  ['e2175', 'セレナ', '寒さに、隠', 'e2176', { face: 'serious', char: true }],
  ['e2176', 'セレナ', 'れないで', 'e2177', { face: 'serious', char: true }],
  ['e2177', 'セレナ', 'おお答えは、', 'e2178', { face: 'serious', char: true }],
  ['e2178', 'セレナ', '急ぎませんわ', 'e2179', { face: 'serious', char: true }],
  ['e2179', 'セレナ', '隣に、いて', 'e2180', { face: 'serious', char: true }],
  ['e2180', '悠太', '隠れません', 'e2181'],
  ['e2181', '悠太', '今は、言え', 'e2182'],
  ['e2182', '悠太', 'ません', 'e2183'],
  ['e2183', '悠太', '寒い夜に、', 'e2184'],
  ['e2184', '悠太', '隣にいます', 'e2185'],
  ['e2185', 'セレナ', '隠れるか、', 'e2186', { face: 'smile', char: true }],
  ['e2186', 'セレナ', '答えを急ぐか。', 'e2187', { face: 'smile', char: true }],
  ['e2187', 'セレナ', 'どちらも、', 'e2188', { face: 'smile', char: true }],
  ['e2188', 'セレナ', 'わたくしの夜ね', 'e2189', { face: 'smile', char: true }],
  ['e2189', 'セレナ', '隣に、いてね', 'e2190', { face: 'smile', char: true }],
];

// 前提：選択肢 e204 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'e204');
const expectedChoice = [
  { text: '告げる「好きです、セレナ」', jump: 'e205', set: { love: 5, confess: 1 } },
  { text: '言えない「……寒くなってきた」', jump: 'e211', set: { confess: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`e204 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'e496');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'おやすみなさい。' || tail.jump !== 'e216') {
  throw new Error(`e496 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e216').slice().sort().join(',') !== 'e439,e496') {
  throw new Error(`e216 predecessors mismatch: ${JSON.stringify(predsOf('e216'))}`);
}
// 新規ID帯：e2164 がセレナ編末尾、e2165 以降は未使用
if (!g.scenes.find(x => x.id === 'e2164')) throw new Error('e2164 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2165) throw new Error(`unexpected id >= e2165: ${n.id}`);
}
// 前提：選択直前の逃げの自覚と軸、confess=0 経路の寒さの言葉と判定と
// 内心の自覚、confess=1 経路の彼女の言葉の橋、下流 confess=0 回顧、
// 既存の選び直し軸
const checks = [
  ['e1377', '寒くなってきたと言えば、答えずに済む'],
  ['e1377', '夜の寒さの後ろに置き去りにしてしまう'],
  ['e1403', '合格を餌にせず寒さに隠れず'],
  ['e1403', '彼女が自分の言葉で答えられるよう隣に立つ'],
  ['e211', '……寒くなって'],
  ['e440', 'セレナさん。'],
  ['e212', '……そう、'],
  ['e441', '風邪をひきますわ。'],
  ['e213', '判定、決定的に逃げ'],
  ['e495', 'ました。残念です。'],
  ['e214', '（分かってる。'],
  ['e658', '分かる……）'],
  ['e215', '部屋に、'],
  ['e496', 'おやすみなさい。'],
  ['e206', '……もう一度'],
  ['e343', '好きだったの。'],
  ['e655', '最初から。'],
  ['e975', '寒くなってきたと'],
  ['e977', 'でも、その目が、'],
  ['e978', '本当のことを'],
  ['e979', '言っていました。'],
  ['e1155', '寒くなってきたと'],
  ['e1156', '言えなかった。'],
  ['e1158', '言えましたわね。'],
  ['e1831', '今夜を明日の答えにしないための手だった'],
  ['e1916', 'ベルタの同意を判定の証拠にしないための手だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['寒くなって、は', '逃げでした', '風邪を、', 'ひきますわと', '言った、のに', '寒いと言えば、', '部屋へ戻れて', '思ってました', '寒さに、隠', 'れないで', 'おお答えは、', '急ぎませんわ', '隠れません', '今は、言え', '寒い夜に、', '隣にいます', '隠れるか、', '答えを急ぐか。', 'わたくしの夜ね', '部屋へ戻る背中', '月明かりの庭', '夜を終える言葉', '言えなかったことを消す', '風が止み', '肩を並べた', '上着の袖をそっとつまみ', '言えないままの夜']) {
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
  const hits = { e2165: new Set(), e496: new Set(), e216: new Set() };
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
if (before.hits.e496.size === 0 || ![...before.hits.e496].every(s => s.includes('confess=0'))) {
  throw new Error(`e496 states before mismatch: ${[...before.hits.e496]}`);
}
const e216confessBefore = new Set([...before.hits.e216].map(c => c.split(',')[5]));
if (!e216confessBefore.has('confess=0') || !e216confessBefore.has('confess=1')) {
  throw new Error(`e216 states before mismatch: ${[...before.hits.e216]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e496').jump = 'e2165';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2190', name: '', text: '寒くなってきたと言うことを、部屋へ戻って夜を終える言葉にも、言えなかったことを今告げて消す言葉にもせず、彼女が自分の言葉で「寒さに、隠れないで」と言える夜が俺の「答えずに済む」の逃げにならず、「その目が、本当のことを」と後で読まれる目にもされず、言えないままの夜が彼女の夜のままであるよう、寒さを夜を終える言葉にも言えなかったことを消す言葉にもしないための手だった。風が止み、月明かりの庭で俺は彼女と肩を並べた。セレナは上着の袖をそっとつまみ、こちらを見た。', jump: 'e216' });

// 変更後の検証：新規場面は confess=0 のみ、e216 は両経路、両ED到達
const after = explore();
if (after.hits.e2165.size !== before.hits.e496.size || ![...after.hits.e2165].every(s => s.includes('confess=0'))) {
  throw new Error(`e2165 states mismatch: ${[...after.hits.e2165]} vs e496 before ${[...before.hits.e496]}`);
}
const e216confessAfter = new Set([...after.hits.e216].map(c => c.split(',')[5]));
if (!e216confessAfter.has('confess=0') || !e216confessAfter.has('confess=1')) {
  throw new Error(`e216 merge mismatch: ${[...after.hits.e216]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e216').slice().sort().join(',') !== 'e2190,e439') {
  throw new Error(`e216 predecessors after edit mismatch: ${JSON.stringify(predsOf('e216'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2165-e2190 (${SCENE.length + 1} nodes), e496->e2165, merge e216; e496 states=${before.hits.e496.size}, e2165 states=${after.hits.e2165.size}, ends=${[...after.endsReached].join(',')}`);
