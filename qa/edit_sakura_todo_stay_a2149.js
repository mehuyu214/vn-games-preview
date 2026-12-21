// W2 質的改善：桜編 選択肢 a174「さくらの側に残る」
// （todo=0）経路の、隣で一緒に考える約束への履行欠落解消。
// 残ることを場所の宣言にも聞かない逃げにもしない
// 選び直し a2149-a2167 を todo=0 経路だけに挿入し、合流 a1551 へ接続
// 診断（2026-12-22 06:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a174 の両経路の照合）を実施した。
// 選択直前の a1228 で地の文は残れば一週間という期限の重さを彼女一人
// に背負わせたまま聞くべきことを聞かずに済ませることになると警告
// し、悠太は「残る、は楽なんです。聞かずに済むから」（a1235-a1237）
// と認め、さくらは「一週間、ずっと考えなきゃ」（a1238-a1239）と
// 言い、悠太は「残るなら、隣で一緒に考えます。一週間、ずっと」
// （a1243-a1246）と約束し、さくらは「戻るか、隣か。どちらも、
// 私を一人にしないんだね」と受けて a1251「藤堂を追うことも、側に
// 残ることも、さくらを一人で背負わせずに隣に立つための手だった」
// で a174 へ進む。ところが todo=0 経路ではさくらの「行かなくて、
// よかったの？」（a181-a661）と悠太の「ああ。お前の隣が、俺の
// 場所だ」（a182-a566）、さくらの「……悠太は、そういうこと言う
// よね。昔から。さらっと、言うんだよね」（a183-a537）とミキ・
// 店主の氷の掛け合い、悠太の内心「（三杯目。もはや儀式だ）」
// （a187-a662）の後、そのまま両経路共通の a1551 へ直行していた。
// 「隣で一緒に考えます。一週間、ずっと」の履行——一週間で何を
// 考えるのかが彼女の言葉で言われ、考えることが彼女の言葉のまま
// であること——も、さくらの「行かなくて、よかったの？」への答え
// ——残ることが俺の言い切った場所の言葉で閉じられていないこと
// ——も描かれていなかった。残ることは「隣が、俺の場所だ」の
// 言い切りと店の笑いでその場で成立し、悠太は一週間で考える中身
// を一度も聞いておらず、この経路でさくらは一週間について自分の
// 言葉で何も言っていなかった。下流の todo=0 回顧（a924-a930
// 「あの日、そばにいてくれたよね。隣が俺の場所だって言ってくれた。
// だから、わたし自分で決められる」、a982-a989「側に残ってくれた
// よね。隣が俺の場所、そう言ってくれた。あの言葉は、今も胸に
// 残ってる」、a1078-a1083「側に残ってくれた。隣が俺の場所だって
// 言ってくれた。だから、今日も隣にいられるの」）はあの日が
// 自分で決められる・隣にいられる根拠だったことを言える根拠に
// するが、経路上の根拠は悠太の言い切りと掛け合いのみで、一週間
// で考えることが彼女の言葉で受け取られた根拠も示されないまま
// だった。既存の選び直しとの切り分け：選択直前の a1251 が一人で
// 背負わせずに隣に立つ判断の軸、共通の a1585 が話せることを
// あの夜の成果にしない軸、下流の a1306 が決断を受けることの軸、
// a1658 が言えなかったを俺のせいにしない軸であるのに対し、ここ
// では「さくらの側に残ること」の中身そのもの——残ることを、俺の
// 「隣が、俺の場所だ」で俺の居場所の宣言として閉じることでも、
// 「聞かずに済む」楽で藤堂の真意を聞かない逃げとして閉じること
// でもなく、一週間で考えることが彼女の言葉のままであるよう言い
// 直すこと——という残ることの帰属の軸が別であることを現行
// テキストで確認して対象にした（新規フレーズは桜編に未使用、
// 「隣が、俺の場所だ」「聞かずに済む」「一週間、ずっと」
// 「隣が俺の場所だって」は経路上の発話と下流回顧への意図的な
// 回収として再使用する）。対応：todo=0 経路の末尾 a662 の jump を
// a1551 から新規場面へ付け替え、todo=0 経路だけに挿入した
// （a174 の選択肢自体は不変。todo=1 経路は a396 から従来どおり
// a1551 へ合流）。新規場面では言い切ったと気づいた悠太が言い直し
// にかかるが、さくらは「考えて、くれるの？」と小さく衝突する。
// 悠太は「聞かずに済む楽も、ありました」と逃げの正体を認め、
// さくらは「約束を、守る形を考えたいの」と本音を口にする。悠太は
// 「決めるのは、さくらです。隣で聞きます」と向き合い方を選び
// 直し、さくらは「なら、明日から一週間、隣で考えて」と受ける。
// 地の文「さくらの側に残ることを、俺の『隣が、俺の場所だ』で俺の
// 居場所の宣言として閉じることにも、『聞かずに済む』楽で藤堂の
// 真意を聞かない逃げとして閉じることにもせず、彼女が自分の言葉
// で『約束を、守る形を考えたいの』『一週間、隣で考えて』と言える
// 一週間が俺の言い切った言葉で決められず、『隣が俺の場所だって
// 言ってくれた』と後で読まれる手にもされず、一週間で考えること
// が彼女の言葉のままであるよう、残ることを場所の宣言にも聞か
// ない逃げにもしないための手だった。さくらは缶を両手で包み、
// こちらを見た」で a1551 へ接続した。a1551 の共通場面は一週間で
// 考えることを彼女の言葉で受け直した日の続きとして、下流回顧の
// 「隣が俺の場所だって」は言い切りの言葉ではなく考えることを
// 彼女の言葉に残した行為として地続きになった。選択肢・フラグ・
// 既存セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a662 へ到達する
// 状態が todo=0 のみ・a1551 へ到達する状態が todo 0/1 であること、
// 変更後に新規場面へ到達する状態が todo=0 のみ・a1551 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2149', '', '「隣が、俺の場所だ」——言い切った言葉に、店の笑いが重なった。だが「隣で一緒に考えます。一週間、ずっと」は、まだ何も始まっていなかった。一週間で何を考えるのか、さくらはまだ自分の言葉で言っていなかった。残ることは、俺の場所の宣言で閉じたままだった。', 'a2150'],
  ['a2150', '悠太', '場所だ、と', 'a2151'],
  ['a2151', '悠太', '言い切って', 'a2152'],
  ['a2152', '悠太', 'しまいました', 'a2153'],
  ['a2153', 'さくら', '考えて、', 'a2154', { face: 'serious', char: true }],
  ['a2154', 'さくら', 'くれるの？', 'a2155', { face: 'serious', char: true }],
  ['a2155', '悠太', '聞かずに済む', 'a2156'],
  ['a2156', '悠太', '楽も、', 'a2157'],
  ['a2157', '悠太', 'ありました', 'a2158'],
  ['a2158', 'さくら', '約束を、', 'a2159', { face: 'serious', char: true }],
  ['a2159', 'さくら', '守る形を', 'a2160', { face: 'serious', char: true }],
  ['a2160', 'さくら', '考えたいの', 'a2161', { face: 'serious', char: true }],
  ['a2161', '悠太', '決めるのは、', 'a2162'],
  ['a2162', '悠太', 'さくらです', 'a2163'],
  ['a2163', '悠太', '隣で聞きます', 'a2164'],
  ['a2164', 'さくら', 'なら、明日から', 'a2165', { face: 'smile', char: true }],
  ['a2165', 'さくら', '一週間、', 'a2166', { face: 'smile', char: true }],
];

