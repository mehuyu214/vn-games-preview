// W2 質的改善：桜編 a886 saw 回収 then 経路（saw=1、a887-a893）の
// 「あの雨の夜、声をかけてくれたよね。缶を持った私に逃げなかった。
// だから、話せる。聞いて、悠太」への履行欠落解消。雨の夜に声をかけ、
// 缶を持った彼女から逃げなかったことを、話を聞く権利にも缶の中身を
// 知る権利にもせず、話す日も話さない日も彼女の話のままである選び直し
// a2311-a2328 を then 経路だけに挿入し、a892 へ接続。
// 診断（2026-12-24 07:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 全作品の回収分岐を再照合し（分岐両経路の合流までの長さを全件列挙）、
// 合流 a188 まで受け取り場面が無い回収として a886 then 経路を確認した。
// then 経路ではさくらが回収台詞を言い切ったまま合流 a188「悠太。……」
// そろそろ話す場面へ直行し、「声をかけてくれた。缶を持った私に
// 逃げなかった。だから、話せる」への受け取りが現在場面に無かった。
// 声をかけ逃げなかったことが話を聞く権利や缶の中身を知る権利になり、
// 今話せることがその権利への支払いになる帰属が、その場で言い直されて
// いなかった。
// 既存の選び直しとの切り分け：doubt 回収 then 経路 a2235-a2253 が嘘を
// 聞いたことを話せる資格にしない軸、press 回収両経路が追った／提案した
// ことを見抜いた証明・居場所を渡した証明にしない軸であるのに対し、
// ここでは声をかけた側の権利——聞く権利・知る権利は生まれず、話は
// 彼女のもののままであること——という軸が別であることを現行テキストで
// 確認して対象にした（「声をかけたのは」「缶を見たから」「聞く権利」
// 「知る権利」「私の話だよ」「話さない日も」は桜編に未使用）。
// 対応：a891 の jump を a892 から新規場面へ付け替え、then 経路だけに挿入した
// （a886 の branch 自体は不変。else 経路は従来どおり a894-a900 から
// a188 へ合流）。
// 新規場面では悠太が「声をかけたのは俺ですけど」と受け取り直し、
// さくらが「缶を見たから？」と小さく衝突する。悠太は中身が知りたくて
// 声をかけた日もあったと認め、さくらの「話すのは私の話だよ」へ
// 「聞く権利にしません。知る権利にもしません」と選び直す。さくらは
// 「じゃあ、話す日も話さない日も私の話でいいの」と受ける。地の文で
// 声をかけたことを聞く権利にも知る権利にもせず今話せることをその
// 支払いの証明にもしないための手として a892「だから、話せる」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a891 へ到達する
// 状態が saw=1 のみ・a188 へ到達する状態が saw 0/1 であること、
// 変更後に新規場面へ到達する状態が saw=1 のみ・a188 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2311', '', '「缶を持った私に逃げなかった」——さくらはそう言った。でも雨の夜に声をかけたことと、今彼女が話せることは、聞く権利でつながるものではなかった。', 'a2312'],
  ['a2312', '悠太', '声をかけたのは', 'a2313'],
  ['a2313', '悠太', '俺ですけど', 'a2314'],
  ['a2314', 'さくら', '缶を見たから？', 'a2315', { face: 'sad', char: true }],
  ['a2315', '悠太', '中身が知りたくて', 'a2316'],
  ['a2316', '悠太', '声をかけた日も', 'a2317'],
  ['a2317', '悠太', 'あります', 'a2318'],
  ['a2318', 'さくら', '話すのは', 'a2319', { face: 'serious', char: true }],
  ['a2319', 'さくら', '私の話だよ', 'a2320', { face: 'serious', char: true }],
  ['a2320', '悠太', '聞く権利に', 'a2321'],
  ['a2321', '悠太', 'しません', 'a2322'],
  ['a2322', '悠太', '知る権利にも', 'a2323'],
  ['a2323', '悠太', 'しません', 'a2324'],
  ['a2324', 'さくら', 'じゃあ、話す日も', 'a2325', { face: 'smile', char: true }],
  ['a2325', 'さくら', '話さない日も', 'a2326', { face: 'smile', char: true }],
  ['a2326', 'さくら', '私の話で', 'a2327', { face: 'smile', char: true }],
  ['a2327', 'さくら', 'いいの', 'a2328', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a886');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'saw', min: 1, then: 'a887', else: 'a894' })) {
  throw new Error(`a886 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a891');
if (!tail || tail.name !== 'さくら' || tail.text !== '逃げなかった' || tail.jump !== 'a892') {
  throw new Error(`a891 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a892').join(',') !== 'a891') {
  throw new Error(`a892 predecessors mismatch: ${JSON.stringify(predsOf('a892'))}`);
}
if (predsOf('a188').slice().sort().join(',') !== 'a893,a900') {
  throw new Error(`a188 predecessors mismatch: ${JSON.stringify(predsOf('a188'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2311) throw new Error(`unexpected id >= a2311: ${n.id}`);
}
const checks = [
  ['a887', 'あの雨の夜、'],
  ['a888', '声をかけて'],
  ['a890', '缶を持った私に'],
  ['a892', 'だから、話せる'],
  ['a893', '聞いて、悠太'],
  ['a188', '悠太。……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['声をかけたのは', '缶を見たから', '聞く権利', '知る権利', '私の話だよ', '話さない日も']) {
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
  const hits = { a2311: new Set(), a891: new Set(), a188: new Set() };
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
if (before.hits.a891.size === 0 || ![...before.hits.a891].every(s => s === 'saw=1')) {
  throw new Error(`a891 states before mismatch: ${[...before.hits.a891]}`);
}
for (const s of ['saw=0', 'saw=1']) {
  if (!before.hits.a188.has(s)) throw new Error(`a188 states before mismatch: ${[...before.hits.a188]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a891').jump = 'a2311';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2328', name: '', text: '雨の夜に声をかけ、缶を持った彼女から逃げなかったことを、「だから、話せる」で話を聞く権利にも缶の中身を知る権利にもせず、中身が知りたくて声をかけた日もあったことを彼女の話の所有を移す理由にもせず、彼女が自分の言葉で「話す日も話さない日も私の話でいいの」と言える話が彼女のもののままであるよう、声をかけたことを聞く権利の証明にも、今話せることをその支払いの証明にもしないための手だった。さくらは缶に手を添えたまま、改めてこちらを見た。', jump: 'a892' });

const after = explore();
if (![...after.hits.a2311].every(s => s === 'saw=1') || after.hits.a2311.size === 0) {
  throw new Error(`a2311 states mismatch: ${[...after.hits.a2311]}`);
}
for (const s of ['saw=0', 'saw=1']) {
  if (!after.hits.a188.has(s)) throw new Error(`a188 merge mismatch: ${[...after.hits.a188]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a892').join(',') !== 'a2328') {
  throw new Error(`a892 predecessors after edit mismatch: ${JSON.stringify(predsOf('a892'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2311-a2328 (${SCENE.length + 1} nodes), a891->a2311, merge a892; ends=${[...after.endsReached].join(',')}`);
