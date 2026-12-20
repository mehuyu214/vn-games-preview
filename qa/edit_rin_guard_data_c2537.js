// W2 質的改善：凛編 選択肢 c91「研究室に残り、凛の作業を支える」
// （guard=0）経路の、「私とデータを見ていて」の約束の未履行と
// 下流回顧「作業、支えてた」の根拠不足の解消。支えることを
// 世話の代わりにも見張りにもしない選び直し c2537-c2566 を挿入し、
// 夕方の小野寺場面 c98 へ接続する
// 診断（2026-12-20 15:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛 c91 の短い側「研究室に残り、凛の
// 作業を支える」経路の照合）を実施した。選択肢 c91 で guard=0 を
// 選ぶと、悠太「凛さん、コーヒー淹れます。砂糖入りで、倒れる前に
// 飲んでください」（c96-c638）、凛「余計な世話。……でも、ありがとう、
// 助かるわ、悠太、いただくわ。」（c97-c831）を経て、夕方の小野寺
// 場面 c98 へ直行していた。選択直前に凛自身が「追うだけじゃない
// ここで、私と データを見ていて」（c1548-c1550）と言い、悠太も
// 「残るなら、圧を見ないことにせず、隣でデータを見ます」
// （c2340-c2346）と約束しているのに、guard=0 経路ではコーヒーを
// 淹れるだけでデータを見る場面が無く、真壁の圧の数字に二人で
// 向き合う履行が描かれていなかった。さらに下流の guard=0 回顧
// （c1269-c1275「あの日、研究室に残ってくれた コーヒーの湯気
// 作業、支えてた」、c1363-c1369「作業を、支えてくれた」、
// c1432-c1439「作業を、支えてくれた。あの支えが、今も、続いてる
// の。」）は作業を支えたことを断定するが、経路上の行為は
// コーヒーのみで「作業、支えてた」の根拠が示されないままだった。
// 既存の選び直しとの切り分け：選択直前の c2315-c2355 が「真壁が
// 知っているかどうかで再実験を進めるかどうかを決めないための
// 手だった」という進め方の判断の軸、後の夜の c2391-c2435 が照合を
// 代わりにやらない・記録を雑にしない軸、c1659 以降が謝罪を
// 見せ場にしない軸であるのに対し、ここでは残った直後の支え方
// そのもの——支えることを、コーヒーの世話で済ませることでも、
// データを見ることを見張りにすることでもなく、圧の数字を彼女の
// ペースで隣で見ること——という支えることの帰属の軸が別である
// ことを現行テキストで確認して対象にした（「コーヒーは、支え
// じゃない」「支えた気にな」「数字を見なくて」「隣で見て」
// 「私のペースで」「見張りにはしません」「世話か、見張りか」
// 「私の作業ね」「隣に、座って」「支えの代わり」「見張りにする
// こと」「読み上げ」「隣でデータを見」「湯気の向こう」「カップを
// 置」「キーボードに戻」「世話で済ませ」「圧の数字」「支えにする
// ことにも」は凛編に未使用）。対応：c831 の jump を c98 から新規
// 場面へ付け替え、guard=0 経路だけに挿入した（guard=1 経路は
// c1208 から従来どおり c98 へ合流）。新規場面では凛がコーヒーを
// 一口飲んでキーボードに戻り、悠太が「コーヒーで、少しは楽に
// なりましたか」と世話で支えた気持ちを口にするが、凛は
// 「コーヒーは、支えじゃないわ」と小さく衝突する。悠太は
// 「淹れれば、支えた気になれて。数字を見なくて済むから」と逃げの
// 正体を認め、凛は「支えるなら、隣で見て。圧の数字を、私の
// ペースで」と本音を口にする。悠太は「隣で、データを見ます。
// 凛さんのペースで。見張りにはしません」と向き合い方を選び直し、
// 凛は「世話か、見張りか。どちらも、私の作業ね。隣に、座って」と
// 受ける。地の文「コーヒーを支えにすることも、データを見ることを
// 見張りにすることも、彼女が自分の言葉で『私と、データを見て
// いて』と言える作業を俺の世話で済ませず、『支えた気になれて』と
// 俺の安心にもせず、圧の数字が彼女のペースのままであるよう、
// 支えることを世話の代わりにも見張りにもしないための手だった。
// 俺は隣に座り、彼女の指す数字を読み上げた」で c98 へ接続した。
// 下流回顧の「作業、支えてた」「作業を、支えてくれた」は、隣で
// 数字を読み上げて作業を支えた行為として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c831 へ到達
// する状態が guard=0 のみ・c98 へ到達する状態が guard 0/1 である
// こと、変更後に新規場面へ到達する状態が guard=0 のみ・c98 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2537', '', '凛さんはカップを受け取り、一口飲んで、キーボードに戻った。画面には再実験のデータが並んでいた。俺は湯気の向こうの彼女を見て、ほっとしていた。支えられた、気がしていた。', 'c2538'],
  ['c2538', '悠太', 'コーヒーで、', 'c2539'],
  ['c2539', '悠太', '少しは楽に', 'c2540'],
  ['c2540', '悠太', 'なりましたか', 'c2541'],
  ['c2541', '凛', 'コーヒーは、', 'c2542', { face: 'serious', char: true }],
  ['c2542', '凛', '支えじゃない', 'c2543', { face: 'serious', char: true }],
  ['c2543', '凛', 'わ。', 'c2544', { face: 'serious', char: true }],
  ['c2544', '悠太', '淹れれば、', 'c2545'],
  ['c2545', '悠太', '支えた気に', 'c2546'],
  ['c2546', '悠太', 'なれて。', 'c2547'],
  ['c2547', '悠太', '数字を', 'c2548'],
  ['c2548', '悠太', '見なくて', 'c2549'],
  ['c2549', '悠太', '済むから', 'c2550'],
  ['c2550', '凛', '支えるなら、', 'c2551', { face: 'sad', char: true }],
  ['c2551', '凛', '隣で見て。', 'c2552', { face: 'sad', char: true }],
  ['c2552', '凛', '圧の数字を、', 'c2553', { face: 'sad', char: true }],
  ['c2553', '凛', '私のペースで', 'c2554', { face: 'sad', char: true }],
  ['c2554', '悠太', '隣で、', 'c2555'],
  ['c2555', '悠太', 'データを見ます', 'c2556'],
  ['c2556', '悠太', '。凛さんの', 'c2557'],
  ['c2557', '悠太', 'ペースで。', 'c2558'],
  ['c2558', '悠太', '見張りには', 'c2559'],
  ['c2559', '悠太', 'しません', 'c2560'],
  ['c2560', '凛', '世話か、', 'c2561', { face: 'smile', char: true }],
  ['c2561', '凛', '見張りか。', 'c2562', { face: 'smile', char: true }],
  ['c2562', '凛', 'どちらも、', 'c2563', { face: 'smile', char: true }],
  ['c2563', '凛', '私の作業ね。', 'c2564', { face: 'smile', char: true }],
  ['c2564', '凛', '隣に、', 'c2565', { face: 'smile', char: true }],
  ['c2565', '凛', '座って', 'c2566', { face: 'smile', char: true }],
];