// 前提：選択肢 a174 の分岐と set、todo=0 経路の末尾 a662
const choiceNode = g.scenes.find(x => x.id === 'a174');
const expectedChoice = [
  { text: '藤堂を追って真意を聞く', jump: 'a175', set: { todo: 1 } },
  { text: 'さくらの側に残る', jump: 'a181', set: { todo: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a174 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'a662');
if (!tail || tail.name !== '悠太' || tail.text !== 'もはや儀式だ）' || tail.jump !== 'a1551') {
  throw new Error(`a662 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a1551').slice().sort().join(',') !== 'a396,a662') {
  throw new Error(`a1551 predecessors mismatch: ${JSON.stringify(predsOf('a1551'))}`);
}
if (predsOf('a662').join(',') !== 'a187') {
  throw new Error(`a662 predecessors mismatch: ${JSON.stringify(predsOf('a662'))}`);
}
// 新規ID帯：a2148 が桜編末尾、a2149 以降は未使用
if (!g.scenes.find(x => x.id === 'a2148')) throw new Error('a2148 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2149) throw new Error(`unexpected id >= a2149: ${n.id}`);
}
// 前提：選択直前の警告と一緒に考える約束、todo=0 経路の言い切りと
// 掛け合い、下流 todo=0 回顧、既存の軸
const checks = [
  ['a1228', '一週間という期限の重さを彼女一人に背負わせたまま'],
  ['a1236', '楽なんです'],
  ['a1237', '聞かずに済むから'],
  ['a1239', 'ずっと考えなきゃ'],
  ['a1244', '隣で一緒に'],
  ['a1246', '一週間、ずっと'],
  ['a1251', 'さくらを一人で背負わせずに隣に立つための手だった'],
  ['a181', '行かなくて、'],
  ['a566', '隣が、俺の場所だ'],
  ['a1585', '話せることをあの夜の成果にしないための手だった'],
  ['a926', '隣が俺の場所だって'],
  ['a930', 'ありがとう、悠太'],
  ['a984', '隣が俺の場所、'],
  ['a1080', '隣が俺の場所だって'],
  ['a1083', '隣にいられるの。'],
  ['a1306', '彼女の決断を受けることにはならなかった'],
  ['a1670', '言えなかったを、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件（意図的な回収は除く）
for (const ph of ['場所だ、と', '言い切って', 'しまいました', '考えて、', 'くれるの？', '楽も、', 'ありました', '守る形を', '考えたいの', '決めるのは、', '隣で聞きます', 'なら、明日から', '隣で考えて', '店の笑いが重なった', 'まだ何も始まっていなかった', '場所の宣言で閉じたまま', '居場所の宣言として閉じる', '聞かない逃げにもしない', '言い切った言葉で決められず', '缶を両手で包み']) {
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
  const hits = { a2149: new Set(), a662: new Set(), a1551: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`todo=${f.todo || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (![...before.hits.a662].every(s => s === 'todo=0') || before.hits.a662.size === 0) {
  throw new Error(`a662 states before mismatch: ${[...before.hits.a662]}`);
}
if (!before.hits.a1551.has('todo=0') || !before.hits.a1551.has('todo=1')) {
  throw new Error(`a1551 states before mismatch: ${[...before.hits.a1551]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a662').jump = 'a2149';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2166', name: 'さくら', text: '隣で考えて', jump: 'a2167', face: 'smile', char: true });
g.scenes.push({ id: 'a2167', name: '', text: 'さくらの側に残ることを、俺の「隣が、俺の場所だ」で俺の居場所の宣言として閉じることにも、「聞かずに済む」楽で藤堂の真意を聞かない逃げとして閉じることにもせず、彼女が自分の言葉で「約束を、守る形を考えたいの」「一週間、隣で考えて」と言える一週間が俺の言い切った言葉で決められず、「隣が俺の場所だって言ってくれた」と後で読まれる手にもされず、一週間で考えることが彼女の言葉のままであるよう、残ることを場所の宣言にも聞かない逃げにもしないための手だった。さくらは缶を両手で包み、こちらを見た。', jump: 'a1551' });

// 変更後の検証：新規場面は todo=0 のみ、a1551 は両経路、両ED到達
const after = explore();
if (![...after.hits.a2149].every(s => s === 'todo=0') || after.hits.a2149.size === 0) {
  throw new Error(`a2149 states mismatch: ${[...after.hits.a2149]}`);
}
if (!after.hits.a1551.has('todo=0') || !after.hits.a1551.has('todo=1')) {
  throw new Error(`a1551 merge mismatch: ${[...after.hits.a1551]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a1551').slice().sort().join(',') !== 'a2167,a396') {
  throw new Error(`a1551 predecessors after edit mismatch: ${JSON.stringify(predsOf('a1551'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2149-a2167 (${SCENE.length + 2} nodes), a662->a2149, merge a1551; ends=${[...after.endsReached].join(',')}`);
