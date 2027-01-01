(() => {
  "use strict";

  const makeRow = (id, name, kana, romaji, sounds, description, stage = "basic", repeat = 2) => ({
    id, name, stage, repeat, description,
    items: kana.map((character, index) => ({ kana: character, romaji: romaji[index], sound: sounds[index] }))
  });

  const basicRows = [
    makeRow("a", "あ행", ["あ", "い", "う", "え", "お"], ["a", "i", "u", "e", "o"], ["아", "이", "우", "에", "오"], "기본 모음 글자예요."),
    makeRow("ka", "か행", ["か", "き", "く", "け", "こ"], ["ka", "ki", "ku", "ke", "ko"], ["카", "키", "쿠", "케", "코"], "k 소리로 시작하는 글자예요."),
    makeRow("sa", "さ행", ["さ", "し", "す", "せ", "そ"], ["sa", "shi", "su", "se", "so"], ["사", "시", "스", "세", "소"], "し는 ‘시’에 가까운 소리예요."),
    makeRow("ta", "た행", ["た", "ち", "つ", "て", "と"], ["ta", "chi", "tsu", "te", "to"], ["타", "치", "츠", "테", "토"], "ち와 つ의 소리에 주의해요."),
    makeRow("na", "な행", ["な", "に", "ぬ", "ね", "の"], ["na", "ni", "nu", "ne", "no"], ["나", "니", "누", "네", "노"], "n 소리로 시작하는 글자예요."),
    makeRow("ha", "は행", ["は", "ひ", "ふ", "へ", "ほ"], ["ha", "hi", "fu", "he", "ho"], ["하", "히", "후", "헤", "호"], "ふ는 입술을 가볍게 모아 내는 소리예요."),
    makeRow("ma", "ま행", ["ま", "み", "む", "め", "も"], ["ma", "mi", "mu", "me", "mo"], ["마", "미", "무", "메", "모"], "m 소리로 시작하는 글자예요."),
    makeRow("ya", "や행", ["や", "ゆ", "よ"], ["ya", "yu", "yo"], ["야", "유", "요"], "や, ゆ, よ 세 글자예요."),
    makeRow("ra", "ら행", ["ら", "り", "る", "れ", "ろ"], ["ra", "ri", "ru", "re", "ro"], ["라", "리", "루", "레", "로"], "혀끝을 가볍게 튕기는 r 소리예요."),
    makeRow("wa", "わ행", ["わ", "を"], ["wa", "o"], ["와", "오"], "を는 주로 조사로 쓰이며 ‘오’로 읽어요."),
    makeRow("n", "ん", ["ん"], ["n"], ["응/ㄴ"], "다른 글자 뒤에서 코로 울리는 소리를 내요.", "basic", 1)
  ];

  const advancedRows = [
    makeRow("ga", "が행", ["が", "ぎ", "ぐ", "げ", "ご"], ["ga", "gi", "gu", "ge", "go"], ["가", "기", "구", "게", "고"], "か행에 탁점이 붙어 소리가 바뀌어요.", "advanced"),
    makeRow("za", "ざ행", ["ざ", "じ", "ず", "ぜ", "ぞ"], ["za", "ji", "zu", "ze", "zo"], ["자", "지", "즈", "제", "조"], "さ행에 탁점이 붙은 글자예요.", "advanced"),
    makeRow("da", "だ행", ["だ", "ぢ", "づ", "で", "ど"], ["da", "ji", "zu", "de", "do"], ["다", "지", "즈", "데", "도"], "ぢ와 づ는 주로 단어 안에서 만나요.", "advanced"),
    makeRow("ba", "ば행", ["ば", "び", "ぶ", "べ", "ぼ"], ["ba", "bi", "bu", "be", "bo"], ["바", "비", "부", "베", "보"], "は행에 탁점이 붙은 글자예요.", "advanced"),
    makeRow("pa", "ぱ행", ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"], ["pa", "pi", "pu", "pe", "po"], ["파", "피", "푸", "페", "포"], "は행에 동그란 표시가 붙은 글자예요.", "advanced"),
    makeRow("kya", "きゃ행", ["きゃ", "きゅ", "きょ"], ["kya", "kyu", "kyo"], ["캬", "큐", "쿄"], "き와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("sha", "しゃ행", ["しゃ", "しゅ", "しょ"], ["sha", "shu", "sho"], ["샤", "슈", "쇼"], "し와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("cha", "ちゃ행", ["ちゃ", "ちゅ", "ちょ"], ["cha", "chu", "cho"], ["차", "추", "초"], "ち와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("nya", "にゃ행", ["にゃ", "にゅ", "にょ"], ["nya", "nyu", "nyo"], ["냐", "뉴", "뇨"], "に와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("hya", "ひゃ행", ["ひゃ", "ひゅ", "ひょ"], ["hya", "hyu", "hyo"], ["햐", "휴", "효"], "ひ와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("mya", "みゃ행", ["みゃ", "みゅ", "みょ"], ["mya", "myu", "myo"], ["먀", "뮤", "묘"], "み와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("rya", "りゃ행", ["りゃ", "りゅ", "りょ"], ["rya", "ryu", "ryo"], ["랴", "류", "료"], "り와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("gya", "ぎゃ행", ["ぎゃ", "ぎゅ", "ぎょ"], ["gya", "gyu", "gyo"], ["갸", "규", "교"], "ぎ와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("ja", "じゃ행", ["じゃ", "じゅ", "じょ"], ["ja", "ju", "jo"], ["자", "주", "조"], "じ와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("bya", "びゃ행", ["びゃ", "びゅ", "びょ"], ["bya", "byu", "byo"], ["뱌", "뷰", "뵤"], "び와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("pya", "ぴゃ행", ["ぴゃ", "ぴゅ", "ぴょ"], ["pya", "pyu", "pyo"], ["퍄", "퓨", "표"], "ぴ와 작은 ゃ, ゅ, ょ를 이어 읽어요.", "advanced"),
    makeRow("small-tsu", "작은 っ", ["っ"], ["small tsu"], ["촉음"], "뒤에 오는 자음을 잠깐 막았다가 이어 읽어요.", "advanced")
  ];

  const rows = [...basicRows, ...advancedRows];
  advancedRows.find(row => row.id === "small-tsu").items[0].audioText = "きって";
  const STORAGE_KEY = "hiraganaRowsProgressV2";
  const categoryList = document.getElementById("categoryList");
  const learnPanel = document.getElementById("learnPanel");
  const quizPanel = document.getElementById("quizPanel");
  const tabs = [...document.querySelectorAll(".mode-tab")];
  let selectedRow = rows[0];
  let currentMode = "learn";
  let challenge = null;
  let soundContext = null;
  let progress = loadProgress();

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const cleaned = {};
      for (const row of rows) {
        const value = saved[row.id];
        cleaned[row.id] = value === true ? { visible: true, listening: true } : {
          visible: value?.visible === true,
          listening: value?.listening === true
        };
      }
      return cleaned;
    } catch { return Object.fromEntries(rows.map(row => [row.id, { visible: false, listening: false }])); }
  }
  function saveProgress() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {} }
  function text(id, value) { document.getElementById(id).textContent = value; }
  function rowDone(row) { return progress[row.id]?.visible && progress[row.id]?.listening; }
  function isUnlocked(row) {
    const index = rows.indexOf(row);
    if (index === 0) return true;
    const previousRow = rows[index - 1];
    return Boolean(progress[previousRow.id]?.visible || progress[previousRow.id]?.listening);
  }
  function activeBasicDone() { return basicRows.every(rowDone); }

  function renderProgress() {
    const complete = rows.filter(rowDone).length;
    text("progressText", `${complete} / ${rows.length}행 완료`);
    document.getElementById("progressFill").style.width = `${complete / rows.length * 100}%`;
    text("progressDetail", activeBasicDone() && complete < rows.length
      ? "기본 50음이 끝났어요. 이제 탁점과 작은 글자를 배워요."
      : complete === rows.length ? "모든 글자를 익혔어요. 훌륭해요!" : "각 행에서 문제를 하나 완료하면 다음 행이 열려요. 두 종류를 모두 풀면 완료로 기록돼요.");
  }

  function renderCategories() {
    categoryList.replaceChildren();
    for (const [stageName, stageRows] of [["기본 50음", basicRows], ["다음 단계 · 탁점과 작은 글자", advancedRows]]) {
      const heading = document.createElement("p");
      heading.className = "category-group-title";
      heading.textContent = stageName;
      categoryList.append(heading);
      stageRows.forEach(row => {
        const unlocked = isUnlocked(row);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category-button" + (selectedRow.id === row.id ? " is-active" : "") + (!unlocked ? " is-locked" : "");
        button.disabled = !unlocked;
        const icon = document.createElement("span"); icon.className = "category-icon"; icon.textContent = unlocked ? row.items[0].kana : "🔒";
        const name = document.createElement("span");
        const title = document.createElement("span"); title.className = "category-name"; title.textContent = row.name;
        const meta = document.createElement("span"); meta.className = "category-meta";
        meta.textContent = rowDone(row) ? "완료" : unlocked
          ? `${progress[row.id].visible ? "글자 문제 완료" : "글자 문제"} · ${progress[row.id].listening ? "듣기 완료" : "듣기"}`
          : "앞 행을 먼저 완료해요";
        name.append(title, meta);
        const count = document.createElement("span"); count.className = "category-count"; count.textContent = rowDone(row) ? "✓" : `${row.items.length * row.repeat}문제`;
        button.append(icon, name, count);
        button.addEventListener("click", () => { if (!unlocked) return; selectedRow = row; challenge = null; render(); });
        categoryList.append(button);
      });
    }
  }

  function preferredJapaneseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices().filter(voice => /^ja(?:-|$)/i.test(String(voice.lang || "").replace(/_/g, "-")));
    const female = /female|woman|女性|女|kyoko|haruka|nanami|ayumi|sakura|aoi|mizuki|yukari|misaki/i;
    const male = /male|man|男性|男|ichiro|keita|otoya/i;
    const natural = /natural|neural|premium|enhanced|online|google|microsoft/i;
    const score = voice => {
      const name = String(voice.name || "");
      const lang = String(voice.lang || "").replace(/_/g, "-").toLowerCase();
      return (lang === "ja-jp" ? 100 : 0) + (natural.test(name) ? 25 : 0) + (female.test(name) ? 18 : 0) - (male.test(name) ? 12 : 0) + (voice.localService ? 0 : 3);
    };
    return voices.sort((a, b) => score(b) - score(a))[0] || null;
  }

  function speak(kana) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(kana);
    utterance.lang = "ja-JP";
    utterance.rate = 0.9;
    utterance.pitch = 1;
    const voice = preferredJapaneseVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function playFeedback(correct) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!soundContext || soundContext.state === "closed") soundContext = new AudioContextClass();
      if (soundContext.state === "suspended") soundContext.resume();
      const notes = correct ? [784, 1046] : [330, 220];
      notes.forEach((frequency, index) => {
        const oscillator = soundContext.createOscillator();
        const gain = soundContext.createGain();
        const start = soundContext.currentTime + index * (correct ? 0.085 : 0.12);
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(correct ? 0.11 : 0.08, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
        oscillator.connect(gain); gain.connect(soundContext.destination);
        oscillator.start(start); oscillator.stop(start + 0.18);
      });
    } catch {}
  }

  function renderLearn() {
    learnPanel.replaceChildren();
    const list = document.createElement("div"); list.className = "phrase-list";
    selectedRow.items.forEach(item => {
      const card = document.createElement("article"); card.className = "phrase-card";
      const kana = document.createElement("strong"); kana.className = "phrase-jp"; kana.lang = "ja"; kana.textContent = item.kana;
      const reading = document.createElement("span"); reading.className = "phrase-reading"; reading.textContent = item.romaji;
      const sound = document.createElement("span"); sound.className = "phrase-ko"; sound.textContent = item.sound;
      const note = document.createElement("p"); note.className = "phrase-note"; note.textContent = `${selectedRow.name}의 글자예요. ${selectedRow.description}`;
      const audio = document.createElement("button"); audio.type = "button"; audio.className = "speak-button"; audio.textContent = "🔊"; audio.setAttribute("aria-label", `${item.kana} 소리 듣기`);
      audio.addEventListener("click", event => { event.stopPropagation(); speak(item.audioText || item.kana); });
      card.addEventListener("click", () => speak(item.audioText || item.kana));
      card.append(kana, reading, sound, note, audio); list.append(card);
    });
    learnPanel.append(list);
  }

  function shuffled(list) {
    const result = list.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function startQuiz() {
    const items = selectedRow.items.flatMap(item => Array.from({ length: selectedRow.repeat }, (_, repeatIndex) => ({ ...item, repeatIndex })));
    challenge = { items: shuffled(items), index: 0, score: 0, answered: false, complete: false, chosen: "", options: [], optionHistory: {} };
    if (currentMode === "listen") speak(challenge.items[0].audioText || challenge.items[0].kana);
    renderQuiz();
  }

  function optionsFor(item) {
    const pool = rows.filter(row => selectedRow.stage === "advanced" || row.stage === "basic").flatMap(row => row.items);
    const sameKana = pool.filter(candidate => candidate.kana !== item.kana);
    const sameSound = pool.filter(candidate => candidate.sound !== item.sound);
    const distractorPool = currentMode === "visible" ? sameSound : sameKana;
    const byAnswer = new Map(distractorPool.map(candidate => [currentMode === "visible" ? candidate.sound : candidate.kana, candidate]));
    const candidates = [...byAnswer.values()];
    const combinations = [];
    for (let first = 0; first < candidates.length; first += 1) {
      for (let second = first + 1; second < candidates.length; second += 1) {
        for (let third = second + 1; third < candidates.length; third += 1) combinations.push([candidates[first], candidates[second], candidates[third]]);
      }
    }
    const previous = challenge.optionHistory[item.kana] || [];
    const signature = list => list.map(candidate => currentMode === "visible" ? candidate.sound : candidate.kana).sort().join("|");
    const alternatives = shuffled(combinations).filter(combo => !previous.includes(signature(combo)));
    const chosen = (alternatives[0] || shuffled(combinations)[0] || []).slice(0, 3);
    const correct = currentMode === "visible" ? { ...item, answer: item.sound } : { ...item, answer: item.kana };
    const options = shuffled([correct, ...chosen.map(candidate => ({ ...candidate, answer: currentMode === "visible" ? candidate.sound : candidate.kana }))]);
    const optionSignature = signature(options);
    challenge.optionHistory[item.kana] = [...previous, optionSignature];
    return options;
  }

  function completeQuiz() {
    progress[selectedRow.id][currentMode] = true;
    saveProgress();
    renderCategories();
    renderProgress();
  }

  function renderQuiz() {
    quizPanel.replaceChildren();
    if (!challenge) {
      const box = document.createElement("div"); box.className = "empty-state";
      const heading = document.createElement("strong"); heading.textContent = currentMode === "visible" ? `${selectedRow.name} · 글자 보고 발음 고르기` : `${selectedRow.name} · 소리 듣고 글자 고르기`;
      const count = selectedRow.items.length * selectedRow.repeat;
      const description = document.createElement("p"); description.textContent = `${count}문제예요. 같은 글자가 나와도 선택지는 다르게 나와요.`;
      const start = document.createElement("button"); start.type = "button"; start.className = "primary-button"; start.textContent = "문제 시작"; start.addEventListener("click", startQuiz);
      box.append(heading, description, start); quizPanel.append(box); return;
    }
    if (challenge.complete) {
      const result = document.createElement("div"); result.className = "quiz-result";
      const icon = document.createElement("div"); icon.className = "result-icon"; icon.textContent = challenge.score === challenge.items.length ? "🌸" : "📖";
      const heading = document.createElement("h3"); heading.textContent = "문제를 다 풀었어요!";
      const score = document.createElement("p"); score.textContent = `${challenge.items.length}문제 중 ${challenge.score}문제를 맞혔어요. 정답을 확인하며 한 번 더 익혀 봐요.`;
      const again = document.createElement("button"); again.type = "button"; again.className = "primary-button"; again.textContent = "다시 도전"; again.addEventListener("click", startQuiz);
      result.append(icon, heading, score, again); quizPanel.append(result); return;
    }
    const item = challenge.items[challenge.index];
    if (!challenge.options.length) challenge.options = optionsFor(item);
    const box = document.createElement("div"); box.className = "quiz-card";
    const topline = document.createElement("div"); topline.className = "quiz-topline";
    const left = document.createElement("span"); left.textContent = selectedRow.name;
    const right = document.createElement("span"); right.textContent = `${challenge.index + 1} / ${challenge.items.length}`;
    topline.append(left, right);
    const prompt = document.createElement("p"); prompt.className = "quiz-prompt";
    const question = document.createElement("h3"); question.className = "quiz-question";
    const instruction = document.createElement("p"); instruction.className = "quiz-instruction";
    const replay = document.createElement("button"); replay.type = "button"; replay.className = "replay-button"; replay.textContent = "🔊 소리 다시 듣기"; replay.hidden = currentMode !== "listen";
    replay.addEventListener("click", () => speak(item.audioText || item.kana));
    if (currentMode === "visible") {
      prompt.textContent = "이 히라가나의 발음은 무엇인가요?";
      question.textContent = item.kana;
      question.lang = "ja";
      instruction.textContent = "알맞은 한국어 발음을 골라 주세요.";
    } else {
      prompt.textContent = item.audioText ? "음성에서 작은 っ가 들어간 부분을 골라요." : "이 소리에 해당하는 글자는 무엇인가요?";
      question.textContent = "소리를 듣고 골라 보세요.";
      instruction.textContent = item.audioText ? "단어 안에서 잠깐 멈추는 작은 글자를 찾아요." : "음성을 듣고 알맞은 히라가나를 골라 주세요.";
      if (!challenge.answered && challenge.index === 0) replay.hidden = false;
    }
    const choices = document.createElement("div"); choices.className = "choice-list";
    challenge.options.forEach(option => {
      const button = document.createElement("button"); button.type = "button"; button.className = "choice-button";
      button.textContent = option.answer;
      if (currentMode === "listen") button.lang = "ja";
      if (challenge.answered) {
        button.disabled = true;
        if (option.answer === itemAnswer(item)) button.classList.add("is-correct");
        if (option.answer === challenge.chosen && option.answer !== itemAnswer(item)) button.classList.add("is-wrong");
      }
      button.addEventListener("click", () => {
        if (challenge.answered) return;
        challenge.answered = true;
        challenge.chosen = option.answer;
        const correct = option.answer === itemAnswer(item);
        if (correct) challenge.score += 1;
        playFeedback(correct);
        renderQuiz();
      });
      choices.append(button);
    });
    const detail = document.createElement("p"); detail.className = "answer-detail";
    detail.setAttribute("role", "status");
    detail.textContent = challenge.answered ? `정답: ${item.kana} · ${item.romaji} · ${item.sound}` : "";
    const controls = document.createElement("div"); controls.className = "quiz-controls";
    if (challenge.answered) {
      const next = document.createElement("button"); next.type = "button"; next.className = "primary-button";
      next.textContent = challenge.index === challenge.items.length - 1 ? "결과 보기" : "다음 문제 →";
      next.addEventListener("click", () => {
        if (challenge.index === challenge.items.length - 1) {
          challenge.complete = true;
          completeQuiz();
        } else {
          challenge.index += 1; challenge.answered = false; challenge.chosen = "";
          challenge.options = optionsFor(challenge.items[challenge.index]);
          if (currentMode === "listen") speak(challenge.items[challenge.index].audioText || challenge.items[challenge.index].kana);
        }
        renderQuiz();
      });
      controls.append(next);
    }
    box.append(topline, prompt, question, instruction, replay, choices, detail, controls); quizPanel.append(box);
  }

  function itemAnswer(item) { return currentMode === "visible" ? item.sound : item.kana; }

  function setMode(mode) {
    currentMode = mode;
    tabs.forEach(tab => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    learnPanel.hidden = mode !== "learn";
    quizPanel.hidden = mode === "learn";
    if (mode === "learn") renderLearn(); else renderQuiz();
  }

  function render() {
    renderCategories();
    text("categoryEyebrow", selectedRow.stage === "basic" ? `기본 50음 · ${String(basicRows.indexOf(selectedRow) + 1).padStart(2, "0")}` : `다음 단계 · ${String(advancedRows.indexOf(selectedRow) + 1).padStart(2, "0")}`);
    text("categoryTitle", selectedRow.name);
    text("categoryDescription", selectedRow.description);
    renderProgress();
    setMode(currentMode);
  }

  tabs.forEach(tab => tab.addEventListener("click", () => { challenge = null; setMode(tab.dataset.mode); }));
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  render();
})();
