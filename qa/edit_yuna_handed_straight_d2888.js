// W2 質的改善：優奈編 handed=0 回収（d1689 branch else、d1696-d1701）の
// 「あの真っ直ぐさが、栞へ渡せるの」への履行欠落解消。真っ直ぐさを
// 栞の答え方を決める型にすることにも、言えない日・迷う日をなくして
// 迷わない子にすることにもせず、迷う日も栞のまま渡す選び直し
// d2888-d2909 を handed=0 経路だけに挿入し、合流 d1739 へ接続。
// 診断（2026-12-22 20:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 handed=0 回収を照合した。回収直前の
// d2146-d2183 で悠太は「聞くなら、真っ直ぐさの証拠にせず聞きます」と
// 約束し、d2183 は「彼女が自分の言葉で『あの真っ直ぐさが、栞へ
// 渡せるの』と言えるよう、渡せることを最初の日の証明にしないための
// 手だった」と閉じる。だが handed=0 経路では優奈が「最初の日、理由を
// 聞いてくれた。真っ直ぐに。あの真っ直ぐさが、栞へ渡せるの」
// （d1696-d1701）と真っ直ぐさを栞へ渡せることを言い切ったまま
// d1739「あの日、明日渡そうと決めたの」へ直行していた。真っ直ぐさを
// 渡せることと、栞が真っ直ぐに答えることは同じではなく、言い切る
// ことが栞の答え方まで親の側で決めることになっていた。
// 既存の選び直しとの切り分け：d2146-d2183 が渡せる今を最初の日の
// 証明・証拠にしない軸、d2866-d2887（handed=1）が渡せることを栞が
// 受け取る義務にしない受け取る日の帰属の軸、d2804-d2824 が聞くことを
// 引くことにも消すことにもしない軸であるのに対し、ここでは回収台詞の
// 中身そのもの——真っ直ぐさを栞の答え方の型にして言えない日・迷う日を
// なくすことでも、迷わない子にして楽になることでもなく、答え方は
// 栞の言葉に委ね、迷う日も栞のまま渡すと選び直すこと——という
// 答え方の帰属の軸が別であることを現行テキストで確認して対象にした
// （「型に」「答え方」「迷う日」「言えない日」「栞の答え」は優奈編に
// 未使用。新規フレーズは優奈編に未使用、「栞へ渡せるの」は回収台詞への
// 意図的な回収として再使用する）。
// 対応：d1701 の jump を d1739 から新規場面へ付け替え、handed=0
// 経路だけに挿入した（d1689 の branch 自体は不変。handed=1 経路は
// d1695 から d2866-d2887 を経て従来どおり d1739 へ合流）。新規場面では
// 悠太が「答え方まで決めました」と受け取り直し、優奈が「真っ直ぐが
// 栞の型になるの？」と小さく衝突する。悠太は言えない日をなくしたくて
// 迷わない子にしたかったと認め、優奈の「栞が迷う日は、駄目な日なの？」
// へ「真っ直ぐさはここに置いて答え方は栞の言葉で決めます」と選び直す。
// 優奈は「じゃあ、迷う日も栞のまま渡すの」と受ける。地の文で真っ直ぐさを
// 答え方の型にしないための手として d1739 へ接続した。合流後の
// 「その明日が、今の春になったの」と ED の「娘の名前は栞」は、栞が
// 真っ直ぐに答える保証ではなく、迷う日も栞のまま渡し続ける家族の
// 言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1701 へ到達する
// 状態が handed=0 のみ・d1739 へ到達する状態が handed 0/1 であること、
// 変更後に新規場面へ到達する状態が handed=0 のみ・d1739 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2888', '', '「あの真っ直ぐさが、栞へ渡せるの」——優奈はそう言った。でも真っ直ぐさを渡せることと、栞が真っ直ぐに答えることは同じではない。真っ直ぐさを栞へ渡せると言い切ることが、栞の答え方まで決めたことになっていた。', 'd2889'],
  ['d2889', '悠太', '答え方まで', 'd2890'],
  ['d2890', '悠太', '決めました', 'd2891'],
  ['d2891', '優奈', '真っ直ぐが', 'd2892', { face: 'sad', char: true }],
  ['d2892', '優奈', '栞の型に', 'd2893', { face: 'sad', char: true }],
  ['d2893', '優奈', 'なるの？', 'd2894', { face: 'sad', char: true }],
  ['d2894', '悠太', '言えない日を', 'd2895'],
  ['d2895', '悠太', 'なくしたくて', 'd2896'],
  ['d2896', '悠太', '迷わない子に', 'd2897'],
  ['d2897', '悠太', 'したくて', 'd2898'],
  ['d2898', '優奈', '栞が迷う日は、', 'd2899', { face: 'serious', char: true }],
  ['d2899', '優奈', '駄目な日', 'd2900', { face: 'serious', char: true }],
  ['d2900', '優奈', 'なの？', 'd2901', { face: 'serious', char: true }],
  ['d2901', '悠太', 'd2902'],
  ['d2902', '悠太', 'ここに置いて', 'd2903'],
  ['d2903', '悠太', '答え方は', 'd2904'],
  ['d2904', '悠太', '栞の言葉で', 'd2905'],
  ['d2905', '悠太', '決めます', 'd2906'],
  ['d2906', '優奈', 'じゃあ、迷う日も', 'd2907', { face: 'smile', char: true }],
  ['d2907', '優奈', '栞のまま', 'd2908', { face: 'smile', char: true }],
  ['d2908', '優奈', '渡すの', 'd2909', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1689');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'handed', min: 1, then: 'd1690', else: 'd1696' })) {
  throw new Error(`d1689 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1701');
if (!tail || tail.name !== '優奈' || tail.text !== '栞へ渡せるの。' || tail.jump !== 'd1739') {
  throw new Error(`d1701 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1739').slice().sort().join(',') !== 'd1701,d2887') {
  throw new Error(`d1739 predecessors mismatch: ${JSON.stringify(predsOf('d1739'))}`);
}
if (predsOf('d1701').join(',') !== 'd1700') {
  throw new Error(`d1701 predecessors mismatch: ${JSON.stringify(predsOf('d1701'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2888) throw new Error(`unexpected id >= d2888: ${n.id}`);
}
const checks = [
  ['d1700', 'あの真っ直ぐさが、'],
  ['d2175', '真っ直ぐさの'],
  ['d2183', 'あの真っ直ぐさが、栞へ渡せるの'],
  ['d2823', '私が言います'],
  ['d2887', '栞の手に委ねるの'],
  ['d1743', '今の春に'],
  ['d270', '娘の名前は栞'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['答え方まで', '栞の型に', '言えない日を', '迷わない子に', '栞が迷う日は', '迷う日も', '栞のまま', '型に', '答え方']) {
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
  const hits = { d2888: new Set(), d1701: new Set(), d1739: new Set() };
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
if (before.hits.d1701.size === 0 || ![...before.hits.d1701].every(s => s === 'handed=0')) {
  throw new Error(`d1701 states before mismatch: ${[...before.hits.d1701]}`);
}
if (!before.hits.d1739.has('handed=0') || !before.hits.d1739.has('handed=1')) {
  throw new Error(`d1739 states before mismatch: ${[...before.hits.d1739]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1701').jump = 'd2888';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2909', name: '', text: '最初の日に理由を聞いた真っ直ぐさを、「栞へ渡せるの」で栞の答え方まで親の側で決めたことにも、言えない日をなくして迷わない子にすることにもせず、彼女が自分の言葉で「迷う日も栞のまま渡すの」と言える真っ直ぐさが栞の答え方の型にされず、「あの真っ直ぐさが、栞へ渡せるの」と後で読まれる手にもされず、答え方が栞の言葉に委ねられたままであるよう、真っ直ぐさを答え方の型にしないための手だった。優奈は栞を抱いたまま、絵本の頁をそっと押さえた。', jump: 'd1739' });

const after = explore();
if (![...after.hits.d2888].every(s => s === 'handed=0') || after.hits.d2888.size === 0) {
  throw new Error(`d2888 states mismatch: ${[...after.hits.d2888]}`);
}
if (!after.hits.d1739.has('handed=0') || !after.hits.d1739.has('handed=1')) {
  throw new Error(`d1739 merge mismatch: ${[...after.hits.d1739]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1739').slice().sort().join(',') !== 'd2887,d2909') {
  throw new Error(`d1739 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1739'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2888-d2909 (${SCENE.length + 1} nodes), d1701->d2888, merge d1739; ends=${[...after.endsReached].join(',')}`);
