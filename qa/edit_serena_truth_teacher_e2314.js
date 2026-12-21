// W2 質的改善：セレナ編 選択肢 e173「教師面する『授業を続け
// ましょう』」（truth=0）経路の、顔の後ろに隠れず隣で聞くという
// 約束への履行欠落解消。黙ることを本音でない判定にも立派な答え
// にもしない選び直し e2314-e2332 を挿入し、合流 e184 へ接続
// 診断（2026-12-22 00:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（セレナ e173 truth=0 経路の照合）を
// 実施した。選択直前の e1347 で地の文は授業を続けましょうと言えば
// 教師の顔の後ろに隠れて彼女の謝罪を受け取らずに済んでしまうと
// 警告し、悠太は「教師の顔は、楽なんです。傷つかずに済みます
// から」（e1356-e1359）と認め、セレナは「試したのは、謝りたいの。
// でも、怒られるのが、怖いの」（e1360-e1363）と言い、悠太は
// 「黙るなら、顔の後ろに隠れず、隣で聞きます」（e1369-e1372）と
// 約束して e1376「彼女の判定をご褒美にせず教師の顔に隠れず、彼女が
// 自分の言葉で判定できるよう隣に立つための手だった」で e173 へ
// 進む。ところが truth=0 経路では悠太の「……授業を続けましょう。
// それが仕事です」（e179-e375）とセレナの「先生らしい、答えです
// わね。立派ですわ」（e180-e435）、ベルタの「判定、今のは本音じゃ
// ありませんね」（e181-e519）と悠太の内心「（判定が、いちいち一番
// 耳に痛い……）」（e182-e487）、グレゴリーの「では、満了日に
// また。お二人とも、どうか」（e183-e787）の後、そのまま e184 の
// 季節の場面へ直行していた。「顔の後ろに隠れず、隣で聞きます」の
// 履行——彼女の謝罪が隣で聞かれ、謝るかどうかが彼女の言葉のまま
// であること——も、ベルタの「本音じゃありませんね」への答え——
// 教師面が本音でない判定で閉じられていないこと——も描かれて
// いなかった。教師面はセレナの「先生らしい」「立派ですわ」で立派な
// 教師の答えとしてその場で成立し、彼女の「謝りたいの」「怒られる
// のが、怖いの」は受け直されず、悠太は内心で呟くだけで自分の言葉
// で言い直していなかった。truth=1 経路には前ランで本音を合格の
// 判定にも試される資格にもしない履行（e2295-e2313）が入ったのに
// 対し、truth=0 経路は立派ですわと本音じゃありませんねのみで、
// 黙ることが何をすることなのかも示されないままだった。下流の
// truth=0 回顧（e959-e965「授業を続けましょうと教師の顔をなさい
// ました。でも今夜の先生は、もう違いますわ」、e1139-e1144「教師の
// 顔でした。でも、今日は違いますわ。本音のあなたを認めました
// わ」）はあの日が教師の顔だったことと今夜・今日が違うことを
// 言える根拠にするが、経路上の根拠はベルタの判定とセレナの立派
// ですわのみで、あの日の教師面が悠太の言葉で教師の顔として
// 言い直され彼女の謝罪が隣で受け取られた根拠も示されないまま
// だった。既存の選び直しとの切り分け：選択直前の e1376 が判定を
// ご褒美にせず教師の顔に隠れない判断の軸、truth=1 経路の e2313 が
// 本音を合格の判定にも試される資格にもしない軸、下流の e1675 が
// 本音を支える言葉として所有しない軸であるのに対し、ここでは
// 「授業を続けましょうと教師面すること」の中身そのもの——黙る
// ことを、ベルタの「本音じゃありませんね」で本音でない判定として
// 閉じることでも、セレナの「先生らしい」「立派ですわ」で立派な
// 教師の答えとして閉じることでもなく、彼女の謝罪を顔の後ろに
// 隠れず隣で聞き、謝るかどうかが彼女の言葉のままであるよう
// 言い直すこと——という黙ることの帰属の軸が別であることを現行
// テキストで確認して対象にした（新規フレーズはセレナ編に未使用、
// 「本音じゃありませんね」「先生らしい」「立派ですわ」「傷つかずに
// 済みますから」「謝りたいの」「怒られるのが、怖いの」「顔の後ろに
// 隠れず」「隣で聞きます」「教師の顔でした。でも、今日は違います
// わ」は選択直前の約束と下流回顧への意図的な回収として再使用
// する）。
// 対応：e787 の jump を e184 から新規場面へ付け替え、truth=0 経路
// だけに挿入した（truth=1 経路は e2313 から従来どおり e184 へ
// 合流）。新規場面では本音でない判定が当たっていると気づいた
// 悠太が言い直しにかかるが、セレナは「立派で、済みますわね」と
// 小さく衝突する。悠太は「傷つかずに、済むから、と」と楽な顔の
// 正体を認め、セレナは「謝りたいのは、私のほうですわ。謝罪を、
// 聞いてほしいです」と本音を口にする。悠太は「顔の後ろに、隠れませんでした。
// 隣で、謝罪を聞きます」と向き合い方を選び直し、セレナは「なら、
// ここで聞いて。謝るのは私の言葉ですわ」と受ける。地の文「授業を
// 続けましょうと教師面することを、ベルタの『今のは本音じゃありま
// せんね』で本音でない判定として閉じることにも、セレナの『先生
// らしい答えですわね。立派ですわ』で立派な教師の答えとして閉じる
// ことにもせず、彼女が自分の言葉で『謝るのは私の言葉ですわ』と
// 言える謝罪が俺の教師の顔の後ろに置き去りにされず、『教師の顔
// でした。でも、今日は違いますわ』と後で読まれる手にもされず、
// 謝るかどうかが彼女の言葉のままであるよう、黙ることを本音でない
// 判定にも立派な答えにもしないための手だった。セレナは俺の隣で、
// 袖から手を離した」で e184 へ接続した。e184 の季節は謝罪を隣で
// 受け直した日の続きとして、下流回顧の「教師の顔でした」は立派な
// 答えではなく悠太の言葉で言い直された教師の顔として地続きに
// なった。選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に e787 へ到達する
// 状態が truth=0 のみ・e184 へ到達する状態が truth 0/1 であること、
// 変更後に新規場面へ到達する状態が truth=0 のみ・e184 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2314', '', '「判定、今のは本音じゃありませんね」——ベルタさんはそう言った。セレナは「先生らしい、答えですわね。立派ですわ」と言い、グレゴリーさんは「では、満了日にまた。お二人とも、どうか」と続けた。俺は「……授業を続けましょう。それが仕事です」と言っていた。黙るなら、顔の後ろに隠れず隣で聞くはずだった。彼女の謝罪は、まだ空気に残っていた。', 'e2315'],
  ['e2315', '悠太', '教師の顔で、', 'e2316'],
  ['e2316', '悠太', '済ませてました', 'e2317'],
  ['e2317', 'セレナ', '立派で、', 'e2318', { face: 'sad', char: true }],
  ['e2318', 'セレナ', '済みますわね', 'e2319', { face: 'sad', char: true }],
  ['e2319', '悠太', '傷つかずに、', 'e2320'],
  ['e2320', '悠太', '済むから、と', 'e2321'],
  ['e2321', 'セレナ', '謝りたいのは、', 'e2322', { face: 'serious', char: true }],
  ['e2322', 'セレナ', '私のほうですわ', 'e2323', { face: 'serious', char: true }],
  ['e2323', 'セレナ', '謝罪を、', 'e2324', { face: 'serious', char: true }],
  ['e2324', 'セレナ', '聞いてほしいです', 'e2325', { face: 'serious', char: true }],
  ['e2325', '悠太', '顔の後ろに、', 'e2326'],
  ['e2326', '悠太', '隠れませんでした', 'e2327'],
  ['e2327', '悠太', '隣で、謝罪を', 'e2328'],
  ['e2328', '悠太', '聞きます', 'e2329'],
  ['e2329', 'セレナ', 'なら、ここで', 'e2330', { face: 'smile', char: true }],
  ['e2330', 'セレナ', '聞いて。謝るのは', 'e2331', { face: 'smile', char: true }],
  ['e2331', 'セレナ', '私の言葉ですわ', 'e2332', { face: 'smile', char: true }],
];

