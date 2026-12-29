// W2 質的改善：凛編 c272 区間（c272 報告から c1396 分岐まで
// 68ノード、長地の文は c1832・c1864 の2件のみ）の履行欠落
// 解消。凛の「あなたは優秀な助手だった。本当に助かったわ、
// ありがとう、悠太」を、受け取ることで別れの挨拶として
// 閉じることにも、「お礼なんていりません」と突き返すことで
// 終わっていない証明にすることにもせず、感謝は感謝のまま
// 受け取る選び直し c3411 以降を c1189 の直後に挿入し、
// 過去形の独白 c277 へ接続。
// 診断（2026-12-29 20:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン次回候補の凛編 c272 区間を現行テキストで
// 確認した。区間直前の c1686-c1715 は引き止めるか黙るかの
// 軸、区間末尾の c1832-c1864 は記録を心の証拠にしない軸で
// あるのに対し、ここでは「優秀な助手だった」「ありがとう」
// という感謝の受け取り方——受け取れば別れの挨拶として
// 閉じられそうで、突き返せば終わっていないことにできそう
// ——という軸が別であることを現行テキストで確認した
// （新規フレーズ「お礼なんか」「別れの挨拶」「感謝は感謝」
// 「感謝は、感謝で」「お礼を拒んで」は凛編に未使用である
// ことを機械確認。なお c2714-c2731 の「ありがとう」は真壁へ
// の開示の怖さの軸で別場面）。
// 対応：c1189 の jump を c277 から新規場面へ付け替えた。
// 凛の「感謝は感謝よ。別れの挨拶じゃないの」へ「感謝は、
// 感謝で受け取ります。別れの挨拶にしません。お礼を拒んで
// 終わってないことにもしないです」と選び直す。地の文で
// 感謝を別れの挨拶にも終わっていない証明にもせず c277 へ
// 接続した。選択肢・フラグ・既存セーブ互換は不変、台詞は
// 9字以内、ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1189・c277 へ到達する
// 状態集合と、変更後に新規場面・c277 へ到達する状態集合が
// 一致すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あなたは優秀な助手だった。本当に助かったわ、ありがとう、悠太」——感謝を受け取れば、別れの挨拶として全部閉じられそうだった。逆に「お礼なんていりません」と突き返せば、終わっていないことにできそうだった。どちらも、彼女の感謝を俺の都合で使うことだった。'],
  ['悠太', 'お礼なんか'],
  ['悠太', 'いりません'],
  ['悠太', 'と言いたいです'],
  ['凛', 'ありがとうを'],
  ['凛', '突き返すの？'],
  ['悠太', '受け取れば'],
  ['悠太', '終わりそうで'],
  ['凛', '感謝は感謝よ'],
  ['凛', '別れの挨拶じゃ'],
  ['凛', 'ないの'],
  ['悠太', '感謝は、感謝で'],
  ['悠太', '受け取ります'],
  ['悠太', '別れの挨拶に'],
  ['悠太', 'しません'],
  ['悠太', 'お礼を拒んで'],
  ['悠太', '終わってない'],
  ['悠太', 'ことにも'],
  ['悠太', 'しないです'],
  ['凛', 'それでいいの'],
  ['凛', '助かったのは'],
  ['凛', '本当だから'],
];
const START = 3411;

const n1189 = g.scenes.find(x => x.id === 'c1189');
if (!n1189 || n1189.name !== '凛' || n1189.text !== '悠太。' || n1189.jump !== 'c277') {
  throw new Error(`c1189 mismatch: ${JSON.stringify(n1189)}`);
}
const checks = [
  ['c881', '助手だった'],
  ['c580', 'ありがとう'],
  ['c277', '過去形だ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['お礼なんか', '別れの挨拶', '感謝は感謝', '感謝は、感謝で', 'お礼を拒んで']) {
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
  const hits = { ['c' + START]: new Set(), c1189: new Set(), c277: new Set() };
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
if (!before.hits.c1189.size || [...before.hits.c1189].sort().join() !== [...before.hits.c277].sort().join()) {
  throw new Error(`states before mismatch: c1189=${[...before.hits.c1189]} c277=${[...before.hits.c277]}`);
}

n1189.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '「優秀な助手だった」「ありがとう」を、受け取ることで別れの挨拶として閉じることにも、突き返すことで終わっていない証明にすることにもせず、感謝は感謝のまま受け取るための手だった。それでも胸の奥では、言葉の時制だけが先に進んでいた。', jump: 'c277' });
const after = explore();
const bSet = [...before.hits.c277].sort().join();
if ([...after.hits['c' + START]].sort().join() !== bSet || [...after.hits.c277].sort().join() !== bSet) {
  throw new Error(`states after mismatch: c${START}=${[...after.hits['c' + START]]} c277=${[...after.hits.c277]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c1189->c${START}, merge c277; states=${before.hits.c277.size}; ends=${ends.join(',')}`);
