// W2 質的改善：凛編 c105 区間（長地の文なし42ノード）の履行欠落解消。
// 夜食を持って戻ってきた小野寺は「お二人のお幸せ……じゃなくて、
// ご無事を祈ってまして！」と言い、悠太は「分かってます。だから
// 余計に、守りたくなるんです、あの子を」と受ける。そのままでは
// 祈りを幸せの祝福として浮かれるか、無事を祈らなければならない
// 危うさの証拠として不安に変えるかの二択になる。どちらにもせず、
// 祈りは小野寺のまま受け取り、守りたいのは自分の意志のままに
// する選び直し c3533 以降を c784 の直後に挿入し、c120 へ接続する。
// 直後の c120 で再実験の進捗が7割に達する前に、小野寺の祈りを
// 受け取ったまま作業へ戻る伏線になる。
// 診断（2027-01-01 17:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（優奈編 d71・d182・d143・d87・d03、美咲編 b213・b173・b79、
// 凛編 c33・c175・c185、桜編 a66・a85・a148・a14 等）を除いて
// 現行テキストで確認した42ノードの凛編 c105 区間を対象にした。
// 区間直前の c104 は数値を上書きしていく作業の軸、区間直後の
// c120 以降は再実験の進捗と結論であるのに対し、ここでは
// 「お幸せ」から「ご無事」への言い直しの受け取り方——祝福として
// 浮かれるのか、危うさの証拠にするのか——という軸が別である
// ことを確認した（新規フレーズ「祈りはそのまま」「浮かれる材料」
// 「守りたいのは俺」は凛編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c784 到達状態が c120 到達状態の部分集合
// （join=1 のみ）であること、変更後に新規場面到達状態が c784 と同集合で
// c120 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「お二人のお幸せ」——言い直した「ご無事」まで含めて、小野寺は祈ってくれた。幸せの祝福として受け取れば、この夜は浮かれて終わる。無事を祈らなければならない危うさとして受け取れば、彼女の心配を俺たちの不安に変えてしまう。どちらでもない受け取り方が要る。俺は、おにぎりを置いて言った。'],
  ['悠太', '祈りは、そのまま'],
  ['小野寺', 'はい？'],
  ['悠太', '受け取ります'],
  ['小野寺', 'えへへ……'],
  ['凛', '……悠太'],
  ['悠太', '守りたいのは俺です'],
  ['凛', 'うん、頼むわ'],
];
const START = 3533;

const anchor = g.scenes.find(x => x.id === 'c784');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'あの子を。' || anchor.jump !== 'c120') {
  throw new Error(`c784 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c803', 'お二人のお幸せ'],
  ['c704', 'ご無事を'],
  ['c120', '午前0時を回った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['祈りはそのまま', '浮かれる材料', '守りたいのは俺']) {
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
  const hits = { ['c' + START]: new Set(), c784: new Set(), c120: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
// c120 は join=0 経路からも到達する合流点のため、c784 到達状態は
// c120 到達状態の部分集合であること（join=1 のみ）を確認する。
if (before.hits.c784.size === 0 || ![...before.hits.c784].every(x => before.hits.c120.has(x))) {
  throw new Error(`c784/c120 states before mismatch: ${[...before.hits.c784]} vs ${[...before.hits.c120]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '小野寺の祈りを幸せの祝福として浮かれる材料にも、無事でいなければならない義務にもせず、祈りはそのまま受け取り、守りたいのは俺の意志のままにした言い直しだった。小野寺は、笑って帰っていった。', jump: 'c120' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c784)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c120, before.hits.c120)) {
  throw new Error(`c120 merge mismatch: ${[...after.hits.c120]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c784->c${START}, merge c120; states=${before.hits.c784.size}; ends=${ends.join(',')}`);
