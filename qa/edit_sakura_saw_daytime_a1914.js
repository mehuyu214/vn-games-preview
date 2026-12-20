// W2 質的改善：桜編 選択肢 a135「見なかったことにして帰る」
// （saw=0）経路の、翌日の昼の場面の欠落解消。見たことを昼の顔で
// 問い詰めることにも知らないふりの嘘にすることにもしない選び直し
// a1914-a1949 を挿入し、星撮りの誘い a144 へ接続する
// 診断（2026-12-20 13:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a135 の短い側「見なかったことにして
// 帰る」経路の照合）を実施した。選択肢 a135 で saw=0 を選ぶと、
// 悠太「（……今夜は、知らないふりをしよう）。（問い詰めるのは、
// 昼の顔でやる）」（a142-a475）、地の文「俺は音を立てないように
// 裏口を離れた」（a143）を経て、さくら「ねえ悠太。明日の夜、
// 空いてる？公園で、星を撮るの。付き合って」（a144-a509）へ直行
// していた。裏口を離れた夜から誘いの場面への時間・場所の橋渡しが
// 無く、悠太が自ら決めた「問い詰めるのは昼の顔でやる」昼の場面
// そのものも描かれていなかった。saw=1 経路ではさくらが「……見
// ちゃったんだ」「約束なの。おじいちゃんとの」「詳しくは、まだ
// 言えない」（a378-a792）を経て誘うため公園で祖父の話を始める
// 動機が地続きであるのに対し、saw=0 経路では見られたことを知ら
// ないはずのさくらが何のきっかけもなく誘い、公園でフィルムの話を
// 始める接続が弱かった。下流の saw 分岐（a894／a1016／a1047）で
// さくらが「気づいてたよ。裏口の影、悠太だって」と明かす回収は
// あるが、それは後半の告白場面のもので、誘いの動機付けにはなって
// いない。既存の選び直しとの切り分け：選択直前の a1204-a1227 が
// 「声をかけることも、帰ることも、見てしまった夜から逃げずに彼女
// の隣に立つための手だった」という声をかけるか帰るかの判断の軸、
// 下流の a894 以降が「待ってくれた」という回顧の感謝の軸であるの
// に対し、ここでは帰った翌日の昼そのもの——見たことを、昼の顔で
// 軽く問い詰めることでも、知らないふりの嘘のままにすることでも
// なく、昨日の夜が彼女の夜のままであるよう、話す時を彼女が決める
// こと——という見たことの翌日の扱いの軸が別であることを現行
// テキストで確認して対象にした（「昼の顔で問い詰め」「知らない
// ふりを」「知ってることを」「昼の店で」「昨日の缶」「缶のことは」
// 「知らない顔で」「見たことを」「昼の顔を」「知ってるのに」は
// 桜編に未使用）。下流の「気づいてたよ」の明かしは先取りしない。
// 対応：a143 の jump を a144 から新規場面へ付け替え、saw=0 経路
// だけに挿入した（saw=1 経路は a792 から従来どおり a144 へ合流）。
// 新規場面では翌日の昼の店で、悠太が「さくら。昨日の缶、なん
// だったの。軽く聞くから、軽く答えて」と昼の顔で問い詰める気持ち
// を口にするが、さくらは「昼の顔で、問い詰めないで。知らない
// ふりのまま、聞かないで」と小さく衝突する。悠太は「知ってる
// のに、知らない顔で聞けば、楽だと思って。見たことを、言わなくて
// 済むから」と逃げの正体を認め、さくらは「昨日の夜は、私の夜
// だったの。昼の店の話に、しないで」と本音を口にする。悠太は
// 「昼の顔では、聞きません。知らないふりも、やめます。話す時は、
// さくらが決めてください」と向き合い方を選び直し、さくらは
// 「問い詰めるか、知らないふりか。どちらも、昨日の私ね。ありが
// とう、悠太」と受ける。地の文「昼の顔で問い詰めることも、知ら
// ないふりを続けることも、彼女が自分の言葉で『昨日の夜は、私の
// 夜だったの』と言える夜を昼の店の話にせず、『知らない顔で聞けば
// 楽だ』と俺の楽にもせず、見たことが昨日の夜のままであるよう、
// 見たことを昼の顔で問い詰めることにも知らないふりの嘘にする
// ことにもしないための手だった。さくらは布を置いて、笑った」で
// a144 へ接続した。a144 の星撮りの誘いも、公園で祖父の話を始める
// a148 も、見たことを昼の顔で問い詰めることにも知らないふりの
// 嘘にすることにもしない者同士の続きとして地続きになった。選択
// 肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a143 へ到達する
// 状態が saw=0 のみ・a144 へ到達する状態が saw 0/1 であること、
// 変更後に新規場面へ到達する状態が saw=0 のみ・a144 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1914', '', '翌日の昼、店は晴れていた。昨日の雨の匂いは、もうどこにもなかった。俺は昨日の缶のことを、昼の店で軽く聞く練習をしていた。軽く聞けば、軽く答えてくれる。そんな気がしていた。さくらの手が、レンズを拭く途中で止まった。', 'a1915'],
  ['a1915', '悠太', 'さくら。昨日の', 'a1916'],
  ['a1916', '悠太', '缶、なんだった', 'a1917'],
  ['a1917', '悠太', 'の。軽く聞く', 'a1918'],
  ['a1918', '悠太', 'から、軽く', 'a1919'],
  ['a1919', '悠太', '答えて', 'a1920'],
  ['a1920', 'さくら', '昼の顔で、', 'a1921', { face: 'serious', char: true }],
  ['a1921', 'さくら', '問い詰めないで', 'a1922', { face: 'serious', char: true }],
  ['a1922', 'さくら', '。知らない', 'a1923', { face: 'serious', char: true }],
  ['a1923', 'さくら', 'ふりのまま、', 'a1924', { face: 'serious', char: true }],
  ['a1924', 'さくら', '聞かないで', 'a1925', { face: 'serious', char: true }],
  ['a1925', '悠太', '知ってるのに、', 'a1926'],
  ['a1926', '悠太', '知らない顔で', 'a1927'],
  ['a1927', '悠太', '聞けば、楽だ', 'a1928'],
  ['a1928', '悠太', 'と思って。', 'a1929'],
  ['a1929', '悠太', '見たことを、', 'a1930'],
  ['a1930', '悠太', '言わなくて', 'a1931'],
  ['a1931', '悠太', '済むから', 'a1932'],
  ['a1932', 'さくら', '昨日の夜は、', 'a1933', { face: 'sad', char: true }],
  ['a1933', 'さくら', '私の夜だった', 'a1934', { face: 'sad', char: true }],
  ['a1934', 'さくら', 'の。昼の店の', 'a1935', { face: 'sad', char: true }],
  ['a1935', 'さくら', '話に、しないで', 'a1936', { face: 'sad', char: true }],
  ['a1936', '悠太', '昼の顔では、', 'a1937'],
  ['a1937', '悠太', '聞きません。', 'a1938'],
  ['a1938', '悠太', '知らないふりも', 'a1939'],
  ['a1939', '悠太', '、やめます。', 'a1940'],
  ['a1940', '悠太', '話す時は、', 'a1941'],
  ['a1941', '悠太', 'さくらが決めて', 'a1942'],
  ['a1942', '悠太', 'ください', 'a1943'],
  ['a1943', 'さくら', '問い詰めるか、', 'a1944', { face: 'smile', char: true }],
  ['a1944', 'さくら', '知らないふりか', 'a1945', { face: 'smile', char: true }],
  ['a1945', 'さくら', '。どちらも、', 'a1946', { face: 'smile', char: true }],
  ['a1946', 'さくら', '昨日の私ね。', 'a1947', { face: 'smile', char: true }],
  ['a1947', 'さくら', 'ありがとう、', 'a1948', { face: 'smile', char: true }],
  ['a1948', 'さくら', '悠太', 'a1949', { face: 'smile', char: true }],
];

