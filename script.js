const CHARACTERS = [
    {
        id: 'zhangliang', name: '張良', tag: '漢初謀聖・腹黑儒雅',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#d9e8f5" stroke="#2c5aa0" stroke-width="4"/><rect x="30" y="12" width="40" height="16" rx="4" fill="#2c3e50"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><circle cx="40" cy="48" r="3" fill="#333"/><circle cx="60" cy="48" r="3" fill="#333"/><path d="M43 62 Q50 68 57 62" stroke="#333" stroke-width="2.5" fill="none"/><path d="M25 88 Q50 70 75 88" fill="#3498db"/></svg>',
        hitQuotes: ["運籌帷幄之中，這對棋子早在我算計之內！", "（搖羽扇）哎呀，不小心又被我猜中了，承讓承讓～", "黃石公傳我的《太公兵法》，連翻棋都能用上！"],
        missQuotes: ["咳咳……此乃誘敵之計，故意翻錯給你們看的！", "這棋盤風水有異，容我再掐指一算……"],
        tauntQuotes: ["范老先生，年紀大了記不住位置就直說嘛！", "陳平啊，你這招該不會又是從我這偷學的吧？"]
    },
    {
        id: 'xiaohe', name: '蕭何', tag: '大漢丞相・精打細算',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#e8f5e9" stroke="#2e7d32" stroke-width="4"/><path d="M28 28 L72 28 L65 14 L35 14 Z" fill="#5d4037"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><path d="M35 44 L44 46 M65 44 L56 46" stroke="#333" stroke-width="2.5"/><circle cx="40" cy="50" r="3" fill="#333"/><circle cx="60" cy="50" r="3" fill="#333"/><path d="M44 63 L56 63" stroke="#333" stroke-width="2.5"/><path d="M25 88 Q50 70 75 88" fill="#2e7d32"/></svg>',
        hitQuotes: ["帳本記得很清楚，這兩隻棋子的戶口都在這！", "成也蕭何，翻中也蕭何！這分我先收進國庫了！", "後方糧草充足，我的記憶力也是滿格！"],
        missQuotes: ["奇怪，庫存帳目怎麼跟剛才對不上？誰偷換了？", "最近幫漢王算軍餉算太晚，眼睛有點花……"],
        tauntQuotes: ["各位翻棋省點力氣，國庫可沒多餘獎金發喔！", "韓信！你別光顧著點兵，記清楚棋子位置啊！"]
    },
    {
        id: 'fanzeng', name: '范增', tag: '西楚亞父・暴躁老頭',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#ffebee" stroke="#c62828" stroke-width="4"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><path d="M33 42 L45 47 M67 42 L55 47" stroke="#333" stroke-width="3"/><circle cx="40" cy="50" r="3" fill="#333"/><circle cx="60" cy="50" r="3" fill="#333"/><path d="M42 64 Q50 58 58 64" stroke="#333" stroke-width="2.5" fill="none"/><path d="M38 68 L50 84 L62 68" fill="#eee"/><path d="M25 88 Q50 70 75 88" fill="#b71c1c"/></svg>',
        hitQuotes: ["哼！老夫眼還沒花！這對棋子老夫早就盯上了！", "豎子不足與謀！看老夫如何一舉拿下這對！", "霸王你看好了，這才叫真正的記憶力！"],
        missQuotes: ["氣煞老夫！是誰在背後偷偷移動棋子？！", "可惡！鴻門宴沒殺成劉邦，連翻個棋也敢跟我作對！"],
        tauntQuotes: ["張良小兒，少在那邊裝神弄鬼，換老夫了！", "哼，你們這群年輕人，記性還不如我七十歲老頭！"]
    },
    {
        id: 'chenping', name: '陳平', tag: '六出奇計・帥氣機靈',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#f3e5f5" stroke="#6a1b9a" stroke-width="4"/><path d="M30 25 Q50 10 70 25" fill="#4a148c"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><circle cx="40" cy="48" r="3" fill="#333"/><path d="M56 48 Q60 45 64 48" stroke="#333" stroke-width="2.5" fill="none"/><path d="M42 60 Q50 67 58 59" stroke="#333" stroke-width="2.5" fill="none"/><path d="M25 88 Q50 70 75 88" fill="#8e24aa"/></svg>',
        hitQuotes: ["哈哈，我這招『反間計』連棋子都騙過來了！", "六出奇計第一計：隨便一猜就中，氣死你們！", "顏值高就是有好處，連棋子都主動配對！"],
        missQuotes: ["哎呀，這叫『離間計』，故意讓它們分開的！", "失手失手，剛才在想晚上吃什麼，沒專心看～"],
        tauntQuotes: ["亞父別生氣，氣壞身子等下又要摔玉斗囉！", "這局勢這麼明顯，閉著眼睛都能配對吧？"]
    },
    {
        id: 'hanxin', name: '韓信', tag: '兵仙戰神・自信爆棚',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#fff3e0" stroke="#ef6c00" stroke-width="4"/><polygon points="50,10 35,28 65,28" fill="#d84315"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><circle cx="40" cy="49" r="3" fill="#333"/><circle cx="60" cy="49" r="3" fill="#333"/><path d="M43 61 Q50 66 57 61" stroke="#333" stroke-width="2.5" fill="none"/><path d="M25 88 Q50 70 75 88" fill="#e65100"/></svg>',
        hitQuotes: ["棋子多多益善！全場位置我早就背下來了！", "背水一戰，果然一翻即中！誰能擋我？", "點兵如點棋，一隻都逃不出我的手掌心！"],
        missQuotes: ["兵法有云：勝敗乃兵家常事……下一手必中！", "這兩隻棋子不聽軍令，居然敢躲錯地方！"],
        tauntQuotes: ["你們慢慢想，等我出手就是清場的時候了！", "就算讓我先讓你們三對，我照樣能贏！"]
    },
    {
        id: 'yuji', name: '虞姬', tag: '絕代佳人・優雅吐槽',
        svg: '<svg viewBox="0 0 100 100" class="avatar-svg"><circle cx="50" cy="50" r="46" fill="#fce4ec" stroke="#d81b60" stroke-width="4"/><circle cx="30" cy="30" r="10" fill="#222"/><circle cx="70" cy="30" r="10" fill="#222"/><circle cx="50" cy="52" r="26" fill="#ffe0bd"/><circle cx="40" cy="50" r="3" fill="#333"/><circle cx="60" cy="50" r="3" fill="#333"/><path d="M45 62 Q50 66 55 62" stroke="#d81b60" stroke-width="2.5" fill="none"/><path d="M25 88 Q50 70 75 88" fill="#ec407a"/></svg>',
        hitQuotes: ["輕輕一翻便成雙成對，真讓人心情愉快呢～", "劍舞我都練得熟了，區區記憶棋難不倒我！", "看來今天幸運女神站在本姑娘這邊喔！"],
        missQuotes: ["哎呀，人家只是想看看這隻棋長什麼樣子嘛～", "不算不算，剛才頭髮遮住眼睛沒看清楚！"],
        tauntQuotes: ["各位大男人連個棋子都記不住，真讓人失望呢～", "亞父別總板著臉，笑一笑記憶力會變好喔！"]
    }
];

