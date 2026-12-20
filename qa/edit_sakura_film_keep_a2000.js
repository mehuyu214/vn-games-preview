// W2 質的改善：桜編 選択肢 a232「館に保管し、二人で守る」
// （film=0）経路の、抱え込まず託す約束への履行欠落解消。置くことを
// 安全で済ませることにも置き去りにすることにもしない選び直し
// a2000-a2027 を挿入し、合流 a241 へ接続
// 診断（2026-12-21 05:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a232 film=0 経路の照合）を実施した。
// 選択直前の a1277 で地の文は「館に置けば、藤堂の『怯えるのを
// やめます』という決意を、二人で抱えたまま置き去りにしてしまう。
// どちらも、そのままでは託すことにはならなかった」と警告し、
// 悠太は「置くのは楽です。終わらせずに済むから」（a1285-a1287）と
// 自覚し、さくらは「でも、抱えるのも違うの」（a1290-a1291）と
// 言い、悠太は「置くなら、鍵は二人で。抱え込まず、守ります」
// （a1297-a1300）と約束して a1305「彼女の宝を軽くせず抱え込まず、
// 祖父の真実を託すための手だった」で a232 へ進む。ところが
// film=0 経路では店主の「館の金庫が、一番安全だ」（a237-a717）と
// さくらの「じゃあ、ここに。鍵は二人で」（a238-a626）、悠太の
// 「守り番は、二人で交代だな」（a239-a667）、さくらの「うん。
// 二人なら、重くない」（a240-a668）のみで、そのまま a241 の個展へ
// 直行していた。「抱え込まず、守ります」の履行——置くことが
// 二人で抱え直すことになっていないこと——も、「置き去りにして
// しまう」への答え——藤堂の決意を置き去りにせず託すこと——も
// 描かれていなかった。置くことが「一番安全だ」で理由を済まされ、
// 藤堂は経路に一度も現れず、「重くない」は宝を軽くしない約束と
// 響き合うどころか、二人で持てば抱える重さが消える言い方として
// その場で成立していた。下流の film=0 回顧（a909-a915「フィルム、
// ここで守っていこう。金庫の鍵は二人で持とう。おじいちゃんも
// きっと喜ぶ。だから言える」、a1032-a1038「館の金庫にあるの。
// 二人で守ってる。鍵は、二人で持ってる。灯里にも、いつか話せる日が
// 来るの」）は二人で守ることと話せる日が来ることを根拠にするが、
// 経路上の行為は安全な金庫と重くないという言葉のみで、真実が
// 話せるまま預かった根拠も、藤堂が置き去りにされなかった根拠も
// 示されないままだった。既存の選び直しとの切り分け：選択直前の
// a1305 が返すか守るかの判断の軸、film=1 経路の a1975-a1999 が
// 返すことを軽くすることにも終わらせることにもしない軸、後の
// a1450 が返すこと／守ることを真実と幸せが守られた証明にせず
// 灯里へ真実を渡す軸であるのに対し、ここでは「館に保管し、二人で
// 守ること」の中身そのもの——置くことを、一番安全だからで済ませる
// ことでも、藤堂の決意を置き去りにして二人で抱えることでもなく、
// 藤堂にも伝えて預かり、話せる真実として守ること——という置く
// ことの帰属の軸が別であることを現行テキストで確認して対象にした
// （「金庫へ寄せる前に」「手が止まった」「決意を置き去りにしたまま」
// 「重くない、は」「抱える形が」「変わっただけでした」「安全なら、」
// 「置き去りでも」「いいみたい」「置いたら、」「済むと」「思えてました」
// 「抱えるのは」「決意した人を」「置いていくのも」「藤堂さんにも」
// 「伝えます」「預かる形で」「話せる真実で」「守り続けます」
// 「預けます」「怯えずに」「待てます」「置き去りじゃ」「預かる、だね」
// 「置く理由を済ませる」「決意を置き去りにして」「抱え直されず」
// 「真実が話せるまま」「安全で済ませることにも置き去りにすることにも
// しない」「金庫の鍵を二人で回した」は桜編に未使用。「一番安全だ」
// 「怯えるのをやめます」「抱えるのも違うの」「終わらせずに」
// 「重くない」「話せる日が来るの」は選択直前の警告と下流回顧への
// 意図的な回収として再使用する）。
// 対応：a668 の jump を a241 から新規場面へ付け替え、film=0 経路
// だけに挿入した（film=1 経路は a1999 から従来どおり a241 へ合流）。
// 新規場面では「二人なら、重くない」と笑ったさくらの前で、悠太が
// 「重くない、は抱える形が変わっただけでした」と言い直しにかかるが、
// さくらは「安全なら、置き去りでもいいみたい」と小さく衝突する。
// 悠太は「置いたら、終わらせずに済むと思えてました」と楽さの正体を
// 認め、さくらは「抱えるのは違うの。でも決意した人を置いていくのも
// 違うの」と本音を口にする。悠太は「藤堂さんにも伝えます。預かる
// 形で、話せる真実で守り続けます」と向き合い方を選び直し、藤堂は
// 「預けます。怯えずに、待てます」と答える。さくらは「置き去りじゃ
// ないの。預かる、だね」と受ける。地の文「フィルムを館に保管し
// 二人で守ることを、店主の『一番安全だ』で置く理由を済ませる
// ことにも、藤堂さんの『怯えるのをやめます』という決意を置き去りに
// して二人で抱えることにもせず、彼女が自分の言葉で『抱えるのも
// 違うの』と言える宝が俺の『重くない』で抱え直されず、『話せる日が
// 来るの』と後で読まれる手にもされず、真実が話せるまま館に預かる
// よう、置くことを安全で済ませることにも置き去りにすることにも
// しないための手だった。藤堂さんは缶にそっと手を添え、さくらは
// 金庫の鍵を二人で回した」で a241 へ接続した。a241 の個展は
// 藤堂にも伝えて預かった後の続きとして、下流回顧の「話せる日が
// 来るの」は話せる真実として預かった行為として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID
// 不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a668 へ到達する
// 状態が film=0 のみ・a241 へ到達する状態が film 0/1 であること、
// 変更後に新規場面へ到達する状態が film=0 のみ・a241 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2000', '', '「二人なら、重くない」と笑ったさくらの手が止まった。缶を金庫へ寄せる前に。二人で持てば重くなくなるはずなのに、俺の「二人で交代だな」が、藤堂さんの決意を置き去りにしたまま二人で抱える言い方に聞こえた。', 'a2001'],
  ['a2001', '悠太', '重くない、は', 'a2002'],
  ['a2002', '悠太', '抱える形が', 'a2003'],
  ['a2003', '悠太', '変わっただけでした', 'a2004'],
  ['a2004', 'さくら', '安全なら、', 'a2005', { face: 'sad', char: true }],
  ['a2005', 'さくら', '置き去りでも', 'a2006', { face: 'sad', char: true }],
  ['a2006', 'さくら', 'いいみたい', 'a2007', { face: 'sad', char: true }],
  ['a2007', '悠太', '置いたら、', 'a2008'],
  ['a2008', '悠太', '終わらせずに', 'a2009'],
  ['a2009', '悠太', '済むと', 'a2010'],
  ['a2010', '悠太', '思えてました', 'a2011'],
  ['a2011', 'さくら', '抱えるのは', 'a2012', { face: 'serious', char: true }],
  ['a2012', 'さくら', '違うの。でも', 'a2013', { face: 'serious', char: true }],
  ['a2013', 'さくら', '決意した人を', 'a2014', { face: 'serious', char: true }],
  ['a2014', 'さくら', '置いていくのも', 'a2015', { face: 'serious', char: true }],
  ['a2015', 'さくら', '違うの', 'a2016', { face: 'serious', char: true }],
  ['a2016', '悠太', '藤堂さんにも', 'a2017'],
  ['a2017', '悠太', '伝えます', 'a2018'],
  ['a2018', '悠太', '預かる形で', 'a2019'],
  ['a2019', '悠太', '話せる真実で', 'a2020'],
  ['a2020', '悠太', '守り続けます', 'a2021'],
  ['a2021', '藤堂', '預けます', 'a2022'],
  ['a2022', '藤堂', '怯えずに', 'a2023'],
  ['a2023', '藤堂', '待てます', 'a2024'],
  ['a2024', 'さくら', '置き去りじゃ', 'a2025', { face: 'smile', char: true }],
  ['a2025', 'さくら', 'ないの', 'a2026', { face: 'smile', char: true }],
  ['a2026', 'さくら', '預かる、だね', 'a2027', { face: 'smile', char: true }],
];

