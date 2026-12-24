// W2 質的改善：桜編 a942 doubt 回収 then 経路（doubt>=1、a943-a950）の
// 「あの時、嘘を聞いてくれた。向き合ってくれたのに、最後は、
// 渡しちゃったね。それでも、ありがとう。」への履行欠落解消。
// 渡したことを正しかった証明にも、ありがとうを向き合ったことが
// 無駄でなかった証明にもせず、渡した日も私のありがとうである
// 選び直し a2436-a2454 を then 経路だけに挿入し、a1128 へ接続。
// 診断（2026-12-24 16:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（桜 a942 doubt 回収 then／a959 doubt／a973 todo、
// セレナ e966 confess／e1006 love／e1074 serious）を再照合した。
// a942 then 経路の「最後は、渡しちゃったね。それでも、ありがとう」
// 自体への受け取りは現在場面に無く、合流後 a1128 は時計台の場面へ
// 直行していた。渡したことが正しさの判定対象になり、ありがとうが
// その判定の結果になる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：a1698 が言えなかったことを誰のせいにも
// しない軸、a2235 以降が嘘を聞いて向き合ったことを今話せてることの
// 証明にしない軸、a2417 以降（else 経路）が謝る日の所有の軸であるの
// に対し、ここではありがとうの所有——渡した日も渡さない日も彼女の
// ありがとうのままで言えること——という軸が別であることを現行
// テキストで確認して対象にした（「渡した日」「渡さない日」
// 「正しさにしたい」「間違ってないと」「私のありがとう」
// 「渡さないため」は桜編に未使用）。
// 対応：a950 の jump を a1128 から新規場面へ付け替え、then 経路だけに
// 挿入した（a942 の branch 自体は不変。else 経路は従来どおり
// a958 から a2417 を経て a1128 へ合流）。
// 新規場面では悠太が「渡したことを正しさにしたいです」と受け取り直し、
// さくらが「渡しちゃったのにありがとうでいいの？」と小さく衝突する。
// 悠太はありがとうなら間違ってないと思っていた気持ちを認め、さくらの
// 「渡した日も渡さない日も私のありがとう」へ「向き合うことは渡さない
// ためじゃありません」と選び直す。さくらは「じゃあ渡した日も私の
// ありがとうでいいの」と受ける。地の文で渡したことを正しかった証明
// にも今ありがとうと言えることを向き合ったことが無駄でなかった証明
// にもせずありがとうが彼女のままであるよう a1128「個展の帰り道」へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a950 へ到達する
// 状態が doubt>=1 のみ・a1128 へ到達する状態が doubt 両型であること、
// 変更後に新規場面へ到達する状態が doubt>=1 のみ・a1128 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2436', '', '「あの時、嘘を聞いてくれた。向き合ってくれたのに、最後は、渡しちゃったね。それでも、ありがとう」——さくらはそう言った。でも渡したことと、彼女のありがとうが正しさの判定になることは、同じではなかった。', 'a2437'],
  ['a2437', '悠太', '渡したことを', 'a2438'],
  ['a2438', '悠太', '正しさにしたいです', 'a2439'],
  ['a2439', 'さくら', '渡しちゃったのに', 'a2440', { face: 'serious', char: true }],
  ['a2440', 'さくら', 'ありがとうで', 'a2441', { face: 'serious', char: true }],
  ['a2441', 'さくら', 'いいの？', 'a2442', { face: 'serious', char: true }],
  ['a2442', '悠太', 'ありがとうなら', 'a2443'],
  ['a2443', '悠太', '間違ってないと', 'a2444'],
  ['a2444', '悠太', '思ってました', 'a2445'],
  ['a2445', 'さくら', '渡した日も', 'a2446', { face: 'serious', char: true }],
  ['a2446', 'さくら', '渡さない日も', 'a2447', { face: 'serious', char: true }],
  ['a2447', 'さくら', '私のありがとう', 'a2448', { face: 'serious', char: true }],
  ['a2448', '悠太', '向き合うことは', 'a2449'],
  ['a2449', '悠太', '渡さないため', 'a2450'],
  ['a2450', '悠太', 'じゃありません', 'a2451'],
  ['a2451', 'さくら', 'じゃあ渡した日も', 'a2452', { face: 'smile', char: true }],
  ['a2452', 'さくら', '私のありがとうで', 'a2453', { face: 'smile', char: true }],
  ['a2453', 'さくら', 'いいの', 'a2454', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a942');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a943', else: 'a951' })) {
  throw new Error(`a942 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a950');
if (!tail || tail.name !== 'さくら' || tail.text !== 'ありがとう。' || tail.jump !== 'a1128') {
  throw new Error(`a950 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a1128').slice().sort().join(',') !== 'a2435,a950') {
  throw new Error(`a1128 predecessors mismatch: ${JSON.stringify(predsOf('a1128'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2436) throw new Error(`unexpected id >= a2436: ${n.id}`);
}
const checks = [
  ['a948', '渡しちゃった'],
  ['a950', 'ありがとう'],
  ['a958', '悠太'],
  ['a1128', '個展の帰り道'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['渡した日', '渡さない日', '正しさにしたい', '間違ってないと', '私のありがとう', '渡さないため']) {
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
  const hits = { a2436: new Set(), a950: new Set(), a1128: new Set() };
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
if (before.hits.a950.size === 0 || ![...before.hits.a950].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`a950 states before mismatch: ${[...before.hits.a950]}`);
}
if (![...before.hits.a1128].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a1128].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1128 states before mismatch: ${[...before.hits.a1128]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a950').jump = 'a2436';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2454', name: '', text: '嘘を聞いて向き合ってくれたと言ったことを、「最後は、渡しちゃったね。それでも、ありがとう」で渡したことが正しかった証明にせず、渡したことを正しさにしたい気持ちを彼女のありがとうで帳消しにもせず、彼女が自分の言葉で「じゃあ渡した日も私のありがとうでいいの」と言えるありがとうが彼女のままであるよう、渡したことを正しかった証明にも、今ありがとうと言えることを向き合ったことが無駄でなかった証明にもしないための手だった。さくらはカメラを下げたまま、小さく息を吐いた。', jump: 'a1128' });
const after = explore();
if (![...after.hits.a2436].every(s => +s.split('=')[1] >= 1) || after.hits.a2436.size === 0) {
  throw new Error(`a2436 states mismatch: ${[...after.hits.a2436]}`);
}
if (![...after.hits.a1128].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a1128].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1128 merge mismatch: ${[...after.hits.a1128]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a1128').slice().sort().join(',') !== 'a2435,a2454') {
  throw new Error(`a1128 predecessors after edit mismatch: ${JSON.stringify(predsOf('a1128'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2436-a2454 (${SCENE.length + 1} nodes), a950->a2436, merge a1128; ends=${[...after.endsReached].join(',')}`);
