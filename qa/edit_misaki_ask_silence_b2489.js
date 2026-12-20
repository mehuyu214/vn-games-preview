// W2 質的改善：美咲編 選択肢 b67「何も聞かず、夜勤を続ける」
// （ask=0）経路の、そばにいて待つ約束の履行欠落解消。何も聞かない
// ことを彼女一人に背負わせることにも言い出す時を見張ることにも
// しない選び直し b2489-b2514 を挿入し、合流 b72 へ接続
// 診断（2026-12-21 02:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（美咲 b67 の短い側「何も聞かず」経路、
// 合流 b72 の照合）を実施した。選択直前の b1855-b1883 で悠太は
// 「黙るなら、そばにいて待ちます」（b1874-b1876）と約束し、美咲は
// 「言いたくなったら言っていい？」（b1877-b1878）と聞き、悠太は
// 「いつでも、聞きます」（b1879-b1880）と答えて b1883「聞くことも、
// 黙ることも、美咲さんの沈黙を守るための手だった」で b67 へ進む。
// ところが ask=0 経路では悠太が内心で「（聞くな、俺。今夜はそれで
// いい。先輩の沈黙を、守る夜だ）」（b70-b1215）と思うだけで、美咲の
// 「悠太くん。……コーヒー、入れるね。熱いの、二人分」
// （b71-b628）の直後に一週間後の b72 へ直行していた。「そばにいて
// 待ちます」の履行——その夜、彼女の隣で夜勤を続けること——も、
// 黙ることが彼女の沈黙を彼女一人に背負わせることになっていないか
// の言い直しも描かれていなかった。ask=1 経路には「話せる時で、
// いいですよ。俺、ここにいますから」（b69-b1413）と待つ言葉を
// 口にする橋があるのに対し、ask=0 経路は内心の決意とコーヒーのみで、
// 何も聞かないことが彼女の隣にいることなのか、彼女の沈黙を彼女
// 一人のものにしただけなのかも示されないままだった。下流の ask=0
// 回顧（b1568-b1574「何も聞かずにいてくれたね。沈黙を、守って
// くれたから。だから今、自分の言葉で言える」、b1694-b1702、
// b1730-b1738「沈黙を守ってくれたから、今日は自分の言葉で
// 言えたよ」）は沈黙を守ってくれたことを自分の言葉で言える根拠に
// するが、経路上の行為は内心の決意のみで、隣で待った根拠が
// 示されないままだった。既存の選び直しとの切り分け：選択直前の
// b1883 が「聞くことも、黙ることも、美咲さんの沈黙を守るための
// 手だった」という聞くか黙るかの判断の軸、後の b2142 が聞くこと／
// 何も聞かずにいることをあの夜の聞き方の証明・手柄にしない軸、
// b2462 が見たことを聞き出すことにも見なかったことにもしない軸、
// b2364 が待つ姿から目を逸らすものにもしない軸であるのに対し、
// ここでは「何も聞かずに夜勤を続けること」の中身そのもの——何も
// 聞かないことを、彼女の沈黙を彼女一人に背負わせることでも、彼女が
// 言い出す時を見張ることでもなく、その夜彼女の隣で品出しをする
// こと——という沈黙の帰属の軸が別であることを現行テキストで
// 確認して対象にした（「コーヒーを二つ並べ」「品出しの台車」
// 「バックヤードへ向かいかけ」「台車を止めた」
// 「彼女一人のものになっていた」「俺の内側だけにあった」
// 「隣にいる、と」「言いましたけど」「台車を押してバックヤードへ」「行ったら、」
// 「黙りです」「見張らなくて」「いいよ」「隣にいると」
// 「言われたら、」「言わなきゃって」「見張りじゃありません」
// 「仕事を、」「隣でします」「言わなくていい夜」「いい夜も、」
// 「品出し」「手伝って」「二人分、」「働こう」
// 「何も聞かずに夜勤を続けること」「彼女一人に背負わせる」
// 「言い出す時を見張る」「沈黙が彼女の今夜のまま」
// 「一人に背負わせることにも見張りにもしない」
// 「台車をレジの横へ寄せ」「隣で品出しを始めた」
// 「カップをレジの端に置き」「小さく笑った」は美咲編に未使用。
// 「言いたくなったら」は選択直前の彼女の言葉への、「守る夜だ」は
// ask=0 経路の内心の決意への意図的な回収として再使用する）。
// 対応：b628 の jump を b72 から新規場面へ付け替え、ask=0 経路だけに
// 挿入した（ask=1 経路は b1413 から従来どおり b72 へ合流）。
// 新規場面ではコーヒーを二つ並べてレジに戻った美咲の前で、悠太が
// 品出しの台車を止め「隣にいる、と言いましたけど、バックヤードへ
// 行ったら、ただの黙りです」と言い直しにかかるが、美咲は
// 「見張らなくていいよ。隣にいると言われたら、言わなきゃって思う」
// と小さく衝突する。悠太は「見張りじゃありません。仕事を、隣で
// します。言わなくていい夜も、あります」と向き合い方を選び直し、
// 美咲は「じゃあ、品出し手伝って。二人分、働こう」と受ける。
// 地の文「何も聞かずに夜勤を続けることを、彼女の沈黙を彼女一人に
// 背負わせることでも、彼女が言い出す時を見張ることでもなく、
// 彼女が自分の言葉で『言いたくなったら』と言える隣を俺の『守る
// 夜だ』で済ませず、『沈黙を守ってくれた』と後で読まれる手にも
// されず、沈黙が彼女の今夜のままであるよう、何も聞かないことを
// 一人に背負わせることにも見張りにもしないための手だった。
// 台車をレジの横へ寄せ、俺は彼女の隣で品出しを始めた。美咲さんは
// カップをレジの端に置き、小さく笑った」で b72 へ接続した。b72 の
// 一週間後は隣で夜勤を続けた夜の続きとして、下流回顧の「沈黙を
// 守ってくれたから自分の言葉で言える」は内心の決意ではなく隣で
// 品出しをした行為として地続きになった。選択肢・フラグ・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。edit スクリプトのフラグ付き状態探索で、変更前に
// b628 へ到達する状態が ask=0 のみ・b72 へ到達する状態が ask 0/1
// であること、変更後に新規場面へ到達する状態が ask=0 のみ・b72 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2489', '', '美咲さんはコーヒーを二つ並べ、レジに戻った。俺は品出しの台車を押してバックヤードへ向かいかけ、台車を止めた。黙る、と決めただけで、彼女の沈黙は彼女一人のものになっていた。隣にいる、と言った言葉は、まだ俺の内側だけにあった。', 'b2490'],
  ['b2490', '悠太', '隣にいる、と', 'b2491'],
  ['b2491', '悠太', '言いましたけど', 'b2492'],
  ['b2492', '悠太', 'バックヤードへ', 'b2493'],
  ['b2493', '悠太', '行ったら、', 'b2494'],
  ['b2494', '悠太', 'ただの', 'b2495'],
  ['b2495', '悠太', '黙りです', 'b2496'],
  ['b2496', '美咲', '見張らなくて', 'b2497', { face: 'sad', char: true }],
  ['b2497', '美咲', 'いいよ', 'b2498', { face: 'sad', char: true }],
  ['b2498', '美咲', '隣にいると', 'b2499', { face: 'sad', char: true }],
  ['b2499', '美咲', '言われたら、', 'b2500', { face: 'sad', char: true }],
  ['b2500', '美咲', '言わなきゃって', 'b2501', { face: 'sad', char: true }],
  ['b2501', '美咲', '思う', 'b2502', { face: 'sad', char: true }],
  ['b2502', '悠太', '見張りじゃ', 'b2503'],
  ['b2503', '悠太', 'ありません', 'b2504'],
  ['b2504', '悠太', '仕事を、', 'b2505'],
  ['b2505', '悠太', '隣でします', 'b2506'],
  ['b2506', '悠太', '言わなくて', 'b2507'],
  ['b2507', '悠太', 'いい夜も、', 'b2508'],
  ['b2508', '悠太', 'あります', 'b2509'],
  ['b2509', '美咲', 'じゃあ、', 'b2510', { face: 'smile', char: true }],
  ['b2510', '美咲', '品出し', 'b2511', { face: 'smile', char: true }],
  ['b2511', '美咲', '手伝って', 'b2512', { face: 'smile', char: true }],
  ['b2512', '美咲', '二人分、', 'b2513', { face: 'smile', char: true }],
  ['b2513', '美咲', '働こう', 'b2514', { face: 'smile', char: true }],
];