// 前提：選択肢 a135 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'a135');
const expectedChoice = [
  { text: '声をかける', jump: 'a136', set: { saw: 1 } },
  { text: '見なかったことにして帰る', jump: 'a142', set: { saw: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a135 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'a143');
if (!tail || tail.name !== '' || !(tail.text || '').startsWith('俺は音を立てないように裏口を離れた') || tail.jump !== 'a144') {
  throw new Error(`a143 mismatch: ${JSON.stringify(tail && { name: tail.name, jump: tail.jump, head: (tail.text || '').slice(0, 30) })}`);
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
if (predsOf('a144').slice().sort().join(',') !== 'a143,a792') {
  throw new Error(`a144 predecessors mismatch: ${JSON.stringify(predsOf('a144'))}`);
}
// 新規ID帯：a1913 が桜編末尾、a1914 以降は未使用
if (!g.scenes.find(x => x.id === 'a1913')) throw new Error('a1913 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 1914) throw new Error(`unexpected id >= a1914: ${n.id}`);
}
// 前提：saw=0 経路の独白、saw=1 経路の合流、合流先の誘いと公園、
// 既存の選び直し軸と下流の saw 回収
const checks = [
  ['a142', '（……今夜は、'],
  ['a475', '昼の顔でやる）'],
  ['a378', '……見ちゃったんだ'],
  ['a792', 'ごめん'],
  ['a144', 'ねえ悠太。'],
  ['a148', 'おじいちゃんの話、'],
  ['a1227', '見てしまった夜から逃げずに彼女の隣に立つための手だった'],
  ['a895', '気づいてたよ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['昼の顔で問い詰め', '知らないふりを', '知ってることを', '昼の店で', '昨日の缶', '缶のことは', '知らない顔で', '見たことを', '昼の顔を', '知ってるのに', '私の夜だった', '見たことを昼の顔で問い詰めることにも知らないふりの嘘にすることにもしないための手だった', 'レンズを拭く途中で止まった', '布を置いて、笑った', '軽く聞けば、軽く答えてくれる', 'どちらも、昨日の私ね', '話す時は、さくらが決めて']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）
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
  const hits = { a1914: new Set(), a143: new Set(), a144: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`saw=${f.saw || 0},doubt=${f.doubt || 0},press=${f.press || 0},todo=${f.todo || 0},trust=${f.trust || 0},film=${f.film || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a143.size === 0 || ![...before.hits.a143].every(s => s.startsWith('saw=0'))) {
  throw new Error(`a143 states before mismatch: ${[...before.hits.a143]}`);
}
const a144sawsBefore = new Set([...before.hits.a144].map(c => c.split(',')[0]));
if (!a144sawsBefore.has('saw=0') || !a144sawsBefore.has('saw=1')) {
  throw new Error(`a144 states before mismatch: ${[...before.hits.a144]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a143').jump = 'a1914';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a1949', name: '', text: '昼の顔で問い詰めることも、知らないふりを続けることも、彼女が自分の言葉で「昨日の夜は、私の夜だったの」と言える夜を昼の店の話にせず、「知らない顔で聞けば楽だ」と俺の楽にもせず、見たことが昨日の夜のままであるよう、見たことを昼の顔で問い詰めることにも知らないふりの嘘にすることにもしないための手だった。さくらは布を置いて、笑った。', jump: 'a144' });

// 変更後の検証：新規場面は saw=0 のみ、a144 は両経路、両ED到達
const after = explore();
if (after.hits.a1914.size !== before.hits.a143.size || ![...after.hits.a1914].every(s => s.startsWith('saw=0'))) {
  throw new Error(`a1914 states mismatch: ${[...after.hits.a1914]} vs a143 before ${[...before.hits.a143]}`);
}
const a144sawsAfter = new Set([...after.hits.a144].map(c => c.split(',')[0]));
if (!a144sawsAfter.has('saw=0') || !a144sawsAfter.has('saw=1')) {
  throw new Error(`a144 merge mismatch: ${[...after.hits.a144]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a144').slice().sort().join(',') !== 'a1949,a792') {
  throw new Error(`a144 predecessors after edit mismatch: ${JSON.stringify(predsOf('a144'))}`);
}
if (predsOf('a1914').join(',') !== 'a143') {
  throw new Error(`a1914 predecessors mismatch: ${JSON.stringify(predsOf('a1914'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted a1914-a1949 (${SCENE.length + 1} nodes), a1914 states=${after.hits.a1914.size}, a144 states=${after.hits.a144.size}`);
