// W2 質的改善：美咲編 b97 区間（長地の文なし63ノード）の履行欠落解消。
// 藤井さんは、先週の紳士が車の中で「彼女に、よく似ている」と言い、
// 聞き返したら寝たふりを決め込んで目を閉じたと笑うが、そのまま
// 悠太の内心の冗談へ進む。寝たふりを答えたくないという答えとして
// 決めつければ、彼は閉じた目のまま裁かれる。聞かなかったことに
// すれば、美咲さんが聞いた言葉までなかったことになる。どちらにも
// せず、閉じた目は彼のまま、聞いた言葉は聞いた側に残す選び直し
// b3443 以降を b937 の直後に挿入し、b104 へ接続する。
// 診断（2026-12-31 17:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b97 区間（63ノード、
// b3386 の長地の文から b1884 の長地の文まで）を現行テキストで確認した。
// 区間直前の b3386 は店を店のまま客として迎える軸、区間末尾の b1884
// 以降は藤井さんの「筋」と台帳をのぞく口実の軸、「彼女によく似ている」
// は b3263 以降の父に似ている軸と重なるため避けたのに対し、ここでは
// 寝たふりの受け取り方——答えとして決めつけるのか、聞かなかったことに
// するのか——という軸が別であることを確認した（新規フレーズ
// 「寝たふりは」「答えじゃ」「目を閉じたまま」「なかったことには」は
// 美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b937・b104 へ到達する状態集合が
// 一致すること、変更後に新規場面・b104 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「聞き返したら、目を閉じちゃった」——藤井さんは笑った。寝たふりを答えたくないという答えとして決めつければ、彼は閉じた目のまま裁かれる。聞かなかったことにすれば、美咲さんが聞いた言葉までなかったことになる。美咲さんが、言った。'],
  ['美咲', '寝たふりは'],
  ['美咲', '答えじゃ'],
  ['美咲', 'ないですよね'],
  ['藤井', 'あたしも'],
  ['藤井', 'そう思うよ'],
  ['悠太', '目を閉じたまま'],
  ['悠太', 'でも、聞いた'],
  ['悠太', '言葉は残ります'],
  ['美咲', 'なかったことには'],
  ['美咲', 'しないです'],
  ['藤井', 'それでいいよ'],
];
const START = 3443;

const anchor = g.scenes.find(x => x.id === 'b937');
if (!anchor || anchor.name !== '藤井' || anchor.text !== '目を閉じちゃった' || anchor.jump !== 'b104') {
  throw new Error(`b937 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b1244', '寝たふりを'],
  ['b104', '寝たふりって'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['寝たふりは', '答えじゃ', '目を閉じたまま', 'なかったことには']) {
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
  const hits = { ['b' + START]: new Set(), b937: new Set(), b104: new Set() };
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
if (!sameSet(before.hits.b937, before.hits.b104) || before.hits.b937.size === 0) {
  throw new Error(`b937/b104 states before mismatch: ${[...before.hits.b937]} vs ${[...before.hits.b104]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '寝たふりを答えとして決めつけることにも、聞かなかったことにして言葉をなかったことにもせず、閉じた目は彼のまま、聞いた言葉は聞いた側に残るための一息だった。藤井さんは、メモを出した。', jump: 'b104' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b937)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b104, before.hits.b104)) {
  throw new Error(`b104 merge mismatch: ${[...after.hits.b104]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b937->b${START}, merge b104; states=${before.hits.b937.size} ${[...before.hits.b937].join(' ')}; ends=${ends.join(',')}`);
