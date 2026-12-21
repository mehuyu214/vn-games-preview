// W2 質的改善：凛編 選択肢 c91「廊下で真壁を追い、探りをかわす」
// （guard=1）経路の、答え合わせにせず真壁へ聞く約束への履行欠落解消。
// 探りをかわすことを守る側の証明にも探られたことの隠蔽にもしない
// 選び直し c2636-c2657 を guard=1 経路だけに挿入し、合流 c98 へ接続
// 診断（2026-12-22 05:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ラン候補の凛 c126（close=0 経路「熱いコーヒーを淹れて
// 起こす」）を先に照合した。close=0 経路には c2619-c2635 の履行
// （起こすかどうかは凛が決め、止める合図は彼女が出し、隣で数値を
// 読む）があり、close=1 経路にも c2436-c2471 の履行（30分を延ばしも
// 早めもせず誤差なく起こす）があり、下流回顧 c1284-c1288／
// c1377-c1382／c1449-c1456 の「起きていられた。支えられていたの」は
// 経路上の行為で根拠が示されていたため、c126 に軸の重ならない弱さは
// 確認できなかった。次点の凛 c91 guard=1 経路を照合した。選択直前の
// c2315 で地の文は真壁がどこまで知っているか確かめれば安心できるが
// それは彼女の「同じこと」を知る量の答え合わせにすることになると
// 警告し、悠太は「追うなら、答え合わせにせず真壁へ聞きます」
// （c2340-c2342）と約束し、凛は「どちらも、私の同じことね。逃げじゃ
// ないんだね」と受けて c2355「真壁が知っているかどうかで再実験を
// 進めるかどうかを決めないための手だった」で c91 へ進む。ところが
// guard=1 経路では悠太が「その照合、全研究室一斉なんですか」
// （c296-c695）と照合の範囲を聞き、真壁は「ああ、今年から厳しく
// なってね」と答えて「君、いい目をしているね、助手くん」と逆に
// 探り、悠太は内心で「探るつもりが、こっちが探られてる、完全に出し
// 抜かれてる」（c94-c845）と呟き、真壁の「凛さんをよろしく頼むよ、
// 助手くん。本気で頼む、彼女は大事な人材だ」（c95-c1208）の後、
// そのまま夕方の c98 へ直行していた。「答え合わせにせず真壁へ
// 聞きます」の履行——聞いたことが凛の前で答え合わせにならず、
// 今日の進め方が彼女の言葉で言われること——も、真壁の「よろしく
// 頼む」への答え——追うことが頼まれた守る側の役目として閉じられて
// いないこと——も描かれていなかった。悠太は研究室へ戻って報告する
// 場面すらなく、探られたことも頼まれたことも凛の前で言い直されて
// いないままだった。guard=0 経路には支えることを世話の代わりにも
// 見張りにもしない履行（c2537-c2566）があるのに対し、guard=1 経路は
// 範囲の質問と内心の呟きと真壁の託しのみで、探りをかわすことが何を
// することなのかも示されないままだった。下流の guard=1 回顧
// （c1262-c1268「あの日、廊下で真壁先生を追った。探りを、かわした。
// 守る側に回った」、c1355-c1362「守る側に、回ってくれた」、
// c1423-c1431「探りを、かわしてくれた。守る側に、回ってくれた。
// 今は二人で、守れるの」）は探りをかわして守る側に回ったことを
// 言える根拠にするが、経路上の根拠は真壁の「よろしく頼む」のみで、
// 探りをかわした行為も、守る側に回ったことが凛の言葉で受け取られた
// 根拠もないままだった。既存の選び直しとの切り分け：選択直前の
// c2355 が知る量の答え合わせにせず圧を見ないことにもしない判断の
// 軸、guard=0 経路の c2566 が支えることを世話の代わりにも見張りに
// もしない軸、下流の c2012 が守れたことを今夜の居場所の正解にしない
// 軸、c2126 が勝ちを俺の分け前にしない軸であるのに対し、ここでは
// 「廊下で真壁を追い、探りをかわすこと」の中身そのもの——探りを
// かわすことを、真壁の「彼女は大事な人材だ」で俺が守る側に回った
// 証明として閉じることでも、「完全に出し抜かれてる」と探られたこと
// を隠す敗北として閉じることでもなく、今日の進め方が凛の言葉で
// 言われるよう言い直すこと——という探りをかわすことの帰属の軸が
// 別であることを現行テキストで確認して対象にした（新規フレーズは
// 凛編に未使用、「彼女は大事な人材だ」「完全に出し抜かれてる」
// 「凛さんをよろしく頼む」「探りを、かわした。守る側に回った」
// 「全研究室一斉」は経路上の発話と下流回顧への意図的な回収として
// 再使用する）。対応：guard=1 経路の末尾 c1208 の jump を c98 から
// 新規場面へ付け替え、guard=1 経路だけに挿入した（c91 の選択肢自体
// は不変。guard=0 経路は c2566 から従来どおり c98 へ合流）。新規
// 場面では一斉だと言いかけて答え合わせにしたと気づいた悠太が言い
// 直しにかかるが、凛は「一斉で、安心したの」と小さく衝突する。
// 悠太は「探られました。真壁先生によろしくと頼まれました」と探ら
// れたことと頼まれたことを隠さず口にし、凛は「頼まれたから、
// 守るの」と本音を口にする。悠太は「頼まれたからじゃありません。
// 進め方は、凛さんの言葉で聞かせてください」と向き合い方を選び
// 直し、凛は「次の検体から。順番は、変えないわ。報告は、それで
// 十分よ」と今日の進め方を自分の言葉で言って受ける。地の文「廊下で
// 真壁を追い、探りをかわすことを、真壁の『彼女は大事な人材だ』で
// 俺が守る側に回った証明にせず、『完全に出し抜かれてる』と探られた
// ことを隠す敗北にもせず、彼女が自分の言葉で『次の検体から。順番は、
// 変えないわ』と言える今日の進め方が真壁の『凛さんをよろしく頼む』
// で決められず、『探りを、かわした。守る側に回った』と後で読まれる
// 手にもされず、聞いたことが答え合わせにならないままであるよう、
// 探りをかわすことを守る側の証明にも探られたことの隠蔽にもしない
// ための手だった。凛は画面へ向き直り、次の検体を指した」で c98 へ
// 接続した。c98 の夕方は今日の進め方を彼女の言葉で受け直した日の
// 続きとして、下流回顧の「探りを、かわした」は真壁の託しではなく
// 進め方を彼女の言葉に残した行為として地続きになった。選択肢・
// フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c1208 へ到達する
// 状態が guard=1 のみ・c98 へ到達する状態が guard 0/1 であること、
// 変更後に新規場面へ到達する状態が guard=1 のみ・c98 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2636', '', '「彼女は大事な人材だ」——真壁先生はそう言った。研究室に戻ると、凛さんは画面から顔を上げた。俺は「全研究室一斉だそうです」と言いかけた。だがそれは、知る量の答え合わせだった。探られたことも、頼まれたことも、まだ何も言えていなかった。', 'c2637'],
  ['c2637', '悠太', '一斉だそう、と', 'c2638'],
  ['c2638', '悠太', '言いかけて', 'c2639'],
  ['c2639', '悠太', 'ました', 'c2640'],
  ['c2640', '凛', '一斉で、安心', 'c2641', { face: 'serious', char: true }],
  ['c2641', '凛', 'したの', 'c2642', { face: 'serious', char: true }],
  ['c2642', '悠太', '探られました', 'c2643'],
  ['c2643', '悠太', '真壁先生に', 'c2644'],
  ['c2644', '悠太', 'よろしくと', 'c2645'],
  ['c2645', '悠太', '頼まれました', 'c2646'],
  ['c2646', '凛', '頼まれたから', 'c2647', { face: 'serious', char: true }],
  ['c2647', '凛', '守るの', 'c2648', { face: 'serious', char: true }],
  ['c2648', '悠太', '頼まれたからじゃ', 'c2649'],
  ['c2649', '悠太', 'ありません', 'c2650'],
  ['c2650', '悠太', '進め方は、', 'c2651'],
  ['c2651', '悠太', '凛さんの', 'c2652'],
  ['c2652', '悠太', '言葉で', 'c2653'],
  ['c2653', '悠太', '聞かせてください', 'c2654'],
  ['c2654', '凛', '次の検体から', 'c2655', { face: 'smile', char: true }],
  ['c2655', '凛', '順番は、', 'c2656', { face: 'smile', char: true }],
  ['c2656', '凛', '変えないわ', 'c2657', { face: 'smile', char: true }],
  ['c2657', '凛', '報告は、それで', 'c2658', { face: 'smile', char: true }],
];

