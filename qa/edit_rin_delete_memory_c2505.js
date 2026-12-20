// W2 質的改善：凛編 選択肢 c18「言われた通り、フォルダを消す」
// （record=0）経路の、消した後の扱いの選び直しの欠落解消。
// 消すことを消えた事にも貸しにもしない選び直し c2505-c2536 を
// 挿入し、凛が全部を話し始める c32 へ接続する
// 診断（2026-12-20 11:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛 c18 の消す側 record=0 経路の照合）
// を実施した。選択肢 c18 で「言われた通り、フォルダを消す」
// （record=0）を選ぶと、削除の地の文 c19、悠太「……消しました。
// 本当に、いいんですかこれで、凛さん、後悔しませんか。」
// （c20-c973）、凛「いいの。……ありがとう、悠太。本当に助かった
// わ、心から感謝する。」（c21-c700）、凛「今夜のことは誤差範囲
// よ。忘れてちょうだい、いいわね、約束よ。」（c22-c671）、悠太
// 「数値じゃないですよ、それは。さすがに無理があると思います。」
// （c23-c783）を経て、凛が全部を話し始める c32 へ直行していた。
// 消した直後に「忘れて」と言われた場面で、消えたフォルダを
// 消えた事（頼んだこと自体がなかったこと）にするのか、覚えて
// おくことを貸しにするのかを選び直す場面を経ていないため、
// 「忘れてちょうだい」と言った凛が直後に全部を話す c32 への
// 接続が弱かった。既存の選び直しとの切り分け：選択直前の
// c1556-c1580 が「聞くことも、消すことも、凛さんを一人にしない
// ための手だった」という消す前の判断の軸、後の c1773 が記録を
// 正しさの証明にしない軸、c2235 が責任を彼女の名前のままにする
// 軸であるのに対し、ここでは消した後の扱いそのもの——消えた
// フォルダを、頼んだこと自体が消えた事にも、覚えておくことを
// 貸しにもせず、頼んだのが彼女で押したのが俺である夜がそのまま
// 残るようにすること——という消した後の帰属の軸が別であることを
// 現行テキストで確認して対象にした（「忘れたことに」「楽ですか」
// 「私の頼みを、」「消えた事に」「忘れたふりを」「感謝して」
// 「頼んだのは、」「押したのは、」「消えました。」「この夜を、」
// 「貸しにも」「なかったことか、」「貸しか。」「私の頼みね。」
// 「覚えておいて、」「貸しなしで」「画面には、もう何もなかった」
// 「椅子に手をかけた」「消えたフォルダと残った夜」
// 「消すことを消えた事にも貸しにもしないための手だった」は
// 凛編に未使用）。
// 対応：c783 の jump を c32 から新規場面へ付け替え、record=0 経路
// だけに挿入した（record=1 経路は c983 から従来どおり c32 へ合流）。
// 新規場面では消えた画面を前に、悠太が「忘れたことにすれば、
// 凛さんは楽ですか」と消えた事にする気持ちを口にするが、凛は
// 「私の頼みを、消えた事にしないで」と小さく衝突する。悠太は
// 「忘れたふりをすれば、感謝してもらえる気がして」と逃げの正体
// を認め、凛は「頼んだのは、私よ。押したのは、あなたよ」と本音
// を口にする。悠太は「フォルダは消えました。今夜を、消えた事に
// はしません。覚えて、貸しにもしません」と向き合い方を選び直し、
// 凛は「なかったことか、貸しか。どちらも、私の頼みね。
// 覚えておいて、貸しなしで」と受ける。地の文「フォルダは消えた。
// だが今夜は消えなかった。『忘れたことにすれば楽ですか』と
// 消えた事にするのも、『覚えておきます』と貸しにするのも、彼女
// が自分の言葉で『頼んだのは、私よ』と言える頼みを消えた事に
// せず、『忘れたふりをすれば感謝してもらえる』と俺の貸しにも
// せず、消えたフォルダと残った夜の両方が彼女の頼みのままである
// よう、消すことを消えた事にも貸しにもしないための手だった。
// 凛さんは、椅子に手をかけた」で c32 へ接続した。c32「凛は深く
// 息を吐き、椅子を引いた」も、消すことを消えた事にも貸しにも
// しない者同士の続きとして地続きになった。選択肢・フラグ・
// 既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c783 へ到達
// する状態が record=0 の1状態のみ・c32 へ到達する状態が
// record 0/1 の2状態であること、変更後に新規場面へ到達する状態
// が record=0 の1状態のみ・c32 へ両経路が到達すること・両ED到達
// を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2505', '', 'フォルダは消えた。画面には、もう何もなかった。「誤差範囲よ。忘れてちょうだい」と凛さんは言った。消えたものは、消えた事になるのか。頼んだのは彼女で、押したのは俺だった。忘れたことにすれば、彼女は楽になる。そう思った。', 'c2506'],
  ['c2506', '悠太', '忘れたことに', 'c2507'],
  ['c2507', '悠太', 'すれば、', 'c2508'],
  ['c2508', '悠太', '凛さんは', 'c2509'],
  ['c2509', '悠太', '楽ですか', 'c2510'],
  ['c2510', '凛', '私の頼みを、', 'c2511', { face: 'serious', char: true }],
  ['c2511', '凛', '消えた事に', 'c2512', { face: 'serious', char: true }],
  ['c2512', '凛', 'しないで', 'c2513', { face: 'serious', char: true }],
  ['c2513', '悠太', '忘れたふりを', 'c2514'],
  ['c2514', '悠太', 'すれば、', 'c2515'],
  ['c2515', '悠太', '感謝して', 'c2516'],
  ['c2516', '悠太', 'もらえる', 'c2517'],
  ['c2517', '悠太', '気がして', 'c2518'],
  ['c2518', '凛', '頼んだのは、', 'c2519', { face: 'serious', char: true }],
  ['c2519', '凛', '私よ。', 'c2520', { face: 'serious', char: true }],
  ['c2520', '凛', '押したのは、', 'c2521', { face: 'serious', char: true }],
  ['c2521', '凛', 'あなたよ', 'c2522', { face: 'serious', char: true }],
  ['c2522', '悠太', 'フォルダは', 'c2523'],
  ['c2523', '悠太', '消えました。', 'c2524'],
  ['c2524', '悠太', 'この夜を、', 'c2525'],
  ['c2525', '悠太', '消えた事には', 'c2526'],
  ['c2526', '悠太', 'しません。', 'c2527'],
  ['c2527', '悠太', '覚えて、', 'c2528'],
  ['c2528', '悠太', '貸しにも', 'c2529'],
  ['c2529', '悠太', 'しません', 'c2530'],
  ['c2530', '凛', 'なかったことか、', 'c2531', { face: 'smile', char: true }],
  ['c2531', '凛', '貸しか。', 'c2532', { face: 'smile', char: true }],
  ['c2532', '凛', 'どちらも、', 'c2533', { face: 'smile', char: true }],
  ['c2533', '凛', '私の頼みね。', 'c2534', { face: 'smile', char: true }],
  ['c2534', '凛', '覚えておいて、', 'c2535', { face: 'smile', char: true }],
  ['c2535', '凛', '貸しなしで', 'c2536', { face: 'smile', char: true }],
];

