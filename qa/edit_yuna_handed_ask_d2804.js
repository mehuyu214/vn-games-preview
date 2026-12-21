// W2 質的改善：優奈編 選択肢 d29「理由だけ教えてと食い下がる」
// （handed=0）経路の、聞くなら中に入れてください・真っ直ぐに受け
// 止めますという約束への履行欠落解消。聞くことを引くことにも消す
// ことにもしない選び直し d2804-d2824 を handed=0 経路だけに挿入し、
// 合流 d36 へ接続。
// 診断（2026-12-22 08:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（優奈 d29 handed=0 経路の照合）を実施
// した。選択直前の d1834 で地の文は理由のない信頼は突き放される
// ことと紙一重、渡せば壁の向こうに置いていかれ、聞けば疑っている
// ようで怖いと警告し、悠太は「渡すなら、黙って渡します 聞くなら、
// 中に入れてください」（d1850-d1855）と言い、優奈は「渡してくれる
// なら、信頼として受け取ります 聞いてくれるなら、真っ直ぐに受け
// 止めます」（d1856-d1861）と答え、悠太は「どっちでも、壁の向こう
// にはいきません」（d1862-d1865）と約束して d1868「渡すことも、
// 聞くことも、優奈さんのそばにいるための手だった」で d29 へ進む。
// ところが handed=0 経路では優奈の「理由は……今は、言えません。
// ごめんなさい。言える日が来たら、必ず話します」（d33-d969）と
// 悠太の「言えない理由がある、ってことですね。それは分かりました。
// 無理に聞きはしません」（d34-d1433）、優奈の「……はい。どうか、
// 忘れてください。お願いします。悠太さんにだけは、迷惑をかけ
// たくないんです」（d35-d1222）の後、そのまま d36 の閉館後へ直行
// していた。「聞くなら、中に入れてください」「真っ直ぐに受け止め
// ます」の履行——聞くことが彼女の言葉で受け取られ、真っ直ぐで
// あったかどうかが彼女の言葉のままであること——も、優奈の「忘れて
// ください」への答え——聞いたことが忘れることで消されていない
// こと——も描かれていなかった。聞くことは言えないと聞いた途端に
// 「無理に聞きはしません」で引かれ、彼女は謝って忘れてほしいと
// 言うだけで、この経路で優奈は聞かれたことについて自分の言葉で
// 何も言っていなかった。handed=1 経路には渡すことを疑わない証明
// にも見張ることにもしない履行（d2760-d2781）があるのに対し、
// handed=0 経路は聞いて引くことと忘れてほしいという願いのみで、
// 聞くことが何をすることなのかも示されないままだった。下流の
// handed=0 回顧（d1534-d1541「最初の日、理由だけ教えてと食い下がって
// くれた。あの真っ直ぐさが、わたしをここまで連れてきたの」、
// d1635-d1640「理由を聞いてくれたのに。あの真っ直ぐさに、私の
// 言葉は、まだ渡せないの」、d1696-d1701「理由を聞いてくれた。
// 真っ直ぐに。あの真っ直ぐさが、栞へ渡せるの」）はあの日が
// 真っ直ぐだったことを言える根拠にするが、経路上の根拠は食い下がって
// すぐ引いたことのみで、真っ直ぐが彼女の言葉で受け取られた根拠も
// 示されないままだった。既存の選び直しとの切り分け：選択直前の
// d1868 が渡すことも聞くこともそばにいるための手という判断の軸、
// handed=1 経路の d2781 が渡すことを疑わない証明にも見張ることに
// もしない軸、下流の d2407 がここまでを彼女が歩いた道のままにする
// 軸であるのに対し、ここでは「理由だけ教えてと食い下がること」の
// 中身そのもの——聞くことを、俺の「無理に聞きはしません」で聞いた
// ことをなかったことにして引くことでも、彼女の「忘れてください」
// で聞いたことを消すことでもなく、真っ直ぐであったかどうかが彼女の
// 言葉のままであるよう言い直すこと——という聞くことの帰属の軸が
// 別であることを現行テキストで確認して対象にした（新規フレーズは
// 優奈編に未使用、「中に入れてください」「真っ直ぐに受け止めます」
// 「無理に聞きはしません」「忘れてください」「迷惑をかけたくないん
// です」「言える日が来たら、必ず話します」「理由だけ教えてと
// 食い下がってくれた。あの真っ直ぐさが」は選択直前の約束と下流
// 回顧への意図的な回収として再使用する）。対応：d1222 の jump を
// d36 から新規場面へ付け替え、handed=0 経路だけに挿入した（d29 の
// 選択肢自体は不変。handed=1 経路は d2781 から従来どおり d36 へ
// 合流）。新規場面では忘れてくださいと言われた悠太が言い直しに
// かかるが、優奈は「聞いたのに、引くんですか」と小さく衝突する。
// 悠太は「言えないと聞いて、怖くなって」と引いた正体を認め、優奈は
// 「まだ理由は言えないけど、聞いてほしかった」と本音を口にする。
// 悠太は「聞くのは、暴くためじゃありません 中に、います」と向き
// 合い方を選び直し、優奈は「なら、忘れずいてください 真っ直ぐは
// 私が言います」と受ける。地の文「『理由だけ教えて』と食い下がる
// ことを、俺の『無理に聞きはしません』で聞いたことをなかったことに
// して引くことにも、優奈さんの『忘れてください』で聞いたことを消す
// ことにもせず、彼女が自分の言葉で『真っ直ぐは私が言います』と
// 言える真っ直ぐさが俺の食い下がりの手柄にされず、『理由だけ教えて
// と食い下がってくれた。あの真っ直ぐさが』と後で読まれる手にも
// されず、聞くことが彼女の言葉で受け取られるよう、聞くことを引く
// ことにも消すことにもしないための手だった。優奈さんは本を抱えた
// まま、こちらを見た」で d36 へ接続した。d36 の閉館後は聞くことを
// 彼女の言葉で受け直した日の続きとして、下流回顧の「あの真っ直ぐ
// さが」は食い下がって引いた手柄ではなく彼女の言葉で受け取られた
// 真っ直ぐとして地続きになった。選択肢・フラグ・既存セーブ互換は
// 不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1222 へ到達する
// 状態が handed=0 のみ・d36 へ到達する状態が handed 0/1 であること、
// 変更後に新規場面へ到達する状態が handed=0 のみ・d36 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2804', '', '「迷惑をかけたくないんです」——優奈さんはそう言った。聞くなら、中に入れてくださいと言ったのに、俺は無理に聞きはしませんで引いていた。真っ直ぐに受け止めますと言った彼女の、本を抱えた手は震えていた。', 'd2805'],
  ['d2805', '悠太', '忘れるのは、', 'd2806'],
  ['d2806', '悠太', '無理です', 'd2807'],
  ['d2807', '優奈', '聞いたのに、', 'd2808', { face: 'sad', char: true }],
  ['d2808', '優奈', '引くんですか', 'd2809', { face: 'sad', char: true }],
  ['d2809', '悠太', '言えないと', 'd2810'],
  ['d2810', '悠太', '聞いて、', 'd2811'],
  ['d2811', '悠太', '怖くなって', 'd2812'],
  ['d2812', '優奈', 'まだ理由は', 'd2813', { face: 'serious', char: true }],
  ['d2813', '優奈', '言えないけど', 'd2814', { face: 'serious', char: true }],
  ['d2814', '優奈', '聞いて', 'd2815', { face: 'serious', char: true }],
  ['d2815', '優奈', 'ほしかった', 'd2816', { face: 'serious', char: true }],
  ['d2816', '悠太', '聞くのは、', 'd2817'],
  ['d2817', '悠太', '暴くためじゃ', 'd2818'],
  ['d2818', '悠太', 'ありません', 'd2819'],
  ['d2819', '悠太', '中に、います', 'd2820'],
  ['d2820', '優奈', 'なら、忘れず', 'd2821', { face: 'smile', char: true }],
  ['d2821', '優奈', 'いてください', 'd2822', { face: 'smile', char: true }],
  ['d2822', '優奈', '真っ直ぐは', 'd2823', { face: 'smile', char: true }],
  ['d2823', '優奈', '私が言います', 'd2824', { face: 'smile', char: true }],
];