const SINGLE_SET = [
    { name: '帥', type: 'king', color: 'red' }, { name: '仕', type: 'advisor', color: 'red' }, { name: '仕', type: 'advisor', color: 'red' },
    { name: '相', type: 'elephant', color: 'red' }, { name: '相', type: 'elephant', color: 'red' },
    { name: '傌', type: 'horse', color: 'red' }, { name: '傌', type: 'horse', color: 'red' },
    { name: '俥', type: 'rook', color: 'red' }, { name: '俥', type: 'rook', color: 'red' },
    { name: '炮', type: 'cannon', color: 'red' }, { name: '炮', type: 'cannon', color: 'red' },
    { name: '兵', type: 'pawn', color: 'red' }, { name: '兵', type: 'pawn', color: 'red' }, { name: '兵', type: 'pawn', color: 'red' }, { name: '兵', type: 'pawn', color: 'red' }, { name: '兵', type: 'pawn', color: 'red' },
    { name: '將', type: 'king', color: 'black' }, { name: '士', type: 'advisor', color: 'black' }, { name: '士', type: 'advisor', color: 'black' },
    { name: '象', type: 'elephant', color: 'black' }, { name: '象', type: 'elephant', color: 'black' },
    { name: '馬', type: 'horse', color: 'black' }, { name: '馬', type: 'horse', color: 'black' },
    { name: '車', type: 'rook', color: 'black' }, { name: '車', type: 'rook', color: 'black' },
    { name: '包', type: 'cannon', color: 'black' }, { name: '包', type: 'cannon', color: 'black' },
    { name: '卒', type: 'pawn', color: 'black' }, { name: '卒', type: 'pawn', color: 'black' }, { name: '卒', type: 'pawn', color: 'black' }, { name: '卒', type: 'pawn', color: 'black' }, { name: '卒', type: 'pawn', color: 'black' }
];
let cards = [];
let flippedIndices = [];
let matchedCount = 0;
let lockBoard = false;