// 前提：選択肢 b67 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'b67');
const expectedChoice = [
  { text: '美咲に、傘のことを聞いてみる', jump: 'b68', set: { ask: 1 } },
  { text: '何も聞かず、夜勤を続ける', jump: 'b70', set: { ask: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`b67 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'b628');
if (!tail || tail.name !== '美咲' || tail.text !== '熱いの、二人分' || tail.jump !== 'b72') {
  throw new Error(`b628 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b72').slice().sort().join(',') !== 'b1413,b628') {
  throw new Error(`b72 predecessors mismatch: ${JSON.stringify(predsOf('b72'))}`);
}
// 新規ID帯：b2488 が美咲編末尾、b2489 以降は未使用
if (!g.scenes.find(x => x.id === 'b2488')) throw new Error('b2488 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2489) throw new Error(`unexpected id >= b2489: ${n.id}`);
}
// 前提：選択直前の待つ約束と軸、ask=0 経路の内心の決意とコーヒー、
// ask=1 経路の待つ言葉、下流 ask=0 回顧、既存の選び直し軸
const checks = [
  ['b1855', '美咲さんの「全部」は'],
  ['b1869', '今、聞かれたら'],
  ['b1870', '泣いちゃうかも'],
  ['b1874', '黙るなら、'],
  ['b1875', 'そばにいて'],
  ['b1876', '待ちます'],
  ['b1877', '言いたくなったら'],
  ['b1878', '言っていい？'],
  ['b1879', 'いつでも、'],
  ['b1880', '聞きます'],
  ['b1883', '聞くことも、黙ることも、美咲さんの沈黙を守るための手だった'],
  ['b70', '（聞くな、俺。'],
  ['b544', '今夜はそれでいい。'],
  ['b733', '先輩の沈黙を、'],
  ['b1215', '守る夜だ）'],
  ['b71', '悠太くん。……'],
  ['b1138', 'コーヒー、'],
  ['b838', '入れるね。'],
  ['b68', '……ごめん。'],
  ['b543', '今は、まだ'],
  ['b1414', '話せない。'],
  ['b69', '分かりました。'],
  ['b760', '話せる時で、'],
  ['b1218', 'いいですよ。'],
  ['b536', '俺、ここに'],
  ['b1413', 'いますから'],
  ['b1569', '何も聞かずに'],
  ['b1571', '沈黙を、守って'],
  ['b1573', 'だから今、自分の'],
  ['b1574', '言葉で言える。'],
  ['b1697', '沈黙を、'],
  ['b1698', '守ってくれた。'],
  ['b1733', '沈黙を守って'],
  ['b1735', '今日は自分の'],
  ['b1736', '言葉で言えたよ。'],
  ['b2142', 'あの夜の聞き方を今夜言える証明にせず'],
  ['b2137', '沈黙を貸さず'],
  ['b2462', '見たことを聞き出すことにも見なかったことにもしない'],
  ['b2364', '待つ姿から目を逸らすものにもしない'],
  ['b1854', '美咲さんを一人にしないための手だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['コーヒーを二つ並べ', '品出しの台車', 'バックヤードへ向かいかけ', '台車を止めた', '彼女一人のものになっていた', '俺の内側だけにあった', '隣にいる、と', '言いましたけど', '台車を押してバックヤードへ', '行ったら、', '黙りです', '見張らなくて', 'いいよ', '隣にいると', '言われたら、', '言わなきゃって', '見張りじゃありません', '仕事を、', '隣でします', '言わなくていい夜', 'いい夜も、', '品出し', '手伝って', '二人分、', '働こう', '何も聞かずに夜勤を続けること', '彼女一人に背負わせる', '言い出す時を見張る', '沈黙が彼女の今夜のまま', '一人に背負わせることにも見張りにもしない', '台車をレジの横へ寄せ', '隣で品出しを始めた', 'カップをレジの端に置き', '小さく笑った']) {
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
  const hits = { b2489: new Set(), b628: new Set(), b72: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},ask=${f.ask || 0},s2=${f.s2 || 0},seek=${f.seek || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b628.size === 0 || ![...before.hits.b628].every(s => s.includes('ask=0'))) {
  throw new Error(`b628 states before mismatch: ${[...before.hits.b628]}`);
}
const b72askBefore = new Set([...before.hits.b72].map(c => c.split(',')[1]));
if (!b72askBefore.has('ask=0') || !b72askBefore.has('ask=1')) {
  throw new Error(`b72 states before mismatch: ${[...before.hits.b72]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b628').jump = 'b2489';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2514', name: '', text: '何も聞かずに夜勤を続けることを、彼女の沈黙を彼女一人に背負わせることでも、彼女が言い出す時を見張ることでもなく、彼女が自分の言葉で「言いたくなったら」と言える隣を俺の「守る夜だ」で済ませず、「沈黙を守ってくれた」と後で読まれる手にもされず、沈黙が彼女の今夜のままであるよう、何も聞かないことを一人に背負わせることにも見張りにもしないための手だった。台車をレジの横へ寄せ、俺は彼女の隣で品出しを始めた。美咲さんはカップをレジの端に置き、小さく笑った。', jump: 'b72' });

// 変更後の検証：新規場面は ask=0 のみ、b72 は両経路、両ED到達
const after = explore();
if (after.hits.b2489.size !== before.hits.b628.size || ![...after.hits.b2489].every(s => s.includes('ask=0'))) {
  throw new Error(`b2489 states mismatch: ${[...after.hits.b2489]} vs b628 before ${[...before.hits.b628]}`);
}
const b72askAfter = new Set([...after.hits.b72].map(c => c.split(',')[1]));
if (!b72askAfter.has('ask=0') || !b72askAfter.has('ask=1')) {
  throw new Error(`b72 merge mismatch: ${[...after.hits.b72]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b72').slice().sort().join(',') !== 'b1413,b2514') {
  throw new Error(`b72 predecessors after edit mismatch: ${JSON.stringify(predsOf('b72'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b2489-b2514 (${SCENE.length + 1} nodes), b628->b2489, merge b72; b628 states=${before.hits.b628.size}, b2489 states=${after.hits.b2489.size}, ends=${[...after.endsReached].join(',')}`);
