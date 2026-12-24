// W2 質的改善：セレナ編 e966 confess 回収 else 経路（confess<1、
// e974-e981）の「あの時、寒くなってきたと言われましたわ。でも、
// その目が、本当のことを言っていました。だから今夜、ここへ
// 来ましたわ」への履行欠落解消。目が本当のことを言っていたと
// 読んでもらえたことを、目に言わせたことの証明にも、言えなかった
// ことの言い訳にも、今夜来たことの成果の証明にもせず、読んだのは
// わたくしの目である選び直し e2414-e2435 を else 経路だけに挿入し、
// e219 へ接続。
// 診断（2026-12-24 20:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみで、U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補セレナ e966 confess 回収 else 経路を
// 対象にした（then 経路は前ランで e2393-e2413 対応済み）。else 経路の
// 「その目が、本当のことを言っていました」自体への受け取りは
// 現在場面に無く、合流後 e219 の夜の訪問場面へ直行していた。
// 直前の e1831 の地の文は今夜を明日の答え・判定の前借りにしない
// 枠組みを示すが、目で伝わったと読んでもらえたことが言えなかった
// ことの言い訳になる帰属は会話の中で言い直されていなかった。
// 既存の選び直しとの切り分け：e1817-e1831 が今夜を明日の前借りに
// しない軸、e2165 以降が寒さの言葉で夜を終えない軸、then 経路
// e2393 以降が来たことの所有（わたくしの足）の軸であるのに対し、
// ここでは読むことの所有——目が言っていたと読んだのは彼女の目で
// あり、目に言わせたことにしない——という軸が別であることを
// 現行テキストで確認して対象にした（「目に言わせ」「読んだのは」
// 「目で伝わ」「言わなくても」「わたくしの目」「口で聞きたい」は
// セレナ編に未使用）。
// 対応：e981 の jump を e219 から新規場面へ付け替え、else 経路だけに
// 挿入した（e966 の branch 自体は不変。then 経路は e2413 から
// 従来どおり e219 へ合流）。
// 新規場面では悠太が「その目で伝わったと思いたいです」と受け取り
// 直し、セレナが「読んだのはわたくしですわ」と小さく衝突する。
// 悠太は言わなくても伝わると思っていた気持ちを認め、セレナの
// 「目に言わせないで」「本当のことは口で聞きたいですわ」へ
// 「目に言わせません。言えなかったこと言い訳にしません。今夜、口で
// 向き合います」と選び直す。セレナは「では今夜はわたくしの目で
// いいのですわね」と受ける。地の文で目が言っていたことを
// 言えなかった言い訳にも今夜来たことを目で伝わったことの成果の
// 証明にもせず目が彼女のままであるよう e219「先生、起きて」へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に e981 へ到達する
// 状態が confess<1 のみ・e219 へ到達する状態が confess 両型で
// あること、変更後に新規場面へ到達する状態が confess<1 のみ・
// e219 へ両経路が到達すること・両ED（e455／e560）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2414', '', '「あの時、寒くなってきたと言われましたわ。でも、その目が、本当のことを言っていました。だから今夜、ここへ来ましたわ」——セレナはそう言った。でも目が言っていたと読んでもらえたことと、目に言わせたことにすることは、同じではなかった。', 'e2415'],
  ['e2415', '悠太', 'その目で', 'e2416'],
  ['e2416', '悠太', '伝わったと', 'e2417'],
  ['e2417', '悠太', '思いたいです', 'e2418'],
  ['e2418', 'セレナ', '読んだのは', 'e2419', { face: 'serious', char: true }],
  ['e2419', 'セレナ', 'わたくしですわ', 'e2420', { face: 'serious', char: true }],
  ['e2420', '悠太', '言わなくても', 'e2421'],
  ['e2421', '悠太', '伝わると', 'e2422'],
  ['e2422', '悠太', '思ってました', 'e2423'],
  ['e2423', 'セレナ', '目に言わせ', 'e2424', { face: 'serious', char: true }],
  ['e2424', 'セレナ', 'ないで', 'e2425', { face: 'serious', char: true }],
  ['e2425', 'セレナ', '本当のことは', 'e2426', { face: 'serious', char: true }],
  ['e2426', 'セレナ', '口で聞きたいですわ', 'e2427', { face: 'serious', char: true }],
  ['e2427', '悠太', '目に言わせません', 'e2428'],
  ['e2428', '悠太', '言えなかったこと', 'e2429'],
  ['e2429', '悠太', '言い訳にしません', 'e2430'],
  ['e2430', '悠太', '今夜、口で', 'e2431'],
  ['e2431', '悠太', '向き合います', 'e2432'],
  ['e2432', 'セレナ', 'では今夜は', 'e2433', { face: 'smile', char: true }],
  ['e2433', 'セレナ', 'わたくしの目で', 'e2434', { face: 'smile', char: true }],
];
const CLOSING = ['e2434', 'セレナ', 'いいのですわね', 'e2435', { face: 'smile', char: true }];

const branchNode = g.scenes.find(x => x.id === 'e966');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'confess', min: 1, then: 'e967', else: 'e974' })) {
  throw new Error(`e966 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e981');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'ここへ来ましたわ。' || tail.jump !== 'e219') {
  throw new Error(`e981 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e219').slice().sort().join(',') !== 'e2413,e981') {
  throw new Error(`e219 predecessors mismatch: ${JSON.stringify(predsOf('e219'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2414) throw new Error(`unexpected id >= e2414: ${n.id}`);
}
const checks = [
  ['e975', '寒くなってきたと'],
  ['e978', '本当のことを'],
  ['e981', 'ここへ来ましたわ'],
  ['e219', '先生、起きて'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['目に言わせ', '読んだのは', '目で伝わ', '言わなくても', 'わたくしの目', '口で聞きたい']) {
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
  const hits = { e2414: new Set(), e981: new Set(), e219: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`confess=${f.confess || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e981.size === 0 || ![...before.hits.e981].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`e981 states before mismatch: ${[...before.hits.e981]}`);
}
if (![...before.hits.e219].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e219].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e219 states before mismatch: ${[...before.hits.e219]}`);
}
const ALL = [...SCENE, CLOSING];
for (const [id, name, text] of ALL) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e981').jump = 'e2414';
for (const [id, name, text, jump, extra] of ALL) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2435', name: '', text: '寒くなってきたと言ったことを、「でも、その目が、本当のことを言っていました。だから今夜、ここへ来ましたわ」で目に言わせたことの証明にせず、その目で伝わったと思いたい気持ちを彼女の言葉で帳消しにもせず、彼女が自分の言葉で「では今夜はわたくしの目でいいのですわね」と言える目が彼女のままであるよう、目が言っていたことを言えなかった言い訳にも、今夜来たことを目で伝わったことの成果の証明にもしないための手だった。セレナは扉の前で、小さく息を吐いた。', jump: 'e219' });
const after = explore();
if (![...after.hits.e2414].every(s => +s.split('=')[1] < 1) || after.hits.e2414.size === 0) {
  throw new Error(`e2414 states mismatch: ${[...after.hits.e2414]}`);
}
if (![...after.hits.e219].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e219].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e219 merge mismatch: ${[...after.hits.e219]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e219').slice().sort().join(',') !== 'e2413,e2435') {
  throw new Error(`e219 predecessors after edit mismatch: ${JSON.stringify(predsOf('e219'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2414-e2435 (${ALL.length + 1} nodes), e981->e2414, merge e219; ends=${[...after.endsReached].join(',')}`);
