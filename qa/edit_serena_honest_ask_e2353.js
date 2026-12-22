// W2 質的改善：セレナ編 選択肢 e50「正直に聞く『なぜ隠すんですか』」
// （honest=1）経路の、選択直前の「聞くなら、責めずに聞きます」への
// 履行欠落解消。聞くことを教師の資格を盾にした詰問にも言える日の
// 期限の請求にも「良い先生」の称号にもしない選び直し e2353-e2375 を
// honest=1 経路だけに挿入し、合流 e64 へ接続。
// 診断（2026-12-22 13:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（セレナ編 e50 honest=1 経路、排他22
// ノード。honest=0 経路には e2134-e2164 の選び直しあり）を照合した。
// 選択直前に悠太は「聞くなら、責めずに聞きます」（e1276-e1277）
// 「黙るなら、守るために黙ります」（e1278-e1280）「逃げません」
// （e1285）と約束し、セレナは「聞いても、黙っても、逃げないで
// くださいまし」（e1281-e1284）と受けて e1288「聞くことも、黙る
// ことも、セレナの嘘から目をそらさないための手だった」で e50 へ
// 進む。ところが honest=1 経路では悠太が「生徒に嘘をつかれたまま
// では、教えられません」（e52-e305）と教師の資格を理由にし、
// セレナが「……良い先生ですわね、本当に。困りますわ」（e53-e778）
// 「理由はあります。でも今は言えませんの」（e54-e711）と答えたのに
// 悠太は「言える日は、来るんですか？」（e55-e354）と期限まで聞き、
// セレナの「来ますわ。きっと、先生ご自身の手で」（e56-e464）へ
// 内心の戸惑い（e57-e579）だけで e64「翌週、館にスーツの男が
// 現れた」へ直行していた。「責めずに聞きます」の履行——「今は
// 言えませんの」を彼女の言葉として受け取り、聞くことが教師の資格を
// 盾にした詰問にも、言える日を約束させる期限の請求にも、「良い
// 先生」の称号を受け取る証明にもなっていないこと——は描かれず、
// 言えない間をどうそばで聞くかも画面から消えていた。下流の
// honest=1 回顧（e906-e911「あの正直さが、わたくしの嘘をほどいた
// の」、e1036-e1043、e1089-e1096）は正直さを根拠にするが、経路上の
// 根拠は聞いたことのみで、聞き方が彼女の言葉で受け取られた根拠も
// 示されないままだった。既存の選び直しとの切り分け：選択直前の
// e1288 が嘘から目をそらさない軸、honest=0 経路の e2164 が黙る
// ことを見たことを消す嘘にも配慮にもしない軸、下流回顧直前の
// e1754 が聞いたことを手柄にしない軸であるのに対し、ここでは
// 「聞く」の中身そのもの——聞くことを、教えられない教師の資格を
// 盾にした詰問にすることでも、言える日を約束させる期限の請求に
// することでも、「良い先生」の称号を受け取る証明にすることでも
// なく、言えない間もそばで聞くと選び直すこと——という聞くことの
// 帰属の軸が別であることを現行テキストで確認して対象にした
// （新規フレーズはセレナ編に未使用、「責めずに聞きます」「良い
// 先生」「今は言えませんの」「あの正直さが、わたくしの嘘をほどいた
// の」は選択直前の約束と下流回顧への意図的な回収として再使用する）。
// 対応：e579 の jump を e64 から新規場面へ付け替え、honest=1 経路
// だけに挿入した（e50 の選択肢自体は不変。honest=0 経路は e2164
// から従来どおり e64 へ合流）。新規場面では悠太が「今は言えない、
// ですね」と受け取り直し、セレナが「聞いたのに、引きますの？」と
// 小さく衝突する。悠太は聞きたいのは俺だと認め、期限まで約束
// させたら詰問だと口にする。セレナは「良い先生、と言いましたのに」
// と本音を口にし、悠太は「良い先生の称号もいりません 聞くなら、
// 責めずに 言えない間もそばで聞きます」と選び直す。セレナは
// 「それなら、待っていてね」と受け、悠太は「はい。逃げずに」と
// 返す。地の文で聞くことを詰問にも期限にも称号にもしないための手
// として e64 へ接続した。e64 の翌週のグレゴリーの場面は、言えない
// 間をそばで聞く日の続きとして、下流回顧の「あの正直さ」は資格を
// 盾にした詰問の結果ではなく言えない間もそばで聞かれた時間の根拠
// として地続きになった。選択肢・フラグ・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に e579 へ到達する
// 状態が honest=1 のみ・e64 へ到達する状態が honest 0/1 であること、
// 変更後に新規場面へ到達する状態が honest=1 のみ・e64 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2353', '', '「先生ご自身の手で」——セレナさんはそう言った。責めずに聞きます。そう言ったのは俺だった。でも俺は「教えられません」と教師の資格を盾にし、「言える日は」と期限まで聞いた。「今は言えませんの」を、まだ受け取っていなかった。', 'e2354'],
  ['e2354', '悠太', '今は言えない、', 'e2355'],
  ['e2355', '悠太', 'ですね', 'e2356'],
  ['e2356', 'セレナ', '聞いたのに、', 'e2357', { face: 'serious', char: true }],
  ['e2357', 'セレナ', '引きますの？', 'e2358', { face: 'serious', char: true }],
  ['e2358', '悠太', '聞きたいのは', 'e2359'],
  ['e2359', '悠太', '俺です', 'e2360'],
  ['e2360', '悠太', 'でも、期限まで', 'e2361'],
  ['e2361', '悠太', '約束させたら', 'e2362'],
  ['e2362', '悠太', '詰問です', 'e2363'],
  ['e2363', 'セレナ', '良い先生、と', 'e2364', { face: 'sad', char: true }],
  ['e2364', 'セレナ', '言いましたのに', 'e2365', { face: 'sad', char: true }],
  ['e2365', '悠太', '良い先生の', 'e2366'],
  ['e2366', '悠太', '称号も', 'e2367'],
  ['e2367', '悠太', 'いりません', 'e2368'],
  ['e2368', '悠太', '聞くなら、', 'e2369'],
  ['e2369', '悠太', '責めずに', 'e2370'],
  ['e2370', '悠太', '言えない間も', 'e2371'],
  ['e2371', '悠太', 'そばで聞きます', 'e2372'],
  ['e2372', 'セレナ', 'それなら、', 'e2373', { face: 'smile', char: true }],
  ['e2373', 'セレナ', '待っていてね', 'e2374', { face: 'smile', char: true }],
  ['e2374', '悠太', 'はい。逃げずに', 'e2375'],
];