// 前提：選択肢 e173 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'e173');
const expectedChoice = [
  { text: '本音を言う「認められたい」', jump: 'e174', set: { love: 4, truth: 1 } },
  { text: '教師面する「授業を続けましょう」', jump: 'e179', set: { truth: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`e173 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'e787');
if (!tail || tail.name !== 'グレゴリー' || tail.text !== '、どうか。' || tail.jump !== 'e184') {
  throw new Error(`e787 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e184').slice().sort().join(',') !== 'e2313,e787') {
  throw new Error(`e184 predecessors mismatch: ${JSON.stringify(predsOf('e184'))}`);
}
if (predsOf('e787').join(',') !== 'e376') {
  throw new Error(`e787 predecessors mismatch: ${JSON.stringify(predsOf('e787'))}`);
}
// 新規ID帯：e2313 がセレナ編末尾、e2314 以降は未使用
if (!g.scenes.find(x => x.id === 'e2313')) throw new Error('e2313 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2314) throw new Error(`unexpected id >= e2314: ${n.id}`);
}
// 前提：選択直前の警告と隣で聞く約束、truth=0 経路の教師面と
// 本音でない判定、下流 truth=0 回顧、既存の軸
const checks = [
  ['e1347', '教師の顔の後ろに隠れて、その謝罪を受け取らずに済んでしまう'],
  ['e1356', '教師の顔は、'],
  ['e1358', '傷つかずに'],
  ['e1359', '済みますから'],
  ['e1360', '試したのは、'],
  ['e1361', '謝りたいの'],
  ['e1362', 'でも、怒られる'],
  ['e1363', 'のが、怖いの'],
  ['e1369', '黙るなら、'],
  ['e1370', '顔の後ろに'],
  ['e1371', '隠れず、'],
  ['e1372', '隣で聞きます'],
  ['e1376', '教師の顔に隠れず、彼女が自分の言葉で判定できるよう隣に立つための手だった'],
  ['e179', '……授業を'],
  ['e375', 'それが仕事です。'],
  ['e180', '先生らしい、'],
  ['e435', '立派ですわ。'],
  ['e181', '判定、今のは本音'],
  ['e519', 'じゃありませんね。'],
  ['e487', '番耳に痛い……）'],
  ['e787', '、どうか。'],
  ['e960', '授業を続けましょう'],
  ['e965', '違いますわ。'],
  ['e1140', '教師の顔でした。'],
  ['e1144', '認めましたわ。'],
  ['e2313', '合格の判定にも試される資格にもしない'],
  ['e1675', '本音を支える言葉として所有しない'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['教師の顔で、', '済ませてました', '立派で、', '済みますわね', '済むから、と', '謝りたいのは、', '私のほうですわ', '謝罪を、', '聞いてほしいです', '顔の後ろに、', '隠れませんでした', '隣で、謝罪を', '聞いて。謝るのは', '本音でない判定として閉じる', '立派な教師の答えとして閉じる', '謝罪が俺の教師の顔の後ろに置き去りにされず', '謝るかどうかが彼女の言葉のまま', '袖から手を離した']) {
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
  const hits = { e2314: new Set(), e787: new Set(), e184: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`truth=${f.truth || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e787.size === 0 || ![...before.hits.e787].every(s => s === 'truth=0')) {
  throw new Error(`e787 states before mismatch: ${[...before.hits.e787]}`);
}
if (!before.hits.e184.has('truth=0') || !before.hits.e184.has('truth=1')) {
  throw new Error(`e184 states before mismatch: ${[...before.hits.e184]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e787').jump = 'e2314';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2332', name: '', text: '授業を続けましょうと教師面することを、ベルタの「今のは本音じゃありませんね」で本音でない判定として閉じることにも、セレナの「先生らしい答えですわね。立派ですわ」で立派な教師の答えとして閉じることにもせず、彼女が自分の言葉で「謝るのは私の言葉ですわ」と言える謝罪が俺の教師の顔の後ろに置き去りにされず、「教師の顔でした。でも、今日は違いますわ」と後で読まれる手にもされず、謝るかどうかが彼女の言葉のままであるよう、黙ることを本音でない判定にも立派な答えにもしないための手だった。セレナは俺の隣で、袖から手を離した。', jump: 'e184' });

// 変更後の検証：新規場面は truth=0 のみ、e184 は両経路、両ED到達
const after = explore();
if (![...after.hits.e2314].every(s => s === 'truth=0') || after.hits.e2314.size === 0) {
  throw new Error(`e2314 states mismatch: ${[...after.hits.e2314]}`);
}
if (!after.hits.e184.has('truth=0') || !after.hits.e184.has('truth=1')) {
  throw new Error(`e184 merge mismatch: ${[...after.hits.e184]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e184').slice().sort().join(',') !== 'e2313,e2332') {
  throw new Error(`e184 predecessors after edit mismatch: ${JSON.stringify(predsOf('e184'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2314-e2332 (${SCENE.length + 1} nodes), e787->e2314, merge e184; ends=${[...after.endsReached].join(',')}`);