// 前提：選択肢 c18 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'c18');
const expectedChoice = [
  { text: '「待ってください。消す理由を聞かせて」', jump: 'c24', set: { record: 1 } },
  { text: '言われた通り、フォルダを消す', jump: 'c19', set: { record: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c18 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'c783');
if (!tail || tail.name !== '悠太' || tail.text !== 'があると思います。' || tail.jump !== 'c32') {
  throw new Error(`c783 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c32').join(',') !== 'c783,c983') {
  throw new Error(`c32 predecessors mismatch: ${JSON.stringify(predsOf('c32'))}`);
}
// 新規ID帯：c2504 が凛編末尾、c2505 以降は未使用
if (!g.scenes.find(x => x.id === 'c2504')) throw new Error('c2504 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2505) throw new Error(`unexpected id >= c2505: ${n.id}`);
}
// 前提：削除の地の文、感謝と「忘れて」、既存の選び直し軸、接続先
const checks = [
  ['c19', 'フォルダは音もなく消えた'],
  ['c20', '……消しました。'],
  ['c746', 'ありがとう、悠太。'],
  ['c671', 'いいわね、約束よ。'],
  ['c1580', '凛さんを一人にしないための手だった'],
  ['c1773', 'あの夜を二人で受け取るための手だった'],
  ['c2235', '責任を彼女の名前のままにしておくための手だった'],
  ['c32', '凛は深く息を吐き、椅子を引いた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['忘れたことに', '楽ですか', '私の頼みを、', '消えた事に', '忘れたふりを', '感謝して', '頼んだのは、', '押したのは、', '消えました。', 'この夜を、', '貸しにも', 'なかったことか、', '貸しか。', '私の頼みね。', '覚えておいて、', '貸しなしで', '画面には、もう何もなかった', '椅子に手をかけた', '消えたフォルダと残った夜', '消すことを消えた事にも貸しにもしないための手だった']) {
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
  const hits = { c2505: new Set(), c783: new Set(), c32: new Set() };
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
if (before.hits.c783.size !== 1 || ![...before.hits.c783][0].startsWith('record=0')) {
  throw new Error(`c783 states before mismatch: ${[...before.hits.c783]}`);
}
if (before.hits.c32.size !== 2) throw new Error(`c32 states before mismatch: ${before.hits.c32.size}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c783').jump = 'c2505';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2536', name: '', text: 'フォルダは消えた。だが今夜は消えなかった。「忘れたことにすれば楽ですか」と消えた事にするのも、「覚えておきます」と貸しにするのも、彼女が自分の言葉で「頼んだのは、私よ」と言える頼みを消えた事にせず、「忘れたふりをすれば感謝してもらえる」と俺の貸しにもせず、消えたフォルダと残った夜の両方が彼女の頼みのままであるよう、消すことを消えた事にも貸しにもしないための手だった。凛さんは、椅子に手をかけた。', jump: 'c32' });

// 変更後の検証：新規場面は record=0 のみ、c32 は両経路、両ED到達
const after = explore();
if (after.hits.c2505.size !== 1 || ![...after.hits.c2505][0].startsWith('record=0')) {
  throw new Error(`c2505 states mismatch: ${[...after.hits.c2505]}`);
}
if (after.hits.c32.size !== 2) throw new Error(`c32 states after mismatch: ${after.hits.c32.size}`);
const c32records = new Set([...after.hits.c32].map(c => c.split(',')[0]));
if (!c32records.has('record=0') || !c32records.has('record=1')) {
  throw new Error(`c32 merge mismatch: ${[...after.hits.c32]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c32').join(',') !== 'c983,c2536') {
  throw new Error(`c32 predecessors after edit mismatch: ${JSON.stringify(predsOf('c32'))}`);
}
if (predsOf('c2505').join(',') !== 'c783') {
  throw new Error(`c2505 predecessors mismatch: ${JSON.stringify(predsOf('c2505'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted c2505-c2536 (${SCENE.length + 1} nodes), c2505 states=${after.hits.c2505.size}, c32 states=${after.hits.c32.size}`);
