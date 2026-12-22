// W2 質的改善：優奈編 handed=1 回収（d1689 branch then、d1690-d1695）の
// 「あの信頼が、栞へ渡せるの」への履行欠落解消。渡せることを栞が
// 受け取ることまで親の側で決めることにも、物語を閉じて楽になる
// ことにもせず、渡せるまま栞の手に委ねる選び直し d2866-d2887 を
// handed=1 経路だけに挿入し、合流 d1739 へ接続。
// 診断（2026-12-22 19:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1689 handed 回収を照合した。回収直前の
// d2146-d2183 で悠太は「渡すなら、信頼の証拠にせず渡します」「聞くなら、
// 真っ直ぐさの証拠にせず聞きます」と約束し、d2183 は「彼女が自分の
// 言葉で『あの信頼が、栞へ渡せるの』『あの真っ直ぐさが、栞へ渡せるの』と
// 言えるよう、渡せることを最初の日の証明にしないための手だった」と
// 閉じる。だが handed=1 経路では優奈が「最初の日、本を渡してくれた。
// 理由も聞かずに。あの信頼が、栞へ渡せるの」（d1690-d1695）と、信頼を
// 栞へ渡せることを言い切ったまま d1739「あの日、明日渡そうと決めたの」
// へ直行していた。渡せることと栞が受け取ることは同じではなく、
// 言い切ることが栞の受け取る日まで親の側で決めることになっていた。
// 既存の選び直しとの切り分け：d2146-d2183 が渡せる今を最初の日の
// 証明・証拠にしない軸、d2760-d2781 が本を渡すことを疑わない証明にも
// 見張ることにもしない軸、d2326-d2368 が栞の言葉を先回りしない軸で
// あるのに対し、ここでは回収台詞の中身そのもの——渡せることを栞が
// 受け取る義務にして栞に背負わせることでも、物語を閉じて楽になる
// ことでもなく、渡せるまま栞の手に委ね、受け取るかどうかは栞の
// 言葉に委ねると選び直すこと——という受け取る日の帰属の軸が別で
// あることを現行テキストで確認して対象にした（「背負」「栞が受け」
// 「栞が決め」は優奈編に未使用。新規フレーズは優奈編に未使用、
// 「栞へ渡せるの」は回収台詞への意図的な回収として再使用する）。
// 対応：d1695 の jump を d1739 から新規場面へ付け替え、handed=1
// 経路だけに挿入した（d1689 の branch 自体は不変。handed=0 経路は
// d1701 から従来どおり d1739 へ合流）。新規場面では悠太が「渡せると
// 言い切りました」と受け取り直し、優奈が「渡したいの、それだけじゃ
// 駄目なの？」と小さく衝突する。悠太は受け取る日を決めたくて物語を
// 閉じれば楽になると認め、優奈の「栞が受け取るか、私たちが決めるの？」
// へ「信頼はここに置いたまま渡せると決めず栞の言葉で開きます」と
// 選び直す。優奈は「じゃあ、渡せるまま栞の手に委ねるの」と受ける。
// 地の文で渡せることを受け取る義務にしないための手として d1739 へ
// 接続した。合流後の「その明日が、今の春になったの」と ED の
// 「娘の名前は栞」は、信頼を受け取る保証ではなく、渡せるまま栞の手に
// 委ね続ける家族の言葉として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1695 へ到達する
// 状態が handed=1 のみ・d1739 へ到達する状態が handed 0/1 であること、
// 変更後に新規場面へ到達する状態が handed=1 のみ・d1739 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2866', '', '「あの信頼が、栞へ渡せるの」——優奈はそう言った。でも渡せることと、栞が受け取ることは同じではない。信頼を栞へ渡せると言い切ることが、栞の受け取る日まで決めたことになっていた。', 'd2867'],
  ['d2867', '悠太', '渡せると', 'd2868'],
  ['d2868', '悠太', '言い切りました', 'd2869'],
  ['d2869', '優奈', '渡したいの、', 'd2870', { face: 'sad', char: true }],
  ['d2870', '優奈', 'それだけじゃ', 'd2871', { face: 'sad', char: true }],
  ['d2871', '優奈', '駄目なの？', 'd2872', { face: 'sad', char: true }],
  ['d2872', '悠太', '受け取る日を', 'd2873'],
  ['d2873', '悠太', '決めたくて', 'd2874'],
  ['d2874', '悠太', '物語を閉じれば', 'd2875'],
  ['d2875', '悠太', '楽だから', 'd2876'],
  ['d2876', '優奈', '栞が受け取るか、', 'd2877', { face: 'serious', char: true }],
  ['d2877', '優奈', '私たちが', 'd2878', { face: 'serious', char: true }],
  ['d2878', '優奈', '決めるの？', 'd2879', { face: 'serious', char: true }],
  ['d2879', '悠太', '信頼はここに', 'd2880'],
  ['d2880', '悠太', '置いたまま', 'd2881'],
  ['d2881', '悠太', '渡せると決めず', 'd2882'],
  ['d2882', '悠太', '栞の言葉で', 'd2883'],
  ['d2883', '悠太', '開きます', 'd2884'],
  ['d2884', '優奈', 'じゃあ、渡せるまま', 'd2885', { face: 'smile', char: true }],
  ['d2885', '優奈', '栞の手に', 'd2886', { face: 'smile', char: true }],
  ['d2886', '優奈', '委ねるの', 'd2887', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1689');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'handed', min: 1, then: 'd1690', else: 'd1696' })) {
  throw new Error(`d1689 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1695');
if (!tail || tail.name !== '優奈' || tail.text !== '栞へ渡せるの。' || tail.jump !== 'd1739') {
  throw new Error(`d1695 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d1739').slice().sort().join(',') !== 'd1695,d1701') {
  throw new Error(`d1739 predecessors mismatch: ${JSON.stringify(predsOf('d1739'))}`);
}
if (predsOf('d1695').join(',') !== 'd1694') {
  throw new Error(`d1695 predecessors mismatch: ${JSON.stringify(predsOf('d1695'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2866) throw new Error(`unexpected id >= d2866: ${n.id}`);
}
const checks = [
  ['d1694', 'あの信頼が、'],
  ['d2172', '信頼の証拠に'],
  ['d2183', 'あの信頼が、栞へ渡せるの'],
  ['d2781', '信じるのは私の言葉で'],
  ['d1743', '今の春に'],
  ['d270', '娘の名前は栞'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言い切りました', '渡したいの', '受け取る日を', '物語を閉じれば', '栞が受け取るか', '渡せると決めず', '栞の手に', '委ねるの', '押さえ直した', '背負']) {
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
  const hits = { d2866: new Set(), d1695: new Set(), d1739: new Set() };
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
if (before.hits.d1695.size === 0 || ![...before.hits.d1695].every(s => s === 'handed=1')) {
  throw new Error(`d1695 states before mismatch: ${[...before.hits.d1695]}`);
}
if (!before.hits.d1739.has('handed=0') || !before.hits.d1739.has('handed=1')) {
  throw new Error(`d1739 states before mismatch: ${[...before.hits.d1739]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1695').jump = 'd2866';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2887', name: '', text: '最初の日に理由も聞かず本を渡した信頼を、「栞へ渡せるの」で栞が受け取ることまで親の側で決めたことにも、物語を閉じて俺の「決めたくて」で楽になることにもせず、彼女が自分の言葉で「栞の手に委ねるの」と言える信頼が栞の背負うものにされず、「あの信頼が、栞へ渡せるの」と後で読まれる手にもされず、受け取るかどうかが栞の言葉に委ねられたままであるよう、渡せることを受け取る義務にしないための手だった。優奈は絵本の頁を、そっと押さえ直した。', jump: 'd1739' });

const after = explore();
if (![...after.hits.d2866].every(s => s === 'handed=1') || after.hits.d2866.size === 0) {
  throw new Error(`d2866 states mismatch: ${[...after.hits.d2866]}`);
}
if (!after.hits.d1739.has('handed=0') || !after.hits.d1739.has('handed=1')) {
  throw new Error(`d1739 merge mismatch: ${[...after.hits.d1739]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d1739').slice().sort().join(',') !== 'd1701,d2887') {
  throw new Error(`d1739 predecessors after edit mismatch: ${JSON.stringify(predsOf('d1739'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2866-d2887 (${SCENE.length + 1} nodes), d1695->d2866, merge d1739; ends=${[...after.endsReached].join(',')}`);