// 前提：選択肢 c91 の分岐と set、guard=1 経路の末尾 c1208
const choiceNode = g.scenes.find(x => x.id === 'c91');
const expectedChoice = [
  { text: '廊下で真壁を追い、探りをかわす', jump: 'c92', set: { guard: 1 } },
  { text: '研究室に残り、凛の作業を支える', jump: 'c96', set: { guard: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c91 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'c1208');
if (!tail || tail.name !== '真壁' || tail.text !== 'な人材だ。' || tail.jump !== 'c98') {
  throw new Error(`c1208 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c98').slice().sort().join(',') !== 'c1208,c2566') {
  throw new Error(`c98 predecessors mismatch: ${JSON.stringify(predsOf('c98'))}`);
}
if (predsOf('c1208').join(',') !== 'c729') {
  throw new Error(`c1208 predecessors mismatch: ${JSON.stringify(predsOf('c1208'))}`);
}
// 新規ID帯：c2635 が凛編末尾、c2636 以降は未使用
if (!g.scenes.find(x => x.id === 'c2635')) throw new Error('c2635 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2636) throw new Error(`unexpected id >= c2636: ${n.id}`);
}
// 前提：選択直前の警告と答え合わせにしない約束、guard=1 経路の質問・
// 内心・真壁の託し、guard=0 経路の受け直し、下流 guard=1 回顧、
// 既存の軸
const checks = [
  ['c2315', '彼女の「同じこと」を真壁の知る量の答え合わせにすることになる'],
  ['c2341', '答え合わせにせず'],
  ['c2342', '真壁へ聞きます'],
  ['c2355', '真壁が知っているかどうかで再実験を進めるかどうかを決めない'],
  ['c296', 'その照合、全研究'],
  ['c695', '室一斉なんですか。'],
  ['c94', '探るつもりが、'],
  ['c489', 'てる、完全に出し'],
  ['c845', '抜かれてる）'],
  ['c95', '凛さんをよろしく'],
  ['c331', '本気で頼む、'],
  ['c729', '彼女は大事'],
  ['c1208', 'な人材だ。'],
  ['c2566', '支えることを世話の代わりにも見張りにもしない'],
  ['c1264', '探りを、かわした'],
  ['c1265', '守る側に回った'],
  ['c1427', 'かわしてくれた。'],
  ['c1431', '守れるの。'],
  ['c2012', '今夜の俺の居場所の正解に変えてしまう'],
  ['c2126', '俺の分け前でもあるのだと言えば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件（意図的な回収は除く）
for (const ph of ['一斉だそう', '言いかけて', '画面から顔を上げた', '何も言えていなかった', '一斉で、安心', '探られました', 'よろしくと', '頼まれました', '頼まれたから', '頼まれたからじゃ', '進め方は、', '次の検体から', '順番は、', '変えないわ', '報告は、それで', '守る側に回った証明', '探られたことを隠す', '隠蔽', '答え合わせにならないまま', '次の検体を指した', '探りをかわすことを守る側の証明にも']) {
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
  const hits = { c2636: new Set(), c1208: new Set(), c98: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`guard=${f.guard || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (![...before.hits.c1208].every(s => s === 'guard=1') || before.hits.c1208.size === 0) {
  throw new Error(`c1208 states before mismatch: ${[...before.hits.c1208]}`);
}
if (!before.hits.c98.has('guard=0') || !before.hits.c98.has('guard=1')) {
  throw new Error(`c98 states before mismatch: ${[...before.hits.c98]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1208').jump = 'c2636';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2658', name: '凛', text: '十分よ', jump: 'c2659', face: 'smile', char: true });
g.scenes.push({ id: 'c2659', name: '', text: '廊下で真壁を追い、探りをかわすことを、真壁の「彼女は大事な人材だ」で俺が守る側に回った証明にせず、「完全に出し抜かれてる」と探られたことを隠す敗北にもせず、彼女が自分の言葉で「次の検体から。順番は、変えないわ」と言える今日の進め方が真壁の「凛さんをよろしく頼む」で決められず、「探りを、かわした。守る側に回った」と後で読まれる手にもされず、聞いたことが答え合わせにならないままであるよう、探りをかわすことを守る側の証明にも探られたことの隠蔽にもしないための手だった。凛は画面へ向き直り、次の検体を指した。', jump: 'c98' });

// 変更後の検証：新規場面は guard=1 のみ、c98 は両経路、両ED到達
const after = explore();
if (![...after.hits.c2636].every(s => s === 'guard=1') || after.hits.c2636.size === 0) {
  throw new Error(`c2636 states mismatch: ${[...after.hits.c2636]}`);
}
if (!after.hits.c98.has('guard=0') || !after.hits.c98.has('guard=1')) {
  throw new Error(`c98 merge mismatch: ${[...after.hits.c98]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c98').slice().sort().join(',') !== 'c2566,c2659') {
  throw new Error(`c98 predecessors after edit mismatch: ${JSON.stringify(predsOf('c98'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c2636-c2659 (${SCENE.length + 2} nodes), c1208->c2636, merge c98; ends=${[...after.endsReached].join(',')}`);
