// W2 質的改善：凛編 選択肢 c49「俺も、夜の再実験を手伝います」
// （join=1）経路の矛盾解消。凛「ありがとう、悠太、心強いわ」
// c843 の直後に、照合を全部代わりにやれば役に立てると
// 手伝い方を取り違える気持ちと、私の照合を代わりにやらないで
// という小さな衝突と、手伝うことを彼女の照合を取ることにも
// 記録を雑にすることにもしない選び直し c2391-c2435 を挿入し、
// 翌朝 c61 へ接続する
// 診断（2026-12-20 08:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランで現在場面の選び直しが無い ED 直前場面は全て
// 揃ったため、別の切り口として全作品の選択肢の分岐先を
// 決定的チェーンで計測した。その結果、凛編の3選択肢
// （c49／c126／c160）だけが「片方の分岐先チェーンがもう片方の
// 分岐先ノードを含む」構造で、特に c49 は矛盾が露骨だった。
// 選択肢 c49 で「俺も、夜の再実験を手伝います」（join=1）を
// 選ぶと、悠太「俺も手伝います。再実験、二人で終わらせましょう」
// （c50-c52）、凛「……再現性の高い、いい返事ね。ありがとう、
// 悠太、心強いわ」（c53-c843）の直後に、もう一方の選択肢の
// 場面である悠太「今夜は帰ります。……明日、ちゃんと考えます
// から、凛さん、待ってて」（c54-c530）、凛「正解よ。近づかない
// のが一番安全。賢い選択だわ、悠太、偉いわ」（c55-c840）が
// そのまま流れ、「手伝う」と言った直後に「帰ります」と言う
// 矛盾した接続になっていた。さらに c58「帰り際、俺は生データの
// 束をめくった」と c60「悠太、帰るなら早くしなさい」も帰宅前提
// で、join=1 経路では成立しない。一方 c61「翌朝……いい顔で
// 徹夜したみたいだね」は徹夜前提で、join=1 経路の合流点として
// 自然である。既存の選び直しとの切り分け：選択直前の c1605 が
// 「手伝うことも、帰ることも、凛さんを一人で戦わせないための
// 手だった」という一人で戦わせない軸、c2011 が頼る重さを
// 消さない軸、c2235 が責任を彼女の名前のままにする軸であるのに
// 対し、ここでは残ることを決めた後の手伝い方そのもの——照合を
// 代わりにやることでも、速く終わらせるための雑な記録でもなく、
// 正確な記録を彼女の照合の隣に置くこと——という手伝い方の軸が
// 別であることを現行テキストで確認して対象にした
// （「残ることにした夜」「凛さんの分まで」「全部終わらせれば」
// 「私の照合を、」「代わりにやらないで」「全部やれば、」
// 「役に立てる」「気がしたんです」「私の仕事を」「取ることは、」
// 「正確に取ります」「凛さんの進め方で」「あなたの仕事よ」
// 「記録を取りながら」「記録の手が、止まった」「この字、教授だ」
// 「気づいてたんだ」「手が止まってるわ」「教授の書き込みが、」
// 「記録を続けて」「朝、教授に聞くわ」「照合を代わりにやる
// ことも」「記録を雑にすることも」「照合を俺の仕事にせず」
// 「記録を急ぐものにもせず」「正確な記録が彼女の照合の隣に
// 並ぶよう」「正確な記録の積み重ねで明けていった」は凛編に
// 未使用。「誤差は、許さないの」は c1251 の彼女の言葉の起源
// として意図的に置き、丸い字の走り書きの発見は c58 と排他経路の
// 同一ビートを join 経路向けに置き直した）。対応：c843 の jump を
// c54 から新規場面へ付け替え、join=1 経路だけを差し替えた
// （join=0 経路 c54-c60 は無変更で従来どおり c61 へ合流）。
// 新規場面では悠太が「照合、俺が全部やります。凛さんは、少し
// 休んでください」と手伝い方を取り違えるが、凛は「私の照合を、
// 代わりにやらないで」と小さく衝突する。悠太は「全部やれば、
// 役に立てる気がしたんです」と気持ちを認め、凛は「役に立つ
// ことと、私の仕事を取ることは、違うわ」と本音を口にする。
// 悠太は「記録は、正確に取ります。照合は、凛さんの進め方で」と
// 向き合い方を選び直し、凛は「誤差は、許さないの。記録は、
// あなたの仕事よ」と受ける。記録を取りながら生データの束で
// 高峰教授の走り書きを発見し（c58 の発見ビートを join 経路でも
// 成立させる）、凛「……今は、記録を続けて。朝、教授に聞くわ」
// を経て、地の文「照合を代わりにやることも、速く終わらせようと
// 記録を雑にすることも、彼女が自分の言葉で『誤差は、許さない
// の』と言える照合を俺の仕事にせず、『全部やれば役に立てる』と
// 記録を急ぐものにもせず、正確な記録が彼女の照合の隣に並ぶ
// よう、手伝うことを彼女の照合を取ることにも記録を雑にする
// ことにもしないための手だった。夜は、正確な記録の積み重ねで
// 明けていった」で c61「翌朝」へ接続した。c62 の「昨夜見た
// 走り書き」も両経路で地続きになった。選択肢・フラグ・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に挿入点 c843 へ
// 到達する状態が join=1 のみであること、変更後に c54 へ到達する
// 状態が join=0 のみ・c61 へ両経路が到達すること・両ED到達を
// 検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2391', '', '残ることにした夜、培養器の低い唸りの中で、俺は照合表を手に取った。凛さんの分まで全部終わらせれば、彼女は少し休める。それが、手伝うことだと思っていた。だが照合を代わりにやれば、それは彼女の仕事を取ることになる。速く終わらせようと記録を雑にすれば、正確さは失われる。どちらも、彼女が自分の言葉で照合を進める手ではなかった。', 'c2392'],
  ['c2392', '悠太', '照合、俺が', 'c2393'],
  ['c2393', '悠太', '全部やります', 'c2394'],
  ['c2394', '悠太', '凛さんは、', 'c2395'],
  ['c2395', '悠太', '少し休んで', 'c2396'],
  ['c2396', '悠太', 'ください', 'c2397'],
  ['c2397', '凛', '私の照合を、', 'c2398'],
  ['c2398', '凛', '代わりに', 'c2399'],
  ['c2399', '凛', 'やらないで', 'c2400'],
  ['c2400', '悠太', '全部やれば、', 'c2401'],
  ['c2401', '悠太', '役に立てる', 'c2402'],
  ['c2402', '悠太', '気がしたんです', 'c2403'],
  ['c2403', '凛', '役に立つ', 'c2404'],
  ['c2404', '凛', 'ことと、', 'c2405'],
  ['c2405', '凛', '私の仕事を', 'c2406'],
  ['c2406', '凛', '取ることは、', 'c2407'],
  ['c2407', '凛', '違うわ', 'c2408'],
  ['c2408', '悠太', '記録は、', 'c2409'],
  ['c2409', '悠太', '正確に', 'c2410'],
  ['c2410', '悠太', '取ります。', 'c2411'],
  ['c2411', '悠太', '照合は、', 'c2412'],
  ['c2412', '悠太', '凛さんの', 'c2413'],
  ['c2413', '悠太', '進め方で', 'c2414'],
  ['c2414', '凛', '誤差は、', 'c2415'],
  ['c2415', '凛', '許さないの。', 'c2416'],
  ['c2416', '凛', '記録は、', 'c2417'],
  ['c2417', '凛', 'あなたの', 'c2418'],
  ['c2418', '凛', '仕事よ', 'c2419'],
  ['c2419', '', '記録を取りながら生データの束をめくると、余白に丸い字の走り書きがあった。『ここ、もう一回』『焦るな』——見覚えのある、高峰教授の字だった。書き込みの日付は、貼り間違いの起きた夜より後。教授は、その時点で何かに気づいていたことになる。記録の手が、止まった。', 'c2420'],
  ['c2420', '悠太', '（この字、', 'c2421'],
  ['c2421', '悠太', '教授だ。', 'c2422'],
  ['c2422', '悠太', 'いつから、', 'c2423'],
  ['c2423', '悠太', '気づいて', 'c2424'],
  ['c2424', '悠太', 'たんだ）', 'c2425'],
  ['c2425', '凛', '悠太、手が', 'c2426'],
  ['c2426', '凛', '止まってるわ', 'c2427'],
  ['c2427', '悠太', '教授の', 'c2428'],
  ['c2428', '悠太', '書き込みが、', 'c2429'],
  ['c2429', '悠太', 'ありました', 'c2430'],
  ['c2430', '凛', '……今は、', 'c2431'],
  ['c2431', '凛', '記録を', 'c2432'],
  ['c2432', '凛', '続けて。', 'c2433'],
  ['c2433', '凛', '朝、教授に', 'c2434'],
  ['c2434', '凛', '聞くわ', 'c2435'],
];