// 前提：選択肢 a232 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'a232');
const expectedChoice = [
  { text: 'フィルムは藤堂家へ返す', jump: 'a233', set: { film: 1 } },
  { text: '館に保管し、二人で守る', jump: 'a237', set: { film: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a232 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'a668');
if (!tail || tail.name !== 'さくら' || tail.text !== '重くない' || tail.jump !== 'a241') {
  throw new Error(`a668 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a241').slice().sort().join(',') !== 'a1999,a668') {
  throw new Error(`a241 predecessors mismatch: ${JSON.stringify(predsOf('a241'))}`);
}
// 新規ID帯：a1999 が桜編末尾、a2000 以降は未使用
if (!g.scenes.find(x => x.id === 'a1999')) throw new Error('a1999 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2000) throw new Error(`unexpected id >= a2000: ${n.id}`);
}
// 前提：選択直前の置き去り警告と抱え込まず守る約束、film=0 経路の
// 安全と重くない、film=1 経路の選び直し、下流 film=0 回顧、既存軸
const checks = [
  ['a1277', '怯えるのをやめます'],
  ['a1277', '置き去りにしてしまう'],
  ['a1285', '置くのは楽です'],
  ['a1286', '終わらせずに'],
  ['a1290', 'でも、抱える'],
  ['a1291', 'のも違うの'],
  ['a1297', '置くなら、'],
  ['a1299', '抱え込まず、'],
  ['a1305', '彼女の宝を軽くせず抱え込まず、祖父の真実を託すための手だった'],
  ['a237', '館の金庫が、'],
  ['a717', '一番安全だ'],
  ['a626', '鍵は二人で'],
  ['a667', '二人で交代だな'],
  ['a668', '重くない'],
  ['a1999', '返すことを軽くすることにも終わらせることにもしない'],
  ['a909', 'フィルム、ここで'],
  ['a910', '守っていこう'],
  ['a1038', '話せる日が来るの'],
  ['a1450', '真実と幸せが守られた証明にせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['金庫へ寄せる前に', '手が止まった', '決意を置き去りにしたまま', '重くない、は', '抱える形が', '変わっただけでした', '安全なら、', '置き去りでも', 'いいみたい', '置いたら、', '済むと', '思えてました', '抱えるのは', '決意した人を', '置いていくのも', '藤堂さんにも', '伝えます', '預かる形で', '話せる真実で', '守り続けます', '預けます', '怯えずに', '待てます', '置き去りじゃ', '預かる、だね', '置く理由を済ませる', '決意を置き去りにして', '抱え直されず', '真実が話せるまま', '安全で済ませることにも置き去りにすることにもしない', '金庫の鍵を二人で回した']) {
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
  const hits = { a2000: new Set(), a668: new Set(), a241: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`film=${f.film || 0},open=${f.open || 0},doubt=${f.doubt || 0},press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a668.size === 0 || ![...before.hits.a668].every(s => s.includes('film=0'))) {
  throw new Error(`a668 states before mismatch: ${[...before.hits.a668]}`);
}
const a241filmBefore = new Set([...before.hits.a241].map(c => c.split(',')[0]));
if (!a241filmBefore.has('film=0') || !a241filmBefore.has('film=1')) {
  throw new Error(`a241 states before mismatch: ${[...before.hits.a241]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a668').jump = 'a2000';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2027', name: '', text: 'フィルムを館に保管し二人で守ることを、店主の「一番安全だ」で置く理由を済ませることにも、藤堂さんの「怯えるのをやめます」という決意を置き去りにして二人で抱えることにもせず、彼女が自分の言葉で「抱えるのも違うの」と言える宝が俺の「重くない」で抱え直されず、「話せる日が来るの」と後で読まれる手にもされず、真実が話せるまま館に預かるよう、置くことを安全で済ませることにも置き去りにすることにもしないための手だった。藤堂さんは缶にそっと手を添え、さくらは金庫の鍵を二人で回した。', jump: 'a241' });

// 変更後の検証：新規場面は film=0 のみ、a241 は両経路、両ED到達
const after = explore();
if (after.hits.a2000.size !== before.hits.a668.size || ![...after.hits.a2000].every(s => s.includes('film=0'))) {
  throw new Error(`a2000 states mismatch: ${[...after.hits.a2000]} vs a668 before ${[...before.hits.a668]}`);
}
const a241filmAfter = new Set([...after.hits.a241].map(c => c.split(',')[0]));
if (!a241filmAfter.has('film=0') || !a241filmAfter.has('film=1')) {
  throw new Error(`a241 merge mismatch: ${[...after.hits.a241]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a241').slice().sort().join(',') !== 'a1999,a2027') {
  throw new Error(`a241 predecessors after edit mismatch: ${JSON.stringify(predsOf('a241'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2000-a2027 (${SCENE.length + 1} nodes), a668->a2000, merge a241; a668 states=${before.hits.a668.size}, a2000 states=${after.hits.a2000.size}, ends=${[...after.endsReached].join(',')}`);