// 前提：選択肢 c91 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'c91');
const expectedChoice = [
  { text: '廊下で真壁を追い、探りをかわす', jump: 'c92', set: { guard: 1 } },
  { text: '研究室に残り、凛の作業を支える', jump: 'c96', set: { guard: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c91 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'c831');
if (!tail || tail.name !== '凛' || tail.text !== 'いただくわ。' || tail.jump !== 'c98') {
  throw new Error(`c831 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c98').slice().sort().join(',') !== 'c1208,c831') {
  throw new Error(`c98 predecessors mismatch: ${JSON.stringify(predsOf('c98'))}`);
}
// 新規ID帯：c2536 が凛編末尾、c2537 以降は未使用
if (!g.scenes.find(x => x.id === 'c2536')) throw new Error('c2536 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2537) throw new Error(`unexpected id >= c2537: ${n.id}`);
}
// 前提：選択直前の凛の言葉と悠太の約束、選択直前の軸、
// 下流 guard=0 回顧の「作業、支えてた」、既存の選び直し軸
const checks = [
  ['c1550', 'データを見ていて'],
  ['c2346', 'データを見ます'],
  ['c2355', '真壁が知っているかどうかで再実験を進めるかどうかを決めないための手だった'],
  ['c96', 'コーヒー'],
  ['c1272', '作業、支えてた'],
  ['c1366', '支えてくれた'],
  ['c1436', '支えてくれた'],
  ['c2435', '手伝うことを彼女の照合を取ることにも記録を雑にすることにもしないための手だった'],
  ['c98', '夕方、小野寺が帰り支度'],
  ['c1208', 'な人材だ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['コーヒーは、支えじゃない', '支えた気にな', '数字を見なくて', '隣で見て', '私のペースで', '見張りにはしません', '世話か、見張りか', '私の作業ね', '隣に、座って', '支えの代わり', '見張りにすること', '読み上げ', '隣でデータを見', '湯気の向こう', 'カップを受け取り', 'キーボードに戻', '世話で済ませ', '圧の数字', '支えにすることにも']) {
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
  const hits = { c2537: new Set(), c831: new Set(), c98: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0},join=${f.join || 0},guard=${f.guard || 0},close=${f.close || 0},open=${f.open || 0},stand=${f.stand || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c831.size === 0 || ![...before.hits.c831].every(s => s.includes('guard=0'))) {
  throw new Error(`c831 states before mismatch: ${[...before.hits.c831]}`);
}
const c98guardBefore = new Set([...before.hits.c98].map(c => c.split(',')[2]));
if (!c98guardBefore.has('guard=0') || !c98guardBefore.has('guard=1')) {
  throw new Error(`c98 states before mismatch: ${[...before.hits.c98]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c831').jump = 'c2537';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2566', name: '', text: 'コーヒーを支えにすることも、データを見ることを見張りにすることも、彼女が自分の言葉で「私と、データを見ていて」と言える作業を俺の世話で済ませず、「支えた気になれて」と俺の安心にもせず、圧の数字が彼女のペースのままであるよう、支えることを世話の代わりにも見張りにもしないための手だった。俺は隣に座り、彼女の指す数字を読み上げた。凛さんの入力の音が静かに続き、やがて窓の光が傾いていた。', jump: 'c98' });

// 変更後の検証：新規場面は guard=0 のみ、c98 は両経路、両ED到達
const after = explore();
if (after.hits.c2537.size !== before.hits.c831.size || ![...after.hits.c2537].every(s => s.includes('guard=0'))) {
  throw new Error(`c2537 states mismatch: ${[...after.hits.c2537]} vs c831 before ${[...before.hits.c831]}`);
}
const c98guardAfter = new Set([...after.hits.c98].map(c => c.split(',')[2]));
if (!c98guardAfter.has('guard=0') || !c98guardAfter.has('guard=1')) {
  throw new Error(`c98 merge mismatch: ${[...after.hits.c98]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c98').slice().sort().join(',') !== 'c1208,c2566') {
  throw new Error(`c98 predecessors after edit mismatch: ${JSON.stringify(predsOf('c98'))}`);
}
if (predsOf('c2537').join(',') !== 'c831') {
  throw new Error(`c2537 predecessors mismatch: ${JSON.stringify(predsOf('c2537'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted c2537-c2566 (${SCENE.length + 1} nodes), c2537 states=${after.hits.c2537.size}, c98 states=${after.hits.c98.size}`);
