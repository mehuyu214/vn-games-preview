// W2 質的改善：桜編 a942 doubt 回収 else 経路（doubt<1、a951-a958）の
// 「あの時、聞かずに待ってくれた。ずっと隣で、見守ってくれたのに、
// 私、言えなかった。……ごめんね、悠太」への履行欠落解消。
// 待ったことを謝る義務の証明にも、今謝れることを言えなかった日を
// 消した支払いの証明にもせず、謝る日も謝らない日も彼女のままである
// 選び直し a2417-a2435 を else 経路だけに挿入し、a1128 へ接続。
// 診断（2026-12-24 15:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（桜 a942／a959／a973、セレナ e966／e1006／e1074）を
// 再照合した。いずれも分岐直前に両経路共通の選び直し地の文があるが、
// a942 else 経路の「待ってくれたのに、言えなかった。ごめんね」自体への
// 受け取りは現在場面に無く、合流後 a1128 は時計台の場面へ直行していた。
// 待ったことが謝る義務になり、謝ることが言えなかった日の支払いになる
// 帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：a1698 が言えなかったことを誰のせいにも
// しない軸、a1658 以降が言えなかったを許しで消さない軸、a2329 以降が
// 影にいたことを見守りの証明にしない軸であるのに対し、ここでは
// 謝る日の所有——謝る日も謝らない日も彼女の言葉のままで言えること——
// という軸が別であることを現行テキストで確認して対象にした
// （「謝る義務」「謝る日も」「謝らない日も」「借りにしたい」
// 「待つことは」「謝らせるため」「報われると」は桜編に未使用）。
// 対応：a958 の jump を a1128 から新規場面へ付け替え、else 経路だけに
// 挿入した（a942 の branch 自体は不変。then 経路は従来どおり
// a950 から a1128 へ合流）。
// 新規場面では悠太が「待ったことを借りにしたいです」と受け取り直し、
// さくらが「待ってくれたのに謝らなくていいの？」と小さく衝突する。
// 悠太は謝れば待った日が報われると思っていた気持ちを認め、さくらの
// 「謝る日も謝らない日も私の言葉だよ」へ「待つことは謝らせるためじゃ
// ありません」と選び直す。さくらは「じゃあ謝る日も謝らない日も私で
// いいの」と受ける。地の文で待ったことを謝る義務の証明にも今謝れる
// ことを言えなかった日を消した支払いの証明にもせず謝ることが彼女の
// ままであるよう a1128「個展の帰り道」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a958 へ到達する
// 状態が doubt<1 のみ・a1128 へ到達する状態が doubt 両型であること、
// 変更後に新規場面へ到達する状態が doubt<1 のみ・a1128 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2417', '', '「聞かずに待ってくれた。ずっと隣で、見守ってくれたのに、私、言えなかった。……ごめんね、悠太」——さくらはそう言った。でも待ったことと、彼女が謝らなければならないことは、同じではなかった。', 'a2418'],
  ['a2418', '悠太', '待ったことを', 'a2419'],
  ['a2419', '悠太', '借りにしたいです', 'a2420'],
  ['a2420', 'さくら', '待ってくれたのに', 'a2421', { face: 'serious', char: true }],
  ['a2421', 'さくら', '謝らなくて', 'a2422', { face: 'serious', char: true }],
  ['a2422', 'さくら', 'いいの？', 'a2423', { face: 'serious', char: true }],
  ['a2423', '悠太', '謝れば待った', 'a2424'],
  ['a2424', '悠太', '日が報われると', 'a2425'],
  ['a2425', '悠太', '思ってました', 'a2426'],
  ['a2426', 'さくら', '謝る日も', 'a2427', { face: 'serious', char: true }],
  ['a2427', 'さくら', '謝らない日も', 'a2428', { face: 'serious', char: true }],
  ['a2428', 'さくら', '私の言葉だよ', 'a2429', { face: 'serious', char: true }],
  ['a2429', '悠太', '待つことは', 'a2430'],
  ['a2430', '悠太', '謝らせるため', 'a2431'],
  ['a2431', '悠太', 'じゃありません', 'a2432'],
  ['a2432', 'さくら', 'じゃあ謝る日も', 'a2433', { face: 'smile', char: true }],
  ['a2433', 'さくら', '謝らない日も', 'a2434', { face: 'smile', char: true }],
  ['a2434', 'さくら', '私でいいの', 'a2435', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a942');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a943', else: 'a951' })) {
  throw new Error(`a942 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a958');
if (!tail || tail.name !== 'さくら' || tail.text !== '悠太。' || tail.jump !== 'a1128') {
  throw new Error(`a958 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a1128').slice().sort().join(',') !== 'a950,a958') {
  throw new Error(`a1128 predecessors mismatch: ${JSON.stringify(predsOf('a1128'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2417) throw new Error(`unexpected id >= a2417: ${n.id}`);
}
const checks = [
  ['a950', 'ありがとう'],
  ['a952', '待ってくれた'],
  ['a957', 'ごめんね'],
  ['a1128', '個展の帰り道'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['謝る義務', '謝る日も', '謝らない日も', '借りにしたい', '待つことは', '謝らせるため', '報われると']) {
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
  const hits = { a2417: new Set(), a958: new Set(), a1128: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`doubt=${f.doubt || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a958.size === 0 || ![...before.hits.a958].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`a958 states before mismatch: ${[...before.hits.a958]}`);
}
if (![...before.hits.a1128].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a1128].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1128 states before mismatch: ${[...before.hits.a1128]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a958').jump = 'a2417';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2435', name: '', text: '聞かずに待ってくれたと言ったことを、「……ごめんね、悠太」で待ったことが謝る義務の証明にせず、待ったことを借りにしたい気持ちを彼女の言えなかった日で帳消しにもせず、彼女が自分の言葉で「謝る日も謝らない日も私でいいの」と言える謝ることが彼女のままであるよう、待ったことを謝る義務の証明にも、今謝れることを言えなかった日を消した支払いの証明にもしないための手だった。さくらはカメラを下げたまま、小さく息を吐いた。', jump: 'a1128' });
const after = explore();
if (![...after.hits.a2417].every(s => +s.split('=')[1] < 1) || after.hits.a2417.size === 0) {
  throw new Error(`a2417 states mismatch: ${[...after.hits.a2417]}`);
}
if (![...after.hits.a1128].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a1128].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1128 merge mismatch: ${[...after.hits.a1128]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a1128').slice().sort().join(',') !== 'a2435,a950') {
  throw new Error(`a1128 predecessors after edit mismatch: ${JSON.stringify(predsOf('a1128'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2417-a2435 (${SCENE.length + 1} nodes), a958->a2417, merge a1128; ends=${[...after.endsReached].join(',')}`);