// 前提：選択肢 c49 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'c49');
const expectedChoice = [
  { text: '「俺も、夜の再実験を手伝います」', jump: 'c50', set: { join: 1 } },
  { text: '「今夜は帰ります。明日考えます」', jump: 'c54', set: { join: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c49 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'c843');
if (!anchor || anchor.name !== '凛' || anchor.text !== '、心強いわ。' || anchor.jump !== 'c54') {
  throw new Error(`c843 mismatch: ${JSON.stringify(anchor)}`);
}
const goHome = g.scenes.find(x => x.id === 'c54');
if (!goHome || goHome.name !== '悠太' || goHome.text !== '今夜は帰ります。') {
  throw new Error(`c54 mismatch: ${JSON.stringify(goHome)}`);
}
const morning = g.scenes.find(x => x.id === 'c61');
if (!morning || !(morning.text || '').startsWith('翌朝。')) {
  throw new Error(`c61 mismatch: ${JSON.stringify(morning)}`);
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
if (predsOf('c54').join(',') !== 'c49,c843') {
  throw new Error(`c54 predecessors mismatch: ${JSON.stringify(predsOf('c54'))}`);
}
if (predsOf('c843').join(',') !== 'c485') {
  throw new Error(`c843 predecessors mismatch: ${JSON.stringify(predsOf('c843'))}`);
}
if (predsOf('c61').join(',') !== 'c635') {
  throw new Error(`c61 predecessors mismatch: ${JSON.stringify(predsOf('c61'))}`);
}
// 新規ID帯：c2390 が凛編末尾、c2391 以降は未使用
if (!g.scenes.find(x => x.id === 'c2390')) throw new Error('c2390 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2391) throw new Error(`unexpected id >= c2391: ${n.id}`);
}
// 前提：矛盾の実体、既存の選び直し軸、彼女の言葉、合流先の地の文
const checks = [
  ['c50', '俺も手伝います。'],
  ['c55', '正解よ。'],
  ['c58', '帰り際、俺は生データの束をめくった'],
  ['c60', '悠太、帰るなら'],
  ['c61', '昨夜の緊迫感'],
  ['c857', 'いい顔で徹夜'],
  ['c62', '昨夜見た走り書き'],
  ['c1605', '凛さんを一人で戦わせないための手だった'],
  ['c2011', '頼る重さを消さないための手だった'],
  ['c2235', '責任を彼女の名前のままにしておくための手だった'],
  ['c1251', '誤差は、'],
  ['c1252', '許さないの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件（「誤差は、」
// 「許さないの」は c1251-c1252 の彼女の言葉の起源として置くため
// 対象外。丸い字・走り書き・『ここ、もう一回』『焦るな』・
// 高峰教授の字・貼り間違いの起きた夜より後は c58 の発見ビートを
// 排他経路向けに置き直すため対象外）
for (const ph of ['残ることにした夜', '培養器の低い唸りの中で、俺は照合表を手に取った', '凛さんの分まで', '全部終わらせれば', '彼女は少し休める', '彼女の仕事を取ることになる', '記録を雑にすれば', '正確さは失われる', '照合、俺が', '全部やります', '少し休んで', '私の照合を、', '代わりにやらないで', '全部やれば、', '役に立てる', '気がしたんです', '役に立つ', '私の仕事を', '取ることは、', '正確に取ります', '凛さんの進め方で', 'あなたの仕事よ', '記録を取りながら', '記録の手が、止まった', 'この字、教授だ', '気づいてたんだ', '手が止まってるわ', '教授の書き込みが、', '記録を続けて', '朝、教授に聞くわ', '照合を代わりにやることも', '記録を雑にすることも', '照合を俺の仕事にせず', '記録を急ぐものにもせず', '正確な記録が彼女の照合の隣に並ぶよう', '手伝うことを彼女の照合を取ることにも記録を雑にすることにもしないための手だった', '正確な記録の積み重ねで明けていった']) {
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
  const hits = { c843: new Set(), c54: new Set(), c61: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0},join=${f.join || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (!before.hits.c843.size) throw new Error('anchor c843 unreachable');
for (const c of before.hits.c843) {
  if (!c.endsWith('join=1')) throw new Error(`non-join combo reached anchor: ${c}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c843').jump = 'c2391';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2435', name: '', text: '照合を代わりにやることも、速く終わらせようと記録を雑にすることも、彼女が自分の言葉で「誤差は、許さないの」と言える照合を俺の仕事にせず、「全部やれば役に立てる」と記録を急ぐものにもせず、正確な記録が彼女の照合の隣に並ぶよう、手伝うことを彼女の照合を取ることにも記録を雑にすることにもしないための手だった。夜は、正確な記録の積み重ねで明けていった。', jump: 'c61' });

// 変更後の検証：c54 は join=0 のみ、c61 は両経路、両ED到達
const after = explore();
if (!after.hits.c54.size) throw new Error('c54 unreachable after edit');
for (const c of after.hits.c54) {
  if (!c.endsWith('join=0')) throw new Error(`join combo still reaches c54: ${c}`);
}
const c61joins = new Set([...after.hits.c61].map(c => c.split(',')[1]));
if (!c61joins.has('join=0') || !c61joins.has('join=1')) {
  throw new Error(`c61 merge mismatch: ${[...after.hits.c61]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c54').join(',') !== 'c49') {
  throw new Error(`c54 predecessors after edit mismatch: ${JSON.stringify(predsOf('c54'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted c2391-c2435 (${SCENE.length + 1} nodes), anchor combos=${[...before.hits.c843].join(' ')}, c54 combos=${[...after.hits.c54].join(' ')}`);
