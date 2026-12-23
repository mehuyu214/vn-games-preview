// W2 質的改善：桜編 a886 saw 回収 else 経路（saw=0、a894-a900）の
// 「あの雨の夜、気づいてたよ。裏口の影、悠太だって。待ってくれた。
// だから、話せる。聞いて、悠太」への履行欠落解消。裏口の影にいて
// 声をかけられなかったことを見守っていたことに美化せず、彼女が
// 気づいていたことを出てくる義務にもせず、出てくる日も出てこない日も
// 彼女が決める選び直し a2329-a2346 を else 経路だけに挿入し、a899 へ接続。
// 診断（2026-12-24 08:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の a886 else 経路を確認した。else 経路ではさくらが
// 回収台詞を言い切ったまま合流 a188「悠太。……」そろそろ話す場面へ
// 直行し、「気づいてたよ。裏口の影、悠太だって。待ってくれた。
// だから、話せる」への受け取りが現在場面に無かった。影で待っていた
// ことが見守っていた証明に美化され、彼女が気づいていたことが
// 出てきて話す義務になり、今話せることがその義務への支払いになる
// 帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：saw 回収 then 経路 a2311-a2328 が
// 声をかけたことを聞く権利・知る権利にしない軸、doubt 回収 else 経路
// a2254-a2272 が聞かずに待ったことを分かっていた証明にしない軸であるの
// に対し、ここでは影にいた側の美化と気づいていた側の義務——影は
// 見守りではなく、気づいたことは出てくる義務を生まないこと——という
// 軸が別であることを現行テキストで確認して対象にした（「影にいたのは」
// 「見守ってたの」「声をかけられず」「気づいたのは」「見守ってたことに」
// 「出てくる日も」「出てこない日も」「私が決めて」は桜編に未使用）。
// 対応：a898 の jump を a899 から新規場面へ付け替え、else 経路だけに
// 挿入した（a886 の branch 自体は不変。then 経路は従来どおり
// a887-a891、a2311-a2328、a892-a893 から a188 へ合流）。
// 新規場面では悠太が「影にいたのは俺ですけど」と受け取り直し、
// さくらが「見守ってたの？」と小さく衝突する。悠太は声をかけられず
// 影にいた日もあったと認め、さくらの「気づいたのは私だよ」へ
// 「影にいたことを見守ってたことにしません」と選び直す。さくらは
// 「じゃあ、出てくる日も出てこない日も私が決めていいの」と受ける。
// 地の文で影にいたことを見守っていた証明にも気づいていたことを
// 出てくる義務にもせず今話せることをその支払いの証明にもしないための
// 手として a899「だから、話せる」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a898 へ到達する
// 状態が saw=0 のみ・a188 へ到達する状態が saw 0/1 であること、
// 変更後に新規場面へ到達する状態が saw=0 のみ・a188 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2329', '', '「裏口の影、悠太だって。待ってくれた」——さくらはそう言った。でも影にいたことと、彼女が気づいていたことは、見守っていた証明ではなかった。', 'a2330'],
  ['a2330', '悠太', '影にいたのは', 'a2331'],
  ['a2331', '悠太', '俺ですけど', 'a2332'],
  ['a2332', 'さくら', '見守ってたの？', 'a2333', { face: 'sad', char: true }],
  ['a2333', '悠太', '声をかけられず', 'a2334'],
  ['a2334', '悠太', '影にいた日も', 'a2335'],
  ['a2335', '悠太', 'あります', 'a2336'],
  ['a2336', 'さくら', '気づいたのは', 'a2337', { face: 'serious', char: true }],
  ['a2337', 'さくら', '私だよ', 'a2338', { face: 'serious', char: true }],
  ['a2338', '悠太', '影にいたことを', 'a2339'],
  ['a2339', '悠太', '見守ってたことに', 'a2340'],
  ['a2340', '悠太', 'しません', 'a2341'],
  ['a2341', 'さくら', 'じゃあ、', 'a2342', { face: 'smile', char: true }],
  ['a2342', 'さくら', '出てくる日も', 'a2343', { face: 'smile', char: true }],
  ['a2343', 'さくら', '出てこない日も', 'a2344', { face: 'smile', char: true }],
  ['a2344', 'さくら', '私が決めて', 'a2345', { face: 'smile', char: true }],
  ['a2345', 'さくら', 'いいの', 'a2346', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a886');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'saw', min: 1, then: 'a887', else: 'a894' })) {
  throw new Error(`a886 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a898');
if (!tail || tail.name !== 'さくら' || tail.text !== '待ってくれた' || tail.jump !== 'a899') {
  throw new Error(`a898 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a899').join(',') !== 'a898') {
  throw new Error(`a899 predecessors mismatch: ${JSON.stringify(predsOf('a899'))}`);
}
if (predsOf('a188').slice().sort().join(',') !== 'a893,a900') {
  throw new Error(`a188 predecessors mismatch: ${JSON.stringify(predsOf('a188'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2329) throw new Error(`unexpected id >= a2329: ${n.id}`);
}
const checks = [
  ['a894', 'あの雨の夜、'],
  ['a895', '気づいてたよ'],
  ['a896', '裏口の影、'],
  ['a897', '悠太だって'],
  ['a899', 'だから、話せる'],
  ['a900', '聞いて、悠太'],
  ['a188', '悠太。……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['影にいたのは', '見守ってたの', '声をかけられず', '気づいたのは', '見守ってたことに', '出てくる日も', '出てこない日も', '私が決めて']) {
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
  const hits = { a2329: new Set(), a898: new Set(), a188: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`saw=${f.saw || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a898.size === 0 || ![...before.hits.a898].every(s => s === 'saw=0')) {
  throw new Error(`a898 states before mismatch: ${[...before.hits.a898]}`);
}
for (const s of ['saw=0', 'saw=1']) {
  if (!before.hits.a188.has(s)) throw new Error(`a188 states before mismatch: ${[...before.hits.a188]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a898').jump = 'a2329';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2346', name: '', text: '雨の夜、裏口の影で待っていたことを、「だから、話せる」で見守っていた証明に美化せず、声をかけられず影にいた日もあったことを彼女が気づいていた事実で帳消しにもせず、彼女が自分の言葉で「出てくる日も出てこない日も私が決めていいの」と言える出てくるかどうかが彼女の決めることのままであるよう、影にいたことを見守りの証明にも、今話せることを気づいていた義務への支払いの証明にもしないための手だった。さくらは裏口の方を一度見て、改めてこちらを見た。', jump: 'a899' });

const after = explore();
if (![...after.hits.a2329].every(s => s === 'saw=0') || after.hits.a2329.size === 0) {
  throw new Error(`a2329 states mismatch: ${[...after.hits.a2329]}`);
}
for (const s of ['saw=0', 'saw=1']) {
  if (!after.hits.a188.has(s)) throw new Error(`a188 merge mismatch: ${[...after.hits.a188]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a899').join(',') !== 'a2346') {
  throw new Error(`a899 predecessors after edit mismatch: ${JSON.stringify(predsOf('a899'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2329-a2346 (${SCENE.length + 1} nodes), a898->a2329, merge a899; ends=${[...after.endsReached].join(',')}`);
