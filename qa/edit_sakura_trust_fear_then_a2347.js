// W2 質的改善：桜編 a931 trust 回収 then 経路（trust>=2、a932-a936）の
// 「一緒に開けようって言ってくれた。怖くないよ、悠太となら。
// じゃあ、開けよう」への履行欠落解消。怖くないことを俺の隣の証明にも
// 怖さが消えた証明にもせず、怖い日も彼女の怖さのままである選び直し
// a2347-a2363 を then 経路だけに挿入し、a936 へ接続。
// 診断（2026-12-24 09:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の a931 trust 回収を確認した。直前 a1306-a1336 が
// 決断を俺の言葉で決めず重さを一人に預けない軸、合流後 a1814-a1844 が
// 開ける／渡すを信頼・約束の証拠にしない軸を担うが、then 経路の
// 「怖くないよ、悠太となら」自体への受け取りは現在場面に無かった。
// 怖くないことが俺の隣の証明になり、彼女の勇気が俺の存在を条件にし、
// 今開けることが怖さが消えた支払いになる帰属が、その場で言い直されて
// いなかった。
// 既存の選び直しとの切り分け：直前 a1306-a1336 が決断の帰属、合流後
// a1814-a1844 が証拠化の拒否、a2071 が守り番を破る／済ませる拒否で
// あるのに対し、ここでは怖さそのものの所有——怖さは消えなくてよく、
// 怖い日も彼女の怖さのままで開けられること——という軸が別であることを
// 現行テキストで確認して対象にした（「怖くないと」「言われたい」
// 「怖いままでも」「怖さを消す」「私の怖さ」「怖い日も」は桜編に未使用）。
// 対応：a935 の jump を a936 から新規場面へ付け替え、then 経路だけに
// 挿入した（a931 の branch 自体は不変。else 経路は従来どおり
// a937-a941 から a1814 へ合流）。
// 新規場面では悠太が「怖くないと言われたいです」と受け取り直し、
// さくらが「悠太となら、怖くないの」と小さく衝突する。悠太は
// 怖くない俺になりたい気持ちを認め、さくらの「怖いままでも
// 開けていいの」へ「怖さを消す隣ではありません」と選び直す。
// さくらは「じゃあ、怖い日も私の怖さでいいの」と受ける。
// 地の文で怖くないことを俺の隣の証明にも怖さが消えた証明にもせず
// 今開けることをその支払いの証明にもしないための手として
// a936「じゃあ、開けよう」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a935 へ到達する
// 状態が trust>=2 のみ・a1814 へ到達する状態が trust 両型であること、
// 変更後に新規場面へ到達する状態が trust>=2 のみ・a1814 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2347', '', '「一緒に開けようって言ってくれた。怖くないよ、悠太となら」——さくらはそう言った。でも怖さが消えたことと、俺の隣でなら開けられることは、同じではなかった。', 'a2348'],
  ['a2348', '悠太', '怖くないと', 'a2349'],
  ['a2349', '悠太', '言われたいです', 'a2350'],
  ['a2350', 'さくら', '悠太となら、', 'a2351', { face: 'sad', char: true }],
  ['a2351', 'さくら', '怖くないの', 'a2352', { face: 'sad', char: true }],
  ['a2352', '悠太', '怖くない俺に', 'a2353'],
  ['a2353', '悠太', 'なりたいです', 'a2354'],
  ['a2354', 'さくら', '怖いままでも', 'a2355', { face: 'serious', char: true }],
  ['a2355', 'さくら', '開けていいの', 'a2356', { face: 'serious', char: true }],
  ['a2356', '悠太', '怖さを消す', 'a2357'],
  ['a2357', '悠太', '隣では', 'a2358'],
  ['a2358', '悠太', 'ありません', 'a2359'],
  ['a2359', 'さくら', 'じゃあ、', 'a2360', { face: 'smile', char: true }],
  ['a2360', 'さくら', '怖い日も', 'a2361', { face: 'smile', char: true }],
  ['a2361', 'さくら', '私の怖さで', 'a2362', { face: 'smile', char: true }],
  ['a2362', 'さくら', 'いいの', 'a2363', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a931');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'trust', min: 2, then: 'a932', else: 'a937' })) {
  throw new Error(`a931 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a935');
if (!tail || tail.name !== 'さくら' || tail.text !== '悠太となら。' || tail.jump !== 'a936') {
  throw new Error(`a935 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a936').join(',') !== 'a935') {
  throw new Error(`a936 predecessors mismatch: ${JSON.stringify(predsOf('a936'))}`);
}
if (predsOf('a1814').slice().sort().join(',') !== 'a936,a941') {
  throw new Error(`a1814 predecessors mismatch: ${JSON.stringify(predsOf('a1814'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2347) throw new Error(`unexpected id >= a2347: ${n.id}`);
}
const checks = [
  ['a932', '一緒に開けようって'],
  ['a934', '怖くないよ、'],
  ['a936', 'じゃあ、開けよう'],
  ['a937', '約束は約束だって'],
  ['a941', 'じゃあ、渡そう'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['怖くないと', '言われたい', '怖いままでも', '怖さを消す', '私の怖さ', '怖い日も']) {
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
  const hits = { a2347: new Set(), a935: new Set(), a1814: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`trust=${f.trust || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a935.size === 0 || ![...before.hits.a935].every(s => +s.split('=')[1] >= 2)) {
  throw new Error(`a935 states before mismatch: ${[...before.hits.a935]}`);
}
if (![...before.hits.a1814].some(s => +s.split('=')[1] >= 2) ||
    ![...before.hits.a1814].some(s => +s.split('=')[1] < 2)) {
  throw new Error(`a1814 states before mismatch: ${[...before.hits.a1814]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a935').jump = 'a2347';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2363', name: '', text: '一緒に開けようと言ったことを、「じゃあ、開けよう」で怖さが消えた証明にせず、怖くない俺になりたい気持ちを彼女の怖さで帳消しにもせず、彼女が自分の言葉で「怖い日も私の怖さでいいの」と言える怖さが彼女のままであるよう、怖くないことを俺の隣の証明にも、今開けることを怖さが消えた支払いの証明にもしないための手だった。さくらは缶の蓋に指を添え直した。', jump: 'a936' });
const after = explore();
if (![...after.hits.a2347].every(s => +s.split('=')[1] >= 2) || after.hits.a2347.size === 0) {
  throw new Error(`a2347 states mismatch: ${[...after.hits.a2347]}`);
}
if (![...after.hits.a1814].some(s => +s.split('=')[1] >= 2) ||
    ![...after.hits.a1814].some(s => +s.split('=')[1] < 2)) {
  throw new Error(`a1814 merge mismatch: ${[...after.hits.a1814]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a936').join(',') !== 'a2363') {
  throw new Error(`a936 predecessors after edit mismatch: ${JSON.stringify(predsOf('a936'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2347-a2363 (${SCENE.length + 1} nodes), a935->a2347, merge a936; ends=${[...after.endsReached].join(',')}`);
