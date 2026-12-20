// W2 質的改善：凛編 選択肢 c160「開示せず、発表の場で正面から
// 出す」（open=0）経路の専用場面の欠落解消。開示しないと決めた後、
// 真壁に聞かれて言わないことそのものの帰属を巡る小さな衝突と、
// 言わないことを彼女の代わりに答えることにも俺の隠し事にする
// ことにもしない選び直し c2472-c2504 を挿入し、真壁の声かけ c163
// へ接続する
// 診断（2026-12-20 10:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛編 c160 open=0 経路の照合）を
// 実施した。選択肢 c160 で「開示せず、発表の場で正面から出す」
// （open=0）を選ぶと、真壁「助手くん、ちょっといいかな。凛さんの
// 様子はどうだい、最近は」（c163-c737）、悠太「発表の仕上げです。
// いつも通り、完璧ですよ、真壁先生、ええ」（c164-c846）、悠太の
// 心の声「（今はまだ言えない。言うな、絶対に言うな、俺、ここは
// 黙れ）」（c166-c785）へ直行し、open=1 経路の開示場面
// （c161-c615）に対応する open=0 専用の場面が無かった。言わないと
// 決めた直後に実際に聞かれる場面で、言わないことが凛の選択の
// ままなのか、悠太の報告や隠し事にすり替わるのかを選び直す
// 場面を経ていないため、「発表の仕上げです」と答えてそのまま
// 送信場面 c167 へ進む接続が弱かった。既存の選び直しとの
// 切り分け：選択直前の c1658 が「真実を取引にも盾にもせず、凛が
// 自分の口で言えるよう隣に立つための手だった」という真実の
// 扱いの軸、送信後の c1936 が「行けることを先手の手柄にしない
// ための手だった」という行けるの手柄の軸であるのに対し、
// ここでは開示しないと決めた後に聞かれて答える場面そのもの
// ——言わないことを、彼女の様子を代わりに報告することにも、
// 言わないことを俺の隠し事にすることにもせず、言わないことが
// 彼女の選択のままであるようにすること——という言わないことの
// 帰属の軸が別であることを現行テキストで確認して対象にした
// （「私の様子を、」「あなたの報告に」「言わないことが」
// 「俺の隠し事に」「言わないのは、」「私の選択よ」
// 「あなたの隠し事に」「答えるのは、」「仕上げの話だけ」
// 「本番で凛さんが」「見せてください」「代わりに答えるか、」
// 「隠し事にするか。」「私の選択ね」「答えてあげて」
// 「印刷を取りに」「廊下へ出た」「彼女の選択のまま」
// 「俺の報告にせず」「俺の保身にもせず」「真壁先生の声がした」
// 「足が止まった」「答えるのは俺だった」
// 「言わないことを彼女の代わりに答えることにも俺の隠し事に
// することにもしないための手だった」は凛編に未使用）。
// 対応：c160 の open=0 選択肢の jump を c163 から新規場面へ
// 付け替え、open=0 経路だけに挿入した（open=1 経路 c161-c615 は
// 無変更で従来どおり c163 へ合流）。新規場面では開示しないと
// 決めた研究室で、悠太が「聞かれたら、凛さんは大丈夫ですって
// 言えば、先生は安心します」と代わりに答える気持ちを口にするが、
// 凛は「私の様子を、あなたの報告にしないで」と小さく衝突する。
// 悠太は「言わないことが俺の隠し事になるのが、怖くて」と逃げの
// 正体を認め、凛は「言わないのは、私の選択よ。あなたの隠し事に
// しないで」と本音を口にする。悠太は「答えるのは、仕上げの話
// だけにします。様子は、本番で凛さんが見せてください」と
// 向き合い方を選び直し、凛は「代わりに答えるか、隠し事にするか。
// どちらも、私の選択ね。仕上げの話だけ、答えてあげて」と受ける。
// 地の文「聞かれて『凛さんは大丈夫です』と答えることも、
// 言わないことを俺の隠し事にすることも、彼女が自分の言葉で
// 『言わないのは、私の選択よ』と言える選択を俺の報告にせず、
// 『言わないことが俺の隠し事になるのが怖い』と俺の保身にもせず、
// 言わないことが彼女の選択のままであるよう、言わないことを
// 彼女の代わりに答えることにも俺の隠し事にすることにもしない
// ための手だった。廊下の向こうから、真壁先生の声がした」で
// c163 へ接続した。c164「発表の仕上げです」も c166 の心の声も、
// 言わないことを代わりに答えることにも隠し事にすることにも
// しない者同士の続きとして地続きになった。選択肢・フラグ・
// 既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c163 へ到達
// する状態が open 0/1 の32状態であること、変更後に新規場面へ
// 到達する状態が open=0 の16状態のみ・c163 へ両経路が到達
// すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2472', '', '開示しないと決めた研究室で、凛は訂正版の表の最後の行を見つめていた。俺は印刷を取りに廊下へ出ようとして、足が止まった。真壁先生に聞かれたら、どう答えるか。言わないと決めたのは彼女だった。だが、答えるのは俺だった。', 'c2473'],
  ['c2473', '悠太', '聞かれたら、', 'c2474'],
  ['c2474', '悠太', '凛さんは', 'c2475'],
  ['c2475', '悠太', '大丈夫ですって', 'c2476'],
  ['c2476', '悠太', '言えば、', 'c2477'],
  ['c2477', '悠太', '先生は安心', 'c2478'],
  ['c2478', '悠太', 'します', 'c2479'],
  ['c2479', '凛', '私の様子を、', 'c2480', { face: 'serious', char: true }],
  ['c2480', '凛', 'あなたの報告に', 'c2481', { face: 'serious', char: true }],
  ['c2481', '凛', 'しないで', 'c2482', { face: 'serious', char: true }],
  ['c2482', '悠太', '言わないことが', 'c2483'],
  ['c2483', '悠太', '俺の隠し事に', 'c2484'],
  ['c2484', '悠太', 'なるのが、', 'c2485'],
  ['c2485', '悠太', '怖くて', 'c2486'],
  ['c2486', '凛', '言わないのは、', 'c2487', { face: 'serious', char: true }],
  ['c2487', '凛', '私の選択よ。', 'c2488', { face: 'serious', char: true }],
  ['c2488', '凛', 'あなたの', 'c2489', { face: 'serious', char: true }],
  ['c2489', '凛', '隠し事に', 'c2490', { face: 'serious', char: true }],
  ['c2490', '凛', 'しないで', 'c2491', { face: 'serious', char: true }],
  ['c2491', '悠太', '答えるのは、', 'c2492'],
  ['c2492', '悠太', '仕上げの', 'c2493'],
  ['c2493', '悠太', '話だけに', 'c2494'],
  ['c2494', '悠太', 'します。', 'c2495'],
  ['c2495', '悠太', '様子は、', 'c2496'],
  ['c2496', '悠太', '本番で凛さんが', 'c2497'],
  ['c2497', '悠太', '見せてください', 'c2498'],
  ['c2498', '凛', '代わりに答えるか、', 'c2499', { face: 'smile', char: true }],
  ['c2499', '凛', '隠し事にするか。', 'c2500', { face: 'smile', char: true }],
  ['c2500', '凛', 'どちらも、', 'c2501', { face: 'smile', char: true }],
  ['c2501', '凛', '私の選択ね。', 'c2502', { face: 'smile', char: true }],
  ['c2502', '凛', '仕上げの話だけ、', 'c2503', { face: 'smile', char: true }],
  ['c2503', '凛', '答えてあげて', 'c2504', { face: 'smile', char: true }],
];

