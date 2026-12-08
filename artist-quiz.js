(() => {
  "use strict";

  const artistCatalog = {
    beyonce: {
      name: "Beyoncé",
      intro: "6 blind tests et 4 questions de culture musicale.",
      blindTests: [
        { type: "blindtest", title: "Halo", artist: "Beyoncé", search: "Halo Beyoncé", fallbackTrackId: "2137356" },
        { type: "blindtest", title: "Crazy in Love", artist: "Beyoncé", search: "Crazy in Love Beyoncé" },
        { type: "blindtest", title: "Single Ladies", artist: "Beyoncé", search: "Single Ladies Beyoncé" },
        { type: "blindtest", title: "Irreplaceable", artist: "Beyoncé", search: "Irreplaceable Beyoncé" },
        { type: "blindtest", title: "Love On Top", artist: "Beyoncé", search: "Love On Top Beyoncé" },
        { type: "blindtest", title: "Formation", artist: "Beyoncé", search: "Formation Beyoncé" }
      ],
      cultureQuestions: [
        { type: "culture", prompt: "Dans quel groupe Beyoncé a-t-elle commencé sa carrière ?", title: "Destiny’s Child", answers: ["Destiny’s Child", "TLC", "En Vogue", "The Supremes"] },
        { type: "culture", prompt: "En quelle année l’album Lemonade est-il sorti ?", title: "2016", answers: ["2014", "2015", "2016", "2018"], coverSearch: "Lemonade Beyoncé", coverTitle: "Lemonade", coverType: "album" },
        { type: "culture", prompt: "Dans quelle ville Beyoncé est-elle née ?", title: "Houston", answers: ["Atlanta", "Houston", "Dallas", "New Orleans"] },
        { type: "culture", prompt: "En quelle année Beyoncé a-t-elle sorti l’album Renaissance ?", title: "2022", answers: ["2018", "2020", "2022", "2024"], coverSearch: "Renaissance Beyoncé", coverTitle: "Renaissance", coverType: "album" }
      ]
    },
    michaeljackson: {
      name: "Michael Jackson",
      intro: "6 blind tests et 4 questions de culture musicale.",
      blindTests: [
        { type: "blindtest", title: "Billie Jean", artist: "Michael Jackson", search: "Billie Jean Michael Jackson" },
        { type: "blindtest", title: "Thriller", artist: "Michael Jackson", search: "Thriller Michael Jackson" },
        { type: "blindtest", title: "Beat It", artist: "Michael Jackson", search: "Beat It Michael Jackson" },
        { type: "blindtest", title: "Smooth Criminal", artist: "Michael Jackson", search: "Smooth Criminal Michael Jackson" },
        { type: "blindtest", title: "Bad", artist: "Michael Jackson", search: "Bad Michael Jackson" },
        { type: "blindtest", title: "Black or White", artist: "Michael Jackson", search: "Black or White Michael Jackson" }
      ],
      cultureQuestions: [
        { type: "culture", prompt: "Quel album de Michael Jackson est considéré comme l’un des plus vendus de tous les temps ?", title: "Thriller", answers: ["Off the Wall", "Thriller", "Bad", "Dangerous"], coverSearch: "Thriller Michael Jackson", coverTitle: "Thriller", coverType: "album" },
        { type: "culture", prompt: "Quel groupe de musique a lancé la carrière de Michael Jackson avant sa carrière solo ?", title: "The Jackson 5", answers: ["The Jackson 5", "The Temptations", "The Supremes", "The Four Tops"] },
        { type: "culture", prompt: "Quel titre de Michael Jackson est associé au célèbre pas de danse du moonwalk ?", title: "Billie Jean", answers: ["Beat It", "Billie Jean", "Smooth Criminal", "Man in the Mirror"], coverSearch: "Billie Jean Michael Jackson", coverTitle: "Billie Jean", coverType: "track" },
        { type: "culture", prompt: "Lequel de ces albums est sorti avant Dangerous ?", title: "Bad", answers: ["HIStory", "Bad", "Invincible", "Number Ones"], coverSearch: "Bad Michael Jackson", coverTitle: "Bad", coverType: "album" }
      ]
    }
  };

  const API_TIMEOUT_MS = 10000;
  const appShell = document.getElementById("appShell");
  const tabs = document.querySelectorAll(".category-tab");
  const startScreen = document.getElementById("artistStartScreen");
  const gameScreen = document.getElementById("artistGameScreen");
  const endScreen = document.getElementById("artistEndScreen");
  const startBeyonceButton = document.getElementById("startBeyonceButton");
  const startMichaelButton = document.getElementById("startMichaelButton");
  const restartButton = document.getElementById("restartArtistButton");
  const directoryButton = document.getElementById("artistDirectoryButton");
  const roundBadge = document.getElementById("artistRoundBadge");
  const scoreBadge = document.getElementById("artistScoreBadge");
  const questionType = document.getElementById("artistQuestionType");
  const prompt = document.getElementById("artistQuestionPrompt");
  const audioArea = document.getElementById("artistAudioArea");
  const audio = document.getElementById("artistPreviewAudio");
  const playButton = document.getElementById("artistPlayButton");
  const audioStatus = document.getElementById("artistAudioStatus");
  const choicesElement = document.getElementById("artistChoices");
  const revealElement = document.getElementById("artistReveal");
  const nextButton = document.getElementById("artistNextButton");
  const skipButton = document.getElementById("artistSkipButton");
  const finalScore = document.getElementById("artistFinalScore");
  const endTitle = document.getElementById("artistEndTitle");
  const endBadge = document.getElementById("artistEndBadge");
  const standardHeaderButtons = [...document.querySelectorAll(".header-actions button")].filter((button) => button.id !== "chooseModeBtn");

  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let requestVersion = 0;
  let currentTrack = null;
  let songResults = [];
  let currentArtistId = "beyonce";
  let runQuestions = [];
  let savedHeaderButtonState = [];
  const quizTimer = QuizzmuTimer.create(gameScreen.querySelector(".game-header"), () => answer("", null, true));

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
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
    audioStatus.textContent = message;
    audioStatus.className = `feedback ${kind}`.trim();
  }
  function getArtistQuestions() {
    return runQuestions;
  }

  // JSONP pattern retained from the tested Deezer prototype for GitHub Pages compatibility.
  function requestJSONP(url) {
    return new Promise((resolve, reject) => {
      const callback = `quizzmuCallback_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement("script");
      let finished = false;
      let timeout;
      const clean = () => {
        clearTimeout(timeout);
        script.remove();
        try { delete window[callback]; } catch { window[callback] = undefined; }
      };
      const fail = (message) => {
        if (finished) return;
        finished = true;
        clean();
        reject(new Error(message));
      };
      window[callback] = (data) => {
        if (finished) return;
        finished = true;
        clean();
        if (!data || data.error) reject(new Error("Deezer n’a pas renvoyé les données attendues."));
        else resolve(data);
      };
      script.onerror = () => fail("La requête JSONP vers Deezer a échoué.");
      const separator = url.includes("?") ? "&" : "?";
      script.src = `${url}${separator}output=jsonp&callback=${encodeURIComponent(callback)}`;
      timeout = window.setTimeout(() => fail("La requête Deezer a expiré."), API_TIMEOUT_MS);
      document.head.appendChild(script);
    });
  }

  async function getTrack(question) {
    const artistName = artistCatalog[currentArtistId].name;
    const search = question.search || `${question.title} ${artistName}`;
    try {
      const results = await requestJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(search)}`);
      const list = Array.isArray(results.data) ? results.data : [];
      const expectedTitle = normalize(question.title);
      const match = list.find((item) => {
        const resultTitle = normalize(item.title);
        const resultArtist = normalize(item.artist?.name);
        return (resultTitle === expectedTitle || resultTitle.startsWith(`${expectedTitle} `)) && resultArtist.includes(normalize(artistName));
      });
      if (match?.id) {
        const track = await requestJSONP(`https://api.deezer.com/track/${encodeURIComponent(match.id)}`);
        if (!(normalize(track.title) === expectedTitle || normalize(track.title).startsWith(`${expectedTitle} `))) throw new Error("Le résultat Deezer ne correspond pas au titre demandé.");
        if (!normalize(track.artist?.name).includes(normalize(artistName))) throw new Error(`Le résultat Deezer ne correspond pas à ${artistName}.`);
        return track;
      }
    } catch (error) {
      if (!question.fallbackTrackId) throw error;
    }
    if (question.fallbackTrackId) {
      const track = await requestJSONP(`https://api.deezer.com/track/${encodeURIComponent(question.fallbackTrackId)}`);
      if (!normalize(track.title).startsWith(normalize(question.title)) || !normalize(track.artist?.name).includes(normalize(artistName))) throw new Error(`Le morceau Deezer ne correspond pas à ${question.title} de ${artistName}.`);
      return track;
    }
    throw new Error("Deezer n’a pas trouvé ce morceau.");
  }

  async function getCultureCover(question) {
    if (!question.coverSearch) return null;
    const endpoint = question.coverType === "album" ? "album" : "track";
    const results = await requestJSONP(`https://api.deezer.com/search/${endpoint}?q=${encodeURIComponent(question.coverSearch)}`);
    const list = Array.isArray(results.data) ? results.data : [];
    const expectedArtist = normalize(artistCatalog[currentArtistId].name);
    const expectedTitle = normalize(question.coverTitle || question.title);
    const match = list.find((item) => {
      const title = normalize(item.title);
      const artist = normalize(item.artist?.name);
      return artist.includes(expectedArtist) && (title === expectedTitle || title.startsWith(expectedTitle + " "));
    });
    const cover = question.coverType === "album" ? match?.cover_big || match?.cover_medium : match?.album?.cover_big || match?.album?.cover_medium;
    return typeof cover === "string" && cover.startsWith("https://") ? cover : null;
  }

  function setMode(mode) {
    const artistMode = mode === "artist";
    appShell.classList.toggle("artist-mode-active", artistMode);
    tabs.forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    if (artistMode) {
      savedHeaderButtonState = standardHeaderButtons.map((button) => button.classList.contains("hidden"));
      standardHeaderButtons.forEach((button) => button.classList.add("hidden"));
      showArtistDirectory();
    } else {
      startScreen.classList.add("hidden");
      gameScreen.classList.add("hidden");
      endScreen.classList.add("hidden");
      if (savedHeaderButtonState.length) standardHeaderButtons.forEach((button, index) => button.classList.toggle("hidden", savedHeaderButtonState[index]));
    }
  }

  function stopArtistAudio() {
    requestVersion += 1;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    currentTrack = null;
  }
  function showArtistDirectory() {
    quizTimer.stop();
    stopArtistAudio();
    startScreen.classList.remove("hidden");
    gameScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    window.scrollTo(0, 0);
  }
  function startGame(artistId) {
    if (artistId) currentArtistId = artistId;
    const artist = artistCatalog[currentArtistId];
    runQuestions = shuffle([...artist.blindTests, ...artist.cultureQuestions]);
    stopArtistAudio();
    currentIndex = 0;
    score = 0;
    songResults = [];
    window.QMProgress?.reset(scoreBadge);
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    window.scrollTo(0, 0);
    renderQuestion();
  }
  function renderChoices(question) {
    const artist = artistCatalog[currentArtistId];
    const answers = question.answers || [question.title, ...shuffle(artist.blindTests.map((item) => item.title).filter((title) => title !== question.title)).slice(0, 3)];
    choicesElement.replaceChildren();
    shuffle(answers).forEach((answerText) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "artist-choice";
      button.textContent = answerText;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => answer(answerText, button));
      choicesElement.appendChild(button);
    });
  }

  async function renderQuestion() {
    const version = ++requestVersion;
    const artist = artistCatalog[currentArtistId];
    const questions = getArtistQuestions();
    const question = questions[currentIndex];
    answered = false;
    quizTimer.reset(question.type === "blindtest");
    currentTrack = null;
    roundBadge.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
    scoreBadge.textContent = `Score : ${score} / 100`;
    questionType.textContent = question.type === "blindtest" ? `Blind test · ${artist.name}` : `Culture musicale · ${artist.name}`;
    prompt.textContent = question.prompt || "Quel est le titre du morceau ?";
    audioArea.hidden = question.type !== "blindtest";
    QuizzmuReactions.clear(revealElement);
    revealElement.hidden = true;
    nextButton.hidden = true;
    skipButton.disabled = false;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    playButton.disabled = true;
    playButton.textContent = "Chargement de l’extrait…";
    if (question.type === "blindtest") setStatus("Recherche du morceau et de son extrait via Deezer…");
    renderChoices(question);
    if (question.type !== "blindtest") return;
    try {
      const track = await getTrack(question);
      if (version !== requestVersion) return;
      currentTrack = track;
      if (!track.preview || typeof track.preview !== "string") {
        playButton.textContent = "Extrait indisponible";
        quizTimer.start();
      setStatus("Le morceau a été trouvé, mais Deezer ne fournit pas de preview. Tu peux répondre et continuer.", "error");
        return;
      }
      audio.src = track.preview;
      audio.load();
      playButton.disabled = false;
      playButton.textContent = "▶ Lire l’extrait";
      setStatus("Extrait chargé. Écoute puis choisis une réponse.", "success");
    } catch (error) {
      if (version !== requestVersion) return;
      playButton.disabled = true;
      playButton.textContent = "Extrait indisponible";
      quizTimer.start();
      setStatus(`${error.message || "Une erreur Deezer est survenue."} Tu peux répondre et continuer.`, "error");
    }
  }
  function answer(selectedAnswer, selectedButton, timedOut = false, wasPassed = false) {
    if (answered) return;
    answered = true;
    quizTimer.stop();
    const question = getArtistQuestions()[currentIndex];
    const correct = !wasPassed && normalize(selectedAnswer) === normalize(question.title);
    if (correct) score += 10;
    songResults.push({ title: question.title, artist: question.type === 'blindtest' ? (currentTrack?.artist?.name || artistCatalog[currentArtistId].name) : artistCatalog[currentArtistId].name, coverUrl: question.type === 'blindtest' ? (currentTrack?.album?.cover_medium || currentTrack?.album?.cover_big || '') : '', correct, label: question.type === 'culture' ? question.prompt : '' });
    window.QMProgress?.answer(scoreBadge,correct);
    if (question.type === "blindtest") audio.pause();
    if (selectedButton) {
      selectedButton.setAttribute("aria-pressed", "true");
      selectedButton.classList.add(correct ? "correct" : "incorrect");
    }
    choicesElement.querySelectorAll("button").forEach((button) => {
      button.disabled = true;
      if (normalize(button.textContent) === normalize(question.title)) button.classList.add("correct");
    });
    scoreBadge.textContent = `Score : ${score} / 100`;
    const heading = document.createElement("strong");
    heading.textContent = timedOut ? "Temps écoulé !" : wasPassed ? "Question passée." : correct ? "Bonne réponse ! +10 points" : "Réponse incorrecte.";
    const details = document.createElement("p");
    details.textContent = question.type === "blindtest"
      ? `La bonne réponse : ${currentTrack?.title || question.title} — ${currentTrack?.artist?.name || artistCatalog[currentArtistId].name}.`
      : `La bonne réponse : ${question.title}.`;
    const copy = document.createElement("div");
    copy.className = "artist-reveal-copy";
    copy.append(heading, details);
    const content = document.createElement("div");
    content.className = "artist-reveal-content";
    content.appendChild(copy);
    revealElement.replaceChildren(content);
    const addCover = (coverUrl, label) => {
      if (!coverUrl) return;
      const figure = document.createElement("figure");
      figure.className = "artist-album-art";
      const image = document.createElement("img");
      image.src = coverUrl;
      image.alt = `Pochette de l’album lié à ${label}`;
      image.loading = "eager";
      image.decoding = "async";
      image.onerror = () => figure.remove();
      figure.appendChild(image);
      content.appendChild(figure);
    };
    if (question.type === "blindtest") {
      addCover(currentTrack?.album?.cover_medium || currentTrack?.album?.cover_big || currentTrack?.album?.cover, currentTrack?.title || question.title);
    } else if (question.type === "culture" && question.coverSearch) {
      const revealVersion = requestVersion;
      getCultureCover(question).then((coverUrl) => {
        if (!answered || revealVersion !== requestVersion) return;
        addCover(coverUrl, question.coverTitle || question.title);
      }).catch(() => {});
    }
    QuizzmuReactions.show(revealElement, correct, selectedButton);
    revealElement.hidden = false;
    if (question.type === "blindtest") setStatus(correct ? "Bien joué !" : "Voici la bonne réponse.", correct ? "success" : "error");
    nextButton.textContent = currentIndex === getArtistQuestions().length - 1 ? "Voir mon score →" : "Suivant →";
    nextButton.hidden = false;
    skipButton.disabled = true;
  }
  function renderSongRecap(container, items) {
    let recap = container.querySelector('.qm-song-recap');
    if (!recap) { recap = document.createElement('div'); recap.className = 'qm-song-recap'; container.querySelector('.panel-content')?.appendChild(recap); }
    recap.replaceChildren(...items.map((item,index) => { const row=document.createElement('div'); row.className='qm-song-recap-row '+(item.correct?'is-correct':'is-incorrect'); const image=document.createElement('img'); image.className='qm-song-recap-cover'; image.alt='Pochette de '+item.title; image.loading='lazy'; if(item.coverUrl) image.src=item.coverUrl; else image.hidden=true; const copy=document.createElement('span'); copy.className='qm-song-recap-copy'; const title=document.createElement('strong'); title.textContent=item.title; const artist=document.createElement('small'); artist.textContent=item.label || item.artist; copy.append(title,artist); const result=document.createElement('span'); result.className='qm-song-recap-result'; result.textContent=item.correct?'✓':'✕'; row.append(image,copy,result); row.setAttribute('aria-label','Question '+(index+1)+' : '+item.title+', '+(item.correct?'bonne réponse':'mauvaise réponse')); return row; }));
  }
  function finishGame() {
    quizTimer.stop();
    stopArtistAudio();
    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");
    endTitle.textContent = `Quiz ${artistCatalog[currentArtistId].name} terminé !`;
    endBadge.textContent = `Spécial ${artistCatalog[currentArtistId].name}`;
    finalScore.textContent = `Ton score : ${score} / 100`;
    renderSongRecap(endScreen, songResults);
    window.QMProgress?.record(finalScore,"artist:"+currentArtistId,score);
  }

  playButton.addEventListener("click", async () => {
    if (!currentTrack?.preview) return;
    if (audio.paused) {
      try { await audio.play(); }
      catch { setStatus("La lecture de l’extrait a échoué. Tu peux répondre et continuer.", "error"); }
    } else audio.pause();
  });
  audio.addEventListener("play", () => { if (!answered) quizTimer.start(); playButton.textContent = "⏸ Pause"; });
  audio.addEventListener("pause", () => { if (currentTrack?.preview) playButton.textContent = "▶ Lire l’extrait"; });
  audio.addEventListener("ended", () => { playButton.textContent = "▶ Rejouer l’extrait"; });
  audio.addEventListener("error", () => {
    if (!currentTrack) return;
    setStatus("L’extrait est indisponible ou a expiré. Tu peux quand même répondre et continuer.", "error");
    playButton.disabled = true;
    playButton.textContent = "Extrait indisponible";
  });
  skipButton.addEventListener("click", () => answer("", null, false, true));
  nextButton.addEventListener("click", () => {
    if (!answered) return;
    if (currentIndex < getArtistQuestions().length - 1) { currentIndex += 1; renderQuestion(); }
    else finishGame();
  });
  startBeyonceButton.addEventListener("click", () => startGame("beyonce"));
  startMichaelButton.addEventListener("click", () => startGame("michaeljackson"));
  restartButton.addEventListener("click", () => startGame());
  directoryButton.addEventListener("click", showArtistDirectory);
  tabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
})();
