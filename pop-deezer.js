(() => {
  "use strict";

  const API_TIMEOUT_MS = 10000;
  const TRACKS = {
  "facile": [
    {
      "artist": "Michael Jackson",
      "title": "Billie Jean",
      "wrong": [
        "Beat It",
        "Thriller",
        "Bad"
      ]
    },
    {
      "artist": "Lady Gaga",
      "title": "Poker Face",
      "wrong": [
        "Bad Romance",
        "Just Dance",
        "Alejandro"
      ]
    },
    {
      "artist": "Britney Spears",
      "title": "Toxic",
      "wrong": [
        "Womanizer",
        "Circus",
        "Oops!... I Did It Again"
      ]
    },
    {
      "artist": "Katy Perry",
      "title": "Roar",
      "wrong": [
        "Firework",
        "Dark Horse",
        "California Gurls"
      ]
    },
    {
      "artist": "Mark Ronson",
      "title": "Uptown Funk",
      "wrong": [
        "Locked Out of Heaven",
        "24K Magic",
        "Treasure"
      ]
    },
    {
      "artist": "Adele",
      "title": "Hello",
      "wrong": [
        "Someone Like You",
        "Easy on Me",
        "Rolling in the Deep"
      ]
    },
    {
      "artist": "The Weeknd",
      "title": "Blinding Lights",
      "wrong": [
        "Starboy",
        "Save Your Tears",
        "The Hills"
      ]
    },
    {
      "artist": "Taylor Swift",
      "title": "Shake It Off",
      "wrong": [
        "Blank Space",
        "Love Story",
        "Anti-Hero"
      ]
    },
    {
      "artist": "Shakira",
      "title": "Waka Waka (This Time for Africa)",
      "wrong": [
        "Hips Don't Lie",
        "Whenever, Wherever",
        "Loca"
      ]
    },
    {
      "artist": "Justin Bieber",
      "title": "Baby",
      "wrong": [
        "Sorry",
        "Boyfriend",
        "What Do You Mean?"
      ]
    }
  ],
  "moyen": [
    {
      "artist": "Lady Gaga",
      "title": "Bad Romance",
      "wrong": [
        "Alejandro",
        "Judas",
        "Paparazzi"
      ]
    },
    {
      "artist": "Ariana Grande",
      "title": "Thank U, Next",
      "wrong": [
        "7 Rings",
        "Positions",
        "Into You"
      ]
    },
    {
      "artist": "Miley Cyrus",
      "title": "Wrecking Ball",
      "wrong": [
        "Flowers",
        "Midnight Sky",
        "Malibu"
      ]
    },
    {
      "artist": "Sia",
      "title": "Chandelier",
      "wrong": [
        "Elastic Heart",
        "Cheap Thrills",
        "Unstoppable"
      ]
    },
    {
      "artist": "Ed Sheeran",
      "title": "Perfect",
      "wrong": [
        "Photograph",
        "Thinking Out Loud",
        "Shape of You"
      ]
    },
    {
      "artist": "Dua Lipa",
      "title": "New Rules",
      "wrong": [
        "Levitating",
        "Physical",
        "Don't Start Now"
      ]
    },
    {
      "artist": "Maroon 5",
      "title": "Payphone",
      "wrong": [
        "Sugar",
        "Memories",
        "Animals"
      ]
    },
    {
      "artist": "Rihanna",
      "title": "Rude Boy",
      "wrong": [
        "Only Girl (In the World)",
        "S&M",
        "Don't Stop the Music"
      ]
    },
    {
      "artist": "Beyoncé",
      "title": "Halo",
      "wrong": [
        "Irreplaceable",
        "XO",
        "If I Were a Boy"
      ]
    },
    {
      "artist": "Katy Perry",
      "title": "Dark Horse",
      "wrong": [
        "E.T.",
        "Wide Awake",
        "Teenage Dream"
      ]
    }
  ],
  "difficile": [
    {
      "artist": "Michael Jackson",
      "title": "Human Nature",
      "wrong": [
        "Liberian Girl",
        "Dirty Diana",
        "Stranger in Moscow"
      ]
    },
    {
      "artist": "Lady Gaga",
      "title": "Marry the Night",
      "wrong": [
        "Judas",
        "The Edge of Glory",
        "Applause"
      ]
    },
    {
      "artist": "Madonna",
      "title": "Frozen",
      "wrong": [
        "Ray of Light",
        "Secret",
        "Take a Bow"
      ]
    },
    {
      "artist": "Britney Spears",
      "title": "Overprotected",
      "wrong": [
        "Lucky",
        "Stronger",
        "Sometimes"
      ]
    },
    {
      "artist": "George Michael",
      "title": "Freedom! '90",
      "wrong": [
        "Faith",
        "Father Figure",
        "Careless Whisper"
      ]
    },
    {
      "artist": "Cyndi Lauper",
      "title": "Time After Time",
      "wrong": [
        "True Colors",
        "All Through the Night",
        "Girls Just Want to Have Fun"
      ]
    },
    {
      "artist": "Robbie Williams",
      "title": "Feel",
      "wrong": [
        "Angels",
        "Supreme",
        "Rock DJ"
      ]
    },
    {
      "artist": "Christina Aguilera",
      "title": "Beautiful",
      "wrong": [
        "Hurt",
        "Fighter",
        "Reflection"
      ]
    },
    {
      "artist": "Nelly Furtado",
      "title": "All Good Things (Come to an End)",
      "wrong": [
        "Say It Right",
        "Promiscuous",
        "Maneater"
      ]
    },
    {
      "artist": "Gwen Stefani",
      "title": "Cool",
      "wrong": [
        "Hollaback Girl",
        "Rich Girl",
        "The Sweet Escape"
      ]
    }
  ]
};
  const FALLBACK_TRACKS = {facile:[],moyen:[],difficile:[]};
  const LEVEL_LABELS = { facile: "Facile", moyen: "Moyen", difficile: "Difficile" };
  const popButton = document.querySelector('.genre-btn[data-genre="pop"]');
  const startScreen = document.getElementById("startScreen");
  if (!popButton || !startScreen) return;

  const originalContent = startScreen.querySelector(":scope > .panel-content");
  const headerActions = document.querySelector(".header-actions");
  const chooseModeButton = document.getElementById("chooseModeBtn");
  if (!originalContent || !headerActions || !chooseModeButton) return;

  const popScreen = document.createElement("section");
  popScreen.className = "pop-deezer-panel hidden";
  popScreen.setAttribute("aria-labelledby", "popDeezerTitle");
  popScreen.innerHTML = `
    <div class="pop-deezer-heading">
      <span class="badge glow">BLIND TEST PAR GENRE · Pop</span>
      <h2 id="popDeezerTitle">Blind test Pop</h2>
      <p>Choisis un niveau, écoute l’extrait Deezer et retrouve le titre parmi 4 propositions.</p>
    </div>
    <div class="pop-level-picker" role="group" aria-label="Choisir le niveau">
      <button type="button" class="difficulty-btn active" data-pop-level="facile" aria-pressed="true">Facile</button>
      <button type="button" class="difficulty-btn" data-pop-level="moyen" aria-pressed="false">Moyen</button>
      <button type="button" class="difficulty-btn" data-pop-level="difficile" aria-pressed="false">Difficile</button>
    </div>
    <div id="popPlayArea" class="pop-play-area hidden">
      <div class="game-header"><span id="popRoundBadge" class="round-badge">Question 1 / 10</span><span id="popScoreBadge" class="score-badge">Score : 0 / 100</span></div>
      <p id="popDeezerStatus" class="feedback pop-deezer-status" role="status" aria-live="polite">Recherche du morceau et de son extrait via Deezer…</p>
      <div class="pop-audio-card">
        <p class="hint-label">ÉCOUTE L’EXTRAIT</p>
        <button id="popPlayAudio" class="primary-btn pop-audio-button" type="button" disabled>Chargement de l’extrait…</button>
      </div>
      <p class="pop-answer-prompt">Quel est le titre de ce morceau ?</p>
      <div id="popChoices" class="pop-choices" role="group" aria-label="Propositions de titres et artistes"></div>
      <p id="popAnswerFeedback" class="feedback pop-answer-feedback" aria-live="polite"></p>
      <button id="popNextButton" class="primary-btn quizzmu-next-question" type="button" hidden>Question suivante →</button>
      <button id="popSkipButton" class="ghost-btn pop-skip-button" type="button">Passer</button>
    </div>
    <div id="popFinalArea" class="pop-final-area hidden" aria-live="polite">
      <span class="badge success">FIN DE PARTIE</span>
      <h3 id="popFinalTitle">Partie terminée</h3>
      <p id="popFinalScore"></p>
      <div class="qm-song-recap" id="popSongRecap" aria-label="Récapitulatif des morceaux"></div>
      <button id="popReplayButton" class="primary-btn" type="button">Rejouer ce niveau</button>
    </div>
    <p class="pop-deezer-attribution">Extraits de 30 secondes fournis par <a href="https://www.deezer.com/" target="_blank" rel="noopener noreferrer">Deezer</a>. Lecture en ligne, sans téléchargement.</p>
    <span id="popBackButtonPlaceholder" hidden></span>
    <button id="popBackToGenreButton" class="ghost-btn pop-back-button" type="button">← Retour</button>
    <audio id="popPreviewAudio" preload="none"></audio>
  `;
  startScreen.appendChild(popScreen);

  const status = popScreen.querySelector("#popDeezerStatus");
  const playArea = popScreen.querySelector("#popPlayArea");
  const finalArea = popScreen.querySelector("#popFinalArea");
  const roundBadge = popScreen.querySelector("#popRoundBadge");
  const scoreBadge = popScreen.querySelector("#popScoreBadge");
  const choices = popScreen.querySelector("#popChoices");
  const answerFeedback = popScreen.querySelector("#popAnswerFeedback");
  const nextButton = popScreen.querySelector("#popNextButton");
  const audio = popScreen.querySelector("#popPreviewAudio");
  const audioButton = popScreen.querySelector("#popPlayAudio");
  const skipButton = popScreen.querySelector("#popSkipButton");
  const levelButtons = [...popScreen.querySelectorAll("[data-pop-level]")];
  const backButton = popScreen.querySelector("#popBackToGenreButton");
  const backPlaceholder = popScreen.querySelector("#popBackButtonPlaceholder");
  let selectedLevel = "facile";
  let questions = [];
  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let requestVersion = 0;
  let currentTrack = null;
  let songResults = [];
  let lastAnswerCorrect = false;
  const quizTimer = QuizzmuTimer.create(playArea.querySelector(".game-header"), () => passQuestion(true));

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }
  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function setStatus(message, kind = "") {
    status.textContent = message;
    status.className = `feedback pop-deezer-status ${kind}`.trim();
  }
  function stopAudio() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    audioButton.textContent = "▶ Lire l’extrait";
  }
  function answerLabel(track) {
    const artist = track.artist || track.expectedArtist;
    const feature = track.featuring ? ` feat. ${track.featuring}` : "";
    return track.title;
  }

  // Same JSONP approach as the artist blind test, so Deezer works on static GitHub Pages.
  function requestJSONP(url) {
    return new Promise((resolve, reject) => {
      const callback = `quizzmuPop_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement("script");
      let finished = false;
      let timeout;
      const clean = () => {
        window.clearTimeout(timeout);
        script.remove();
        try { delete window[callback]; } catch { window[callback] = undefined; }
      };
      const fail = (message) => {
        if (finished) return;
        finished = true;
        clean();
        reject(new Error(message));
      };
      window[callback] = (payload) => {
        if (finished) return;
        finished = true;
        clean();
        if (!payload || payload.error) {
          reject(new Error("Deezer n’a pas renvoyé les données attendues."));
          return;
        }
        resolve(payload);
      };
      script.onerror = () => fail("La requête Deezer a échoué.");
      const separator = url.includes("?") ? "&" : "?";
      script.src = `${url}${separator}output=jsonp&callback=${encodeURIComponent(callback)}`;
      timeout = window.setTimeout(() => fail("La requête Deezer a expiré."), API_TIMEOUT_MS);
      document.head.appendChild(script);
    });
  }

  function titleForComparison(value) {
    return normalize(String(value || "").replace(/\s*(?:\(|\[)?(?:feat\.?|ft\.?|with)\s+.*$/i, ""));
  }
  function exactTrackMatch(track, expected) {
    if (!track?.id || !track.title || !track.artist?.name || !track.preview || !track.link) return false;
    if (titleForComparison(track.title) !== normalize(expected.title) && !(expected.title === "Uptown Funk" && titleForComparison(track.title) === "uptown funk")) return false;
    if (normalize(track.artist.name) !== normalize(expected.artist)) return false;
    if (expected.featuring) {
      const credits = [track.title, track.title_version, ...(track.contributors || []).map((person) => person?.name)]
        .filter(Boolean).map(normalize).join(" ");
      if (!credits.includes(normalize(expected.featuring))) return false;
    }
    return /^https:\/\//i.test(track.preview) && /^https:\/\//i.test(track.link);
  }

  async function getTrack(expected) {
    const query = `${expected.title} ${expected.artist}${expected.featuring ? ` ${expected.featuring}` : ""}`;
    const response = await requestJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=25`);
    const results = Array.isArray(response.data) ? response.data : [];
    const match = results.find((item) => exactTrackMatch(item, expected));
    if (!match) throw new Error(`Deezer n’a pas trouvé exactement « ${expected.title} » de ${expected.artist}.`);

    const trackResponse = await requestJSONP(`https://api.deezer.com/track/${encodeURIComponent(match.id)}`);
    const track = trackResponse.data || trackResponse;
    if (!exactTrackMatch(track, expected)) throw new Error("Le résultat Deezer ne correspond pas exactement au morceau demandé.");
    return track;
  }

  function startGame(level) {
    QuizzmuReactions.clear(answerFeedback);
    nextButton.hidden = true;
    stopAudio();
    selectedLevel = level || selectedLevel;
    levelButtons.forEach((button) => {
      const active = button.dataset.popLevel === selectedLevel;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    requestVersion += 1;
    questions = shuffle(TRACKS[selectedLevel]).map((track) => ({
      ...track,
      _fallbackIndex: 0,
      options: shuffle([track, ...track.wrong.map(title => ({title, artist: track.artist}))])
    }));
    currentIndex = 0;
    score = 0;
    songResults = [];
    lastAnswerCorrect = false;
    window.QMProgress?.reset(scoreBadge);
    answered = false;
    finalArea.classList.add("hidden");
    playArea.classList.remove("hidden");
    showQuestion();
  }

  function retryWithFallback(question, version, reason) {
    if (version !== requestVersion || answered) return false;
    const fallbackIndex = question._fallbackIndex || 0;
    const replacement = FALLBACK_TRACKS[selectedLevel][fallbackIndex];
    if (!replacement) return false;

    const distractors = shuffle(TRACKS[selectedLevel].filter((track) =>
      track.title !== replacement.title && track.artist !== replacement.artist
    )).slice(0, 3);
    questions[currentIndex] = {
      ...replacement,
      _fallbackIndex: fallbackIndex + 1,
      options: shuffle([replacement, ...distractors])
    };
    showQuestion();
    return true;
  }

  async function showQuestion() {
    const version = ++requestVersion;
    const question = questions[currentIndex];
    if (!question) return showFinal();
    answered = false;
    quizTimer.reset(true);
    currentTrack = null;
    roundBadge.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
    scoreBadge.textContent = `Score : ${score} / 100`;
    QuizzmuReactions.clear(answerFeedback);
    nextButton.hidden = true;
    answerFeedback.textContent = "";
    answerFeedback.className = "feedback pop-answer-feedback";
    const oldReveal = popScreen.querySelector(".genre-answer-reveal");
    if (oldReveal) {
      oldReveal.before(answerFeedback);
      oldReveal.remove();
    }
    stopAudio();
    audioButton.disabled = true;
    audioButton.textContent = "Chargement de l’extrait…";
    skipButton.disabled = false;
    setStatus("Recherche du morceau et de son extrait via Deezer…");

    choices.replaceChildren();
    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pop-choice";
      button.textContent = answerLabel(option);
      button.addEventListener("click", () => answer(option, button));
      choices.appendChild(button);
    });

    try {
      const track = await getTrack(question);
      if (version !== requestVersion) return;
      currentTrack = track;
      audio.src = track.preview;
      audio.load();
      audioButton.disabled = false;
      audioButton.textContent = "▶ Lire l’extrait";
      setStatus("Extrait chargé. Écoute puis choisis une réponse.", "success");
    } catch (error) {
      if (version !== requestVersion) return;
      if (retryWithFallback(question, version, error)) return;
      audioButton.disabled = true;
      audioButton.textContent = "Extrait indisponible";
      quizTimer.start();
      setStatus("Ce morceau est momentanément indisponible. Tu peux répondre ou passer.", "error");
    }
  }

  function answer(selectedOption, selectedButton) {
    if (answered) return;
    answered = true;
    quizTimer.stop();
    const question = questions[currentIndex];
    const correct = normalize(selectedOption.title) === normalize(question.title);
    stopAudio();
    lastAnswerCorrect = correct;
    if (correct) score += 10;
    window.QMProgress?.answer(scoreBadge,correct);
    selectedButton.classList.add(correct ? "correct" : "incorrect");
    choices.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
      const answerText = button.textContent;
      if (normalize(answerText) === normalize(answerLabel(question))) button.classList.add("correct");
    });
    scoreBadge.textContent = `Score : ${score} / 100`;
    answerFeedback.textContent = correct ? "Bonne réponse ! +10 points" : "Réponse incorrecte.";
    QuizzmuReactions.show(answerFeedback, correct, selectedButton);
    answerFeedback.className = `feedback pop-answer-feedback ${correct ? "success" : "error"}`;
    revealAndAdvance(question);
  }

  function passQuestion(timedOut = false) {
    if (answered) return;
    window.QMProgress?.answer(scoreBadge,false);
    answered = true;
    lastAnswerCorrect = false;
    quizTimer.stop();
    stopAudio();
    choices.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
      if (normalize(button.textContent) === normalize(answerLabel(questions[currentIndex]))) button.classList.add("correct");
    });
    answerFeedback.textContent = timedOut ? "Temps écoulé !" : "Question passée.";
    QuizzmuReactions.show(answerFeedback, false);
    answerFeedback.className = "feedback pop-answer-feedback info";
    revealAndAdvance(questions[currentIndex]);
  }

  function revealAndAdvance(question) {
    const artist = currentTrack?.artist?.name || question.artist;
    const coverUrl = currentTrack?.album?.cover_medium || currentTrack?.album?.cover_big || currentTrack?.album?.cover || "";
    songResults.push({ title: currentTrack?.title || question.title, artist, coverUrl, correct: lastAnswerCorrect });
    answerFeedback.textContent += ` Réponse : « ${currentTrack?.title || question.title} » — ${artist}${question.featuring ? ` feat. ${question.featuring}` : ""}.`;
    if (coverUrl) {
      const figure = document.createElement("figure");
      figure.className = "genre-answer-cover";
      const image = document.createElement("img");
      image.src = coverUrl;
      image.alt = `Pochette de l’album lié à ${currentTrack?.title || question.title}`;
      image.loading = "eager";
      image.decoding = "async";
      image.onerror = () => figure.remove();
      figure.appendChild(image);
      const reveal = document.createElement("div");
      reveal.className = "genre-answer-reveal";
      answerFeedback.before(reveal);
      reveal.append(answerFeedback, figure);
    }
    audioButton.disabled = true;
    skipButton.disabled = true;
    nextButton.textContent = currentIndex === questions.length - 1 ? "Voir mon score →" : "Question suivante →";
    nextButton.hidden = false;
    // Afficher le bouton dans la zone visible, même sur un petit écran.
    window.requestAnimationFrame(() => {
      if (answered && !nextButton.hidden) nextButton.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  function showFinal() {
    QuizzmuReactions.clear(answerFeedback);
    nextButton.hidden = true;
    quizTimer.stop();
    requestVersion += 1;
    stopAudio();
    playArea.classList.add("hidden");
    finalArea.classList.remove("hidden");
    popScreen.querySelector("#popFinalTitle").textContent = `Niveau ${LEVEL_LABELS[selectedLevel]} terminé`;
    popScreen.querySelector("#popFinalScore").textContent = `Ton score final : ${score} / 100 points.`;
    const recap = popScreen.querySelector("#popSongRecap");
    recap.replaceChildren(...songResults.map((item, index) => {
      const row = document.createElement("div");
      row.className = `qm-song-recap-row ${item.correct ? "is-correct" : "is-incorrect"}`;
      const image = document.createElement("img");
      image.className = "qm-song-recap-cover";
      image.alt = item.title ? `Pochette de ${item.title}` : "Pochette du morceau";
      image.loading = "lazy";
      if (item.coverUrl) image.src = item.coverUrl; else image.hidden = true;
      const copy = document.createElement("span"); copy.className = "qm-song-recap-copy";
      const title = document.createElement("strong"); title.textContent = item.title || "Morceau";
      const artistName = document.createElement("small"); artistName.textContent = item.artist || "";
      const result = document.createElement("span"); result.className = "qm-song-recap-result"; result.textContent = item.correct ? "✓" : "✕";
      copy.append(title, artistName); row.append(image, copy, result);
      row.setAttribute("aria-label", `Morceau ${index + 1} : ${item.title}, ${item.correct ? "bonne réponse" : "mauvaise réponse"}`);
      return row;
    }));
    window.QMProgress?.record(popScreen.querySelector("#popFinalScore"),"pop:qcm:"+selectedLevel,score);
  }

  function showPopScreen() {
    window.setTimeout(() => {
      originalContent.hidden = true;
      popScreen.classList.remove("hidden");
      playArea.classList.add("hidden");
      finalArea.classList.add("hidden");
      chooseModeButton.classList.add("hidden");
      backPlaceholder.before(backButton);
      headerActions.appendChild(backButton);
      backButton.classList.remove("hidden");
    }, 0);
  }

  function leavePopScreen() {
    popScreen.querySelector(".genre-setup")?.remove();
    popScreen.classList.remove("genre-config-stage");
    QuizzmuReactions.clear(answerFeedback);
    nextButton.hidden = true;
    quizTimer.stop();
    requestVersion += 1;
    stopAudio();
    popScreen.classList.add("hidden");
    originalContent.hidden = false;
    backPlaceholder.after(backButton);
    backButton.classList.add("hidden");
    chooseModeButton.classList.remove("hidden");
  }

  popButton.addEventListener("click", () => {
    showPopScreen();
    window.setTimeout(() => {
      popScreen.querySelector(".genre-setup")?.remove();
      const setup = document.createElement("div");
      setup.className = "genre-setup";
      setup.innerHTML = '<h2>Prépare ta partie</h2><p>Blind test Pop · Choisis ton niveau.</p><div class="genre-setup-field"><h3>Ton niveau</h3><div class="genre-setup-levels">'+Object.entries(LEVEL_LABELS).map(([key,label])=>'<button type="button" class="genre-setup-level '+(key==="facile"?"active":"")+'" data-pop-setup="'+key+'">'+label+'</button>').join("")+'</div></div><div class="genre-setup-field"><h3>Comment tu veux répondre ?</h3><div class="genre-setup-modes"><button type="button" class="genre-setup-mode active"><strong>🎵 QCM</strong><span>4 propositions</span></button></div></div><button type="button" class="primary-btn genre-setup-start">C’est parti ! →</button>';
      popScreen.appendChild(setup);
      popScreen.classList.add("genre-config-stage");
      let level="facile";
      setup.querySelectorAll("[data-pop-setup]").forEach(b=>b.onclick=()=>{level=b.dataset.popSetup;setup.querySelectorAll("[data-pop-setup]").forEach(x=>x.classList.toggle("active",x===b));});
      setup.querySelector(".genre-setup-start").onclick=()=>{setup.remove();popScreen.classList.remove("genre-config-stage");startGame(level);window.scrollTo(0,0);};
    },0);
  });
  levelButtons.forEach((button) => button.addEventListener("click", () => startGame(button.dataset.popLevel)));
  audioButton.addEventListener("click", async () => {
    if (!currentTrack?.preview || answered) return;
    if (audio.paused) {
      try {
        await audio.play();
        audioButton.textContent = "⏸ Pause";
      } catch {
        const question = questions[currentIndex];
        if (question && retryWithFallback(question, requestVersion, "play-error")) return;
        setStatus("La lecture de l’extrait a échoué. Tu peux répondre ou passer.", "error");
      }
    } else audio.pause();
  });
  audio.addEventListener("play", () => { if (!answered) quizTimer.start(); audioButton.textContent = "⏸ Pause"; });
  audio.addEventListener("pause", () => {
    if (currentTrack?.preview && !answered) audioButton.textContent = "▶ Lire l’extrait";
  });
  audio.addEventListener("ended", () => { audioButton.textContent = "▶ Réécouter l’extrait"; });
  audio.addEventListener("error", () => {
    if (!currentTrack || answered) return;
    const question = questions[currentIndex];
    if (question && retryWithFallback(question, requestVersion, "audio-error")) return;
    setStatus("Ce morceau est momentanément indisponible. Tu peux quand même répondre ou passer.", "error");
    audioButton.disabled = true;
    audioButton.textContent = "Extrait indisponible";
  });
  nextButton.addEventListener("click", () => {
    if (!answered) return;
    QuizzmuReactions.clear(answerFeedback);
    nextButton.hidden = true;
    currentIndex += 1;
    if (currentIndex >= questions.length) showFinal();
    else showQuestion();
  });
  skipButton.addEventListener("click", () => passQuestion());
  popScreen.querySelector("#popReplayButton").addEventListener("click", () => startGame(selectedLevel));
  backButton.addEventListener("click", leavePopScreen);
  window.addEventListener("pagehide", () => { quizTimer.stop(); stopAudio(); });
})();