// 前提：選択肢 d29 の分岐と set、handed=0 経路の末尾 d1222
const choiceNode = g.scenes.find(x => x.id === 'd29');
const expectedChoice = [
  { text: '「分かりました」と本を渡す', jump: 'd30', set: { courage: 1, handed: 1 } },
  { text: '「理由だけ教えて」と食い下がる', jump: 'd33', set: { handed: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d29 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd1222');
if (!tail || tail.name !== '優奈' || tail.text !== 'たくないんです' || tail.jump !== 'd36') {
  throw new Error(`d1222 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d36').slice().sort().join(',') !== 'd1222,d2781') {
  throw new Error(`d36 predecessors mismatch: ${JSON.stringify(predsOf('d36'))}`);
}
if (predsOf('d1222').join(',') !== 'd722') {
  throw new Error(`d1222 predecessors mismatch: ${JSON.stringify(predsOf('d1222'))}`);
}
// 新規ID帯：d2803 が優奈編末尾、d2804 以降は未使用
if (!g.scenes.find(x => x.id === 'd2803')) throw new Error('d2803 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2804) throw new Error(`unexpected id >= d2804: ${n.id}`);
}
// 前提：選択直前の警告と聞く約束、handed=0 経路の言えないと引くこと、
// handed=1 経路の履行、下流 handed=0 回顧、既存の軸
const checks = [
  ['d1834', '理由のない信頼'],
  ['d1854', '中に入れて'],
  ['d1855', 'ください'],
  ['d1859', '聞いてくれるなら、'],
  ['d1860', '真っ直ぐに'],
  ['d1861', '受け止めます'],
  ['d1864', '壁の向こうには'],
  ['d1868', '優奈さんのそばにいるための手だった'],
  ['d33', '理由は……今は、'],
  ['d463', '言える日が来たら、'],
  ['d969', '必ず話します'],
  ['d748', '無理に聞き'],
  ['d1433', 'はしません'],
  ['d1246', '忘れてください。'],
  ['d722', '迷惑をかけ'],
  ['d1222', 'たくないんです'],
  ['d2781', '疑わない証明にも見張ることにもしない'],
  ['d1535', '理由だけ教えてと'],
  ['d1538', 'あの真っ直ぐさが、'],
  ['d1636', '理由を聞いて'],
  ['d1638', 'あの真っ直ぐさに、'],
  ['d1697', '理由を聞いて'],
  ['d1700', 'あの真っ直ぐさが、'],
  ['d2407', 'ここまでを彼女が歩いた道のままにしておく'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件（意図的な回収は除く）
for (const ph of ['本を抱えた手は', '忘れるのは、', '無理です', '聞いたのに、', '引くんですか', '言えないと', '怖くなって', 'まだ理由は', 'ほしかった', '暴くためじゃ', '中に、います', 'なら、忘れず', '忘れずいてください', '真っ直ぐは', '私が言います', 'なかったことにして引く', '聞いたことを消す', '食い下がりの手柄', '聞くことが彼女の言葉で受け取られる', '引くことにも消すことにもしない', '本を抱えたまま']) {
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
  const hits = { d2804: new Set(), d1222: new Set(), d36: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`handed=${f.handed || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1222.size === 0 || ![...before.hits.d1222].every(s => s === 'handed=0')) {
  throw new Error(`d1222 states before mismatch: ${[...before.hits.d1222]}`);
}
if (!before.hits.d36.has('handed=0') || !before.hits.d36.has('handed=1')) {
  throw new Error(`d36 states before mismatch: ${[...before.hits.d36]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1222').jump = 'd2804';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2824', name: '', text: '「理由だけ教えて」と食い下がることを、俺の「無理に聞きはしません」で聞いたことをなかったことにして引くことにも、優奈さんの「忘れてください」で聞いたことを消すことにもせず、彼女が自分の言葉で「真っ直ぐは私が言います」と言える真っ直ぐさが俺の食い下がりの手柄にされず、「理由だけ教えてと食い下がってくれた。あの真っ直ぐさが」と後で読まれる手にもされず、聞くことが彼女の言葉で受け取られるよう、聞くことを引くことにも消すことにもしないための手だった。優奈さんは本を抱えたまま、こちらを見た。', jump: 'd36' });

// 変更後の検証：新規場面は handed=0 のみ、d36 は両経路、両ED到達
const after = explore();
if (![...after.hits.d2804].every(s => s === 'handed=0') || after.hits.d2804.size === 0) {
  throw new Error(`d2804 states mismatch: ${[...after.hits.d2804]}`);
}
if (!after.hits.d36.has('handed=0') || !after.hits.d36.has('handed=1')) {
  throw new Error(`d36 merge mismatch: ${[...after.hits.d36]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d36').slice().sort().join(',') !== 'd2781,d2824') {
  throw new Error(`d36 predecessors after edit mismatch: ${JSON.stringify(predsOf('d36'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2804-d2824 (${SCENE.length + 1} nodes), d1222->d2804, merge d36; ends=${[...after.endsReached].join(',')}`);