let playerCount = 2;
let selectedCharIndices = new Array(0, 2, 1, 3);
let matchRule = 'exact';
let boardSize = 64;
let currentPlayer = 1;
let scores = [];
let timerInterval = null;
let seconds = 0;

const boardEl = document.getElementById('game-board');
const playerCountSelect = document.getElementById('player-count');

function renderCharacterSelectors() {
    playerCount = parseInt(playerCountSelect.value);
    const container = document.getElementById('player-selectors');
    container.innerHTML = '';

    for (let p = 0; p < playerCount; p++) {
        const char = CHARACTERS[selectedCharIndices[p]];
        const card = document.createElement('div');
        card.className = 'player-card';
        card.innerHTML = `<div class="p-label">玩家 ${p + 1} (點擊換人)</div>${char.svg}<div class="char-name">${char.name}</div><div class="char-tag">${char.tag}</div>`;
        card.addEventListener('click', () => {
            let nextIdx = (selectedCharIndices[p] + 1) % CHARACTERS.length;
            while (selectedCharIndices.slice(0, playerCount).includes(nextIdx) && playerCount < CHARACTERS.length) {
                nextIdx = (nextIdx + 1) % CHARACTERS.length;
            }
            selectedCharIndices[p] = nextIdx;
            renderCharacterSelectors();
        });
        container.appendChild(card);
    }
}

playerCountSelect.addEventListener('change', renderCharacterSelectors);
renderCharacterSelectors();

function showBanter(playerIdx, type) {
    const char = CHARACTERS[selectedCharIndices[playerIdx - 1]];
    let pool = type === 'hit' ? char.hitQuotes : (type === 'miss' ? char.missQuotes : char.tauntQuotes);
    const text = pool[Math.floor(Math.random() * pool.length)];
    const stage = document.getElementById('banter-stage');
    document.getElementById('banter-avatar').innerHTML = char.svg;
    document.getElementById('banter-speaker').textContent = `【玩家 ${playerIdx}・${char.name}】`;
    document.getElementById('banter-text').textContent = text;
    stage.classList.remove('pop-anim');
    void stage.offsetWidth;
    stage.classList.add('pop-anim');
}

document.getElementById('start-btn').addEventListener('click', () => {
    playerCount = parseInt(playerCountSelect.value);
    matchRule = document.getElementById('match-rule').value;
    boardSize = parseInt(document.getElementById('board-size').value);

    const setsNeeded = boardSize / 32;
    cards = [];
    for (let i = 0; i < setsNeeded; i++) {
        cards = cards.concat(JSON.parse(JSON.stringify(SINGLE_SET)));
    }
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    initGameUI();
});

function initGameUI() {
    document.getElementById('setup-panel').classList.add('hidden');
    document.getElementById('status-bar').classList.remove('hidden');
    document.getElementById('banter-stage').classList.remove('hidden');

    flippedIndices = [];
    matchedCount = 0;
    currentPlayer = 1;
    scores = new Array(playerCount + 1).fill(0);
    seconds = 0;
    lockBoard = false;

    const isSolo = (playerCount === 1);
    document.getElementById('solo-stats').classList.toggle('hidden', !isSolo);
    document.getElementById('multi-stats').classList.toggle('hidden', isSolo);
    if (!isSolo) renderScoresUI();

    const firstChar = CHARACTERS[selectedCharIndices[0]];
    document.getElementById('banter-avatar').innerHTML = firstChar.svg;
    document.getElementById('banter-speaker').textContent = `【玩家 1・${firstChar.name}】`;
    document.getElementById('banter-text').textContent = isSolo ? "今日便在此閉關修煉記憶之術，看看能創下幾秒紀錄！" : "棋盤已備好，諸位請亮招吧！這局我贏定了！";

    clearInterval(timerInterval);
    if (isSolo) {
        document.getElementById('timer').textContent = '0';
        timerInterval = setInterval(() => {
            seconds++;
            document.getElementById('timer').textContent = seconds;
        }, 1000);
    }

    boardEl.className = boardSize === 64 ? 'board-64' : 'board-128';
    boardEl.innerHTML = '';
    cards.forEach((card, index) => {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.innerHTML = `<div class="tile-inner"><div class="tile-front"></div><div class="tile-back ${card.color}-piece">${card.name}</div></div>`;
        tile.addEventListener('click', () => handleFlip(index));
        boardEl.appendChild(tile);
    });
}

function handleFlip(index) {
    if (lockBoard || flippedIndices.includes(index)) return;
    const tile = boardEl.children[index];
    if (tile.classList.contains('matched')) return;

    tile.classList.add('flipped');
    flippedIndices.push(index);

    if (flippedIndices.length === 2) {
        lockBoard = true;
        checkMatch();
    }
}