const choiceNode = g.scenes.find(x => x.id === 'e50');
const expectedChoice = [
  { text: '正直に聞く「なぜ隠すんですか」', jump: 'e51', set: { love: 1, honest: 1 } },
  { text: '何も見なかったことにする', jump: 'e58', set: { honest: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`e50 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'e579');
if (!tail || tail.name !== '悠太' || tail.text !== 'だ、それは）' || tail.jump !== 'e64') {
  throw new Error(`e579 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e64').slice().sort().join(',') !== 'e2164,e579') {
  throw new Error(`e64 predecessors mismatch: ${JSON.stringify(predsOf('e64'))}`);
}
if (predsOf('e579').join(',') !== 'e326') {
  throw new Error(`e579 predecessors mismatch: ${JSON.stringify(predsOf('e579'))}`);
}
if (!g.scenes.find(x => x.id === 'e2352')) throw new Error('e2352 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2353) throw new Error(`unexpected id >= e2353: ${n.id}`);
}
const checks = [
  ['e1277', '責めずに聞きます'],
  ['e1280', '黙ります'],
  ['e1284', 'くださいまし'],
  ['e1285', '逃げません'],
  ['e1288', 'セレナの嘘から目をそらさないための手だった'],
  ['e305', '教えられません。'],
  ['e778', '困りますわ。'],
  ['e711', '言えませんの。'],
  ['e354', 'セレナさん。'],
  ['e464', '先生ご自身の手で。'],
  ['e2164', '黙ることを見たことを消す嘘にすることにも優しいと受け取られて楽になる配慮にすることにもしないための手だった'],
  ['e909', 'あの正直さが、'],
  ['e911', '嘘をほどいたの。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['今は言えない、', '引きますの', '聞きたいのは', '期限まで', '約束させたら', '詰問です', '良い先生の', '称号も', '言えない間も', 'そばで聞きます', '待っていてね', '教師の資格を盾', '言える日を約束', '詰問にも期限にも称号にもしない', '湯気の向こうで、彼女は笑った']) {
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
  const hits = { e2353: new Set(), e579: new Set(), e64: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`honest=${f.honest || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e579.size === 0 || ![...before.hits.e579].every(s => s === 'honest=1')) {
  throw new Error(`e579 states before mismatch: ${[...before.hits.e579]}`);
}
if (!before.hits.e64.has('honest=0') || !before.hits.e64.has('honest=1')) {
  throw new Error(`e64 states before mismatch: ${[...before.hits.e64]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e579').jump = 'e2353';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2375', name: '', text: 'なぜ隠すのかと聞くことを、教えられない教師の資格を盾にした詰問にも、言える日を約束させる期限の請求にも、「良い先生」の称号を受け取る証明にもせず、彼女が自分の言葉で「理由はあります。でも今は言えませんの」と言える理由が俺の聞き方の手柄にされず、「あの正直さが、わたくしの嘘をほどいたの」と後で読まれる手にもされず、言えない間もそばで聞くことが彼女の言葉で受け取られるよう、聞くことを詰問にも期限にも称号にもしないための手だった。湯気の向こうで、彼女は笑った。', jump: 'e64' });

const after = explore();
if (![...after.hits.e2353].every(s => s === 'honest=1') || after.hits.e2353.size === 0) {
  throw new Error(`e2353 states mismatch: ${[...after.hits.e2353]}`);
}
if (!after.hits.e64.has('honest=0') || !after.hits.e64.has('honest=1')) {
  throw new Error(`e64 merge mismatch: ${[...after.hits.e64]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e64').slice().sort().join(',') !== 'e2164,e2375') {
  throw new Error(`e64 predecessors after edit mismatch: ${JSON.stringify(predsOf('e64'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2353-e2375 (${SCENE.length + 1} nodes), e579->e2353, merge e64; ends=${[...after.endsReached].join(',')}`);