// 前提：選択肢 c160 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'c160');
const expectedChoice = [
  { text: '真壁に、こちらから先に開示する', jump: 'c161', set: { open: 1 } },
  { text: '開示せず、発表の場で正面から出す', jump: 'c163', set: { open: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c160 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const makabe = g.scenes.find(x => x.id === 'c163');
if (!makabe || makabe.name !== '真壁' || makabe.text !== '助手くん、' || makabe.jump !== 'c808') {
  throw new Error(`c163 mismatch: ${JSON.stringify(makabe)}`);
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
if (predsOf('c163').join(',') !== 'c160,c615') {
  throw new Error(`c163 predecessors mismatch: ${JSON.stringify(predsOf('c163'))}`);
}
// 新規ID帯：c2471 が凛編末尾、c2472 以降は未使用
if (!g.scenes.find(x => x.id === 'c2471')) throw new Error('c2471 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2472) throw new Error(`unexpected id >= c2472: ${n.id}`);
}
// 前提：真壁の問い、悠太の答えと心の声、既存の選び直し軸、
// open=0 回収台詞
const checks = [
  ['c458', '凛さんの様子'],
  ['c164', '発表の仕上げです。'],
  ['c166', '（今はまだ'],
  ['c785', 'ここは黙れ）'],
  ['c1658', '凛が自分の口で言えるよう隣に立つための手だった'],
  ['c1936', '行けることを先手の手柄にしないための手だった'],
  ['c1303', 'それが私の'],
  ['c1304', '決めた戦い方よ'],
  ['c615', '嫌いじゃないよ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の様子を、', 'あなたの報告に', '言わないことが', '俺の隠し事に', '言わないのは、', '私の選択よ', 'あなたの隠し事に', '答えるのは、', '仕上げの話だけ', '本番で凛さんが', '見せてください', '代わりに答えるか、', '隠し事にするか。', '私の選択ね', '答えてあげて', '印刷を取りに', '廊下へ出た', '彼女の選択のまま', '俺の報告にせず', '俺の保身にもせず', '真壁先生の声がした', '足が止まった', '答えるのは俺だった', '開示しないと決めた研究室', '最後の行を見つめていた', '言わないことを彼女の代わりに答えることにも俺の隠し事にすることにもしないための手だった']) {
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
  const hits = { c2472: new Set(), c163: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0},join=${f.join || 0},guard=${f.guard || 0},close=${f.close || 0},open=${f.open || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c163.size !== 32) throw new Error(`c163 states before mismatch: ${before.hits.c163.size}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c160').choice[1].jump = 'c2472';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2504', name: '', text: '俺は印刷を取りに廊下へ出た。聞かれて「凛さんは大丈夫です」と答えることも、言わないことを俺の隠し事にすることも、彼女が自分の言葉で「言わないのは、私の選択よ」と言える選択を俺の報告にせず、「言わないことが俺の隠し事になるのが怖い」と俺の保身にもせず、言わないことが彼女の選択のままであるよう、言わないことを彼女の代わりに答えることにも俺の隠し事にすることにもしないための手だった。廊下の向こうから、真壁先生の声がした。', jump: 'c163' });

// 変更後の検証：新規場面は open=0 のみ、c163 は両経路、両ED到達
const after = explore();
if (after.hits.c2472.size !== 16) throw new Error(`c2472 states mismatch: ${after.hits.c2472.size}`);
for (const c of after.hits.c2472) {
  if (!c.endsWith('open=0')) throw new Error(`non-open0 combo reached new scene: ${c}`);
}
if (after.hits.c163.size !== 32) throw new Error(`c163 states after mismatch: ${after.hits.c163.size}`);
const c163opens = new Set([...after.hits.c163].map(c => c.split(',')[4]));
if (!c163opens.has('open=0') || !c163opens.has('open=1')) {
  throw new Error(`c163 merge mismatch: ${[...after.hits.c163]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c163').join(',') !== 'c615,c2504') {
  throw new Error(`c163 predecessors after edit mismatch: ${JSON.stringify(predsOf('c163'))}`);
}
if (predsOf('c2472').join(',') !== 'c160') {
  throw new Error(`c2472 predecessors mismatch: ${JSON.stringify(predsOf('c2472'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted c2472-c2504 (${SCENE.length + 1} nodes), c2472 states=${after.hits.c2472.size}, c163 states=${after.hits.c163.size}`);