function checkMatch() {
    const [idx1, idx2] = flippedIndices;
    const c1 = cards[idx1];
    const c2 = cards[idx2];
    const isMatch = (matchRule === 'exact') ? (c1.type === c2.type && c1.color === c2.color) : (c1.type === c2.type);

    setTimeout(() => {
        const t1 = boardEl.children[idx1];
        const t2 = boardEl.children[idx2];

        if (isMatch) {
            t1.classList.add('matched');
            t2.classList.add('matched');
            matchedCount += 2;
            scores[currentPlayer]++;
            showBanter(currentPlayer, 'hit');
            if (playerCount > 1) renderScoresUI();
            if (matchedCount === boardSize) endGame();
        } else {
            t1.classList.remove('flipped');
            t2.classList.remove('flipped');
            if (playerCount === 1) {
                showBanter(1, 'miss');
            } else {
                const nextPlayer = (currentPlayer % playerCount) + 1;
                showBanter(Math.random() < 0.5 ? currentPlayer : nextPlayer, Math.random() < 0.5 ? 'miss' : 'taunt');
                currentPlayer = nextPlayer;
                renderScoresUI();
            }
        }
        flippedIndices = [];
        lockBoard = false;
    }, 750);
}

function renderScoresUI() {
    const container = document.getElementById('multi-stats');
    let html = '';
    for (let p = 1; p <= playerCount; p++) {
        const char = CHARACTERS[selectedCharIndices[p - 1]];
        const activeClass = (p === currentPlayer) ? 'active-turn' : '';
        html += `<span class="player-badge ${activeClass}">${char.svg} ${char.name}: ${scores[p]}</span>`;
    }
    container.innerHTML = html;
}

function getMemoryTitle(sec) {
    if (sec <= 50) return '⚡ 記憶神人';
    if (sec <= 100) return '🧠 記憶達人';
    if (sec <= 300) return '👍 過目不忘';
    if (sec <= 600) return '🙂 記憶普通人';
    if (sec < 1200) return '🐢 健忘散步者';
    return '🐟 金魚 (善忘)';
}

function endGame() {
    clearInterval(timerInterval);
    setTimeout(() => {
        if (playerCount === 1) {
            const title = getMemoryTitle(seconds);
            const char = CHARACTERS[selectedCharIndices[0]];
            const name = prompt(`🎉 恭喜【${char.name}】過關！\n總耗時：${seconds} 秒\n獲得稱號：【${title}】\n\n請輸入大名登上排行榜：`, char.name);
            if (name) saveScore(name, seconds, title, boardSize, matchRule);
        } else {
            let maxScore = -1, winners = [], summary = '🏆 楚漢對決結束！最終戰績：\n\n';
            for (let p = 1; p <= playerCount; p++) {
                const char = CHARACTERS[selectedCharIndices[p - 1]];
                summary += `玩家 ${p}（${char.name}）：${scores[p]} 對\n`;
                if (scores[p] > maxScore) { maxScore = scores[p]; winners = [char.name]; }
                else if (scores[p] === maxScore) { winners.push(char.name); }
            }
            summary += `\n👑 獲勝謀士：${winners.join(' & ')}！`;
            alert(summary);
        }
        resetToMenu();
    }, 350);
}

function saveScore(name, time, title, size, rule) {
    const records = JSON.parse(localStorage.getItem('chessMemoryRanks') || '[]');
    const ruleText = rule === 'exact' ? '同色同子' : '不限色同子';
    records.push({ name, time, title, size, ruleText });
    records.sort((a, b) => a.time - b.time);
    localStorage.setItem('chessMemoryRanks', JSON.stringify(records.slice(0, 10)));
    renderLeaderboard();
}

function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    const records = JSON.parse(localStorage.getItem('chessMemoryRanks') || '[]');
    if (records.length === 0) {
        list.innerHTML = '<li>尚無紀錄，快來挑戰 1 人修煉模式吧！</li>';
        return;
    }
    list.innerHTML = records.map((r, i) => `<li><span>#${i+1} <b>${r.name}</b> (${r.size}棋/${r.ruleText})</span> <span>${r.time}秒 - <b>${r.title}</b></span></li>`).join('');
}

function resetToMenu() {
    clearInterval(timerInterval);
    document.getElementById('setup-panel').classList.remove('hidden');
    document.getElementById('status-bar').classList.add('hidden');
    document.getElementById('banter-stage').classList.add('hidden');
    boardEl.innerHTML = '';
}

document.getElementById('quit-btn').addEventListener('click', resetToMenu);
renderLeaderboard();
