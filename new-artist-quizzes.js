(() => {
  "use strict";

  const ARTISTS = [
    {
      id: "celineDion",
      name: "Céline Dion",
      songs: [
        "Pour que tu m'aimes encore",
        "J'irai où tu iras",
        "My Heart Will Go On",
        "S'il suffisait d'aimer",
        "Encore un soir",
        "I'm Alive"
      ],
      culture: [
        { prompt: "Dans quelle ville québécoise Céline Dion est-elle née ?", title: "Charlemagne", answers: ["Charlemagne", "Montréal", "Québec", "Laval"] },
        { prompt: "Quel album de Céline Dion est devenu un immense succès dans le monde francophone en 1995 ?", title: "D'eux", answers: ["D'eux", "S'il suffisait d'aimer", "Incognito", "Sans attendre"] },
        { prompt: "Quel film a rendu célèbre la chanson « My Heart Will Go On » ?", title: "Titanic", answers: ["Titanic", "Ghost", "Pretty Woman", "Bodyguard"] },
        { prompt: "Quel pays Céline Dion représentait-elle à l'Eurovision en 1988 ?", title: "La Suisse", answers: ["La Suisse", "Le Canada", "La France", "Le Luxembourg"] }
      ]
    },
    {
      id: "johnnyHallyday",
      name: "Johnny Hallyday",
      songs: [
        "Allumer le feu",
        "Je te promets",
        "Que je t'aime",
        "L'Envie",
        "Quelque chose de Tennessee",
        "Marie"
      ],
      culture: [
        { prompt: "Dans quelle ville Johnny Hallyday est-il né ?", title: "Paris", answers: ["Paris", "Lyon", "Bruxelles", "Marseille"] },
        { prompt: "Quel album de Johnny Hallyday, sorti en 1999, a été réalisé par son fils David Hallyday ?", title: "Sang pour sang", answers: ["Sang pour sang", "Gang", "Rock'n'Roll Attitude", "Ça ne change pas un homme"] },
        { prompt: "Quel auteur-compositeur a écrit « Quelque chose de Tennessee » pour Johnny Hallyday ?", title: "Michel Berger", answers: ["Michel Berger", "Jean-Jacques Goldman", "Pascal Obispo", "Serge Gainsbourg"] },
        { prompt: "Quelle chanson de Johnny Hallyday est une adaptation française de « The House of the Rising Sun » ?", title: "Le Pénitencier", answers: ["Le Pénitencier", "Noir c'est noir", "Retiens la nuit", "Les Portes du pénitencier"] }
      ]
    },
{
  "id": "edithPiaf",
  "name": "Édith Piaf",
  "songs": [
    "La Vie en rose",
    "Non, je ne regrette rien",
    "Hymne à l'amour",
    "Milord",
    "Padam Padam",
    "La Foule"
  ],
  "culture": [
    {
      "prompt": "Quel était le surnom d'Édith Piaf ?",
      "title": "La Môme",
      "answers": [
        "La Môme",
        "La Dame de fer",
        "La Reine de la nuit",
        "La Grande Sophie"
      ]
    },
    {
      "prompt": "Quel boxeur a partagé la vie d'Édith Piaf ?",
      "title": "Marcel Cerdan",
      "answers": [
        "Marcel Cerdan",
        "Georges Carpentier",
        "Marcel Thil",
        "Jean-Claude Bouttier"
      ]
    },
    {
      "prompt": "Qui incarne Édith Piaf dans le film La Môme ?",
      "title": "Marion Cotillard",
      "answers": [
        "Marion Cotillard",
        "Audrey Tautou",
        "Juliette Binoche",
        "Sophie Marceau"
      ]
    },
    {
      "prompt": "Dans quelle ville Édith Piaf est-elle née ?",
      "title": "Paris",
      "answers": [
        "Paris",
        "Nice",
        "Lyon",
        "Marseille"
      ]
    }
  ]
},
{
  "id": "charlesAznavour",
  "name": "Charles Aznavour",
  "songs": [
    "La Bohème",
    "Emmenez-moi",
    "Hier encore",
    "For me formidable",
    "Comme ils disent",
    "She"
  ],
  "culture": [
    {
      "prompt": "De quelle origine étaient les parents de Charles Aznavour ?",
      "title": "Arménienne",
      "answers": [
        "Arménienne",
        "Italienne",
        "Grecque",
        "Espagnole"
      ]
    },
    {
      "prompt": "Quel quartier parisien est évoqué dans La Bohème ?",
      "title": "Montmartre",
      "answers": [
        "Montmartre",
        "Belleville",
        "Montparnasse",
        "Le Marais"
      ]
    },
    {
      "prompt": "En quelle année Charles Aznavour est-il né ?",
      "title": "1924",
      "answers": [
        "1924",
        "1934",
        "1944",
        "1914"
      ]
    },
    {
      "prompt": "Quelle chanteuse a contribué à lancer sa carrière ?",
      "title": "Édith Piaf",
      "answers": [
        "Édith Piaf",
        "Dalida",
        "France Gall",
        "Barbara"
      ]
    }
  ]
},
{
  "id": "ayaNakamura",
  "name": "Aya Nakamura",
  "songs": [
    "Djadja",
    "Copines",
    "Pookie",
    "Jolie nana",
    "Doudou",
    "Hypé"
  ],
  "culture": [
    {
      "prompt": "Dans quelle ville Aya Nakamura est-elle née ?",
      "title": "Bamako",
      "answers": [
        "Bamako",
        "Dakar",
        "Abidjan",
        "Paris"
      ]
    },
    {
      "prompt": "Quel est le titre de son premier album studio ?",
      "title": "Journal intime",
      "answers": [
        "Journal intime",
        "Nakamura",
        "Aya",
        "DNK"
      ]
    },
    {
      "prompt": "Avec quel rappeur chante-t-elle sur « Dégaine » ?",
      "title": "Damso",
      "answers": [
        "Damso",
        "Ninho",
        "Jul",
        "Booba"
      ]
    },
    {
      "prompt": "De quelle série vient son nom de scène Nakamura ?",
      "title": "Heroes",
      "answers": [
        "Heroes",
        "Lost",
        "Glee",
        "Empire"
      ]
    }
  ]
},
{
  "id": "ninho",
  "name": "Ninho",
  "songs": [
    "Lettre à une femme",
    "Jefe",
    "La vie qu'on mène",
    "Goutte d'eau",
    "Maman ne le sait pas",
    "Tout en Gucci"
  ],
  "culture": [
    {
      "prompt": "Quel est le prénom de Ninho ?",
      "title": "William",
      "answers": [
        "William",
        "Julien",
        "Karim",
        "David"
      ]
    },
    {
      "prompt": "Quel album de Ninho est sorti en 2019 ?",
      "title": "Destin",
      "answers": [
        "Destin",
        "Jefe",
        "NI",
        "Comme prévu"
      ]
    },
    {
      "prompt": "Avec quel rappeur Ninho chante-t-il sur « Maman ne le sait pas » ?",
      "title": "Niska",
      "answers": [
        "Niska",
        "Damso",
        "SCH",
        "Jul"
      ]
    },
    {
      "prompt": "Quel album de Ninho est sorti en 2021 ?",
      "title": "Jefe",
      "answers": [
        "Jefe",
        "Destin",
        "NI",
        "Comme prévu"
      ]
    }
  ]
},
{
  "id": "jul",
  "name": "Jul",
  "songs": [
    "Tchikita",
    "Wesh alors",
    "J'oublie tout",
    "Ma jolie",
    "On m'appelle l'ovni",
    "Bande organisée"
  ],
  "culture": [
    {
      "prompt": "À quelle ville Jul est-il particulièrement associé ?",
      "title": "Marseille",
      "answers": [
        "Marseille",
        "Paris",
        "Lyon",
        "Toulouse"
      ]
    },
    {
      "prompt": "Quel est le nom de son label indépendant ?",
      "title": "D'or et de platine",
      "answers": [
        "D'or et de platine",
        "92i",
        "Millenium",
        "Wati B"
      ]
    },
    {
      "prompt": "Quel projet collectif contient « Bande organisée » ?",
      "title": "13 Organisé",
      "answers": [
        "13 Organisé",
        "Classico organisé",
        "Le Classico",
        "L'Apogée"
      ]
    },
    {
      "prompt": "Quel est le prénom de Jul ?",
      "title": "Julien",
      "answers": [
        "Julien",
        "Jonathan",
        "Jules",
        "Jordan"
      ]
    }
  ]
},
{
  "id": "mPokora",
  "name": "M. Pokora",
  "songs": [
    "Elle me contrôle",
    "Juste une photo de toi",
    "À nos actes manqués",
    "Les Planètes",
    "On est là",
    "Tombé"
  ],
  "culture": [
    {
      "prompt": "Quel est son vrai prénom ?",
      "title": "Matthieu",
      "answers": [
        "Matthieu",
        "Marc",
        "Maxime",
        "Mathis"
      ]
    },
    {
      "prompt": "Dans quel groupe a-t-il débuté ?",
      "title": "Linkup",
      "answers": [
        "Linkup",
        "Tragédie",
        "Whatfor",
        "Kyo"
      ]
    },
    {
      "prompt": "Dans quelle comédie musicale a-t-il joué en 2013 ?",
      "title": "Robin des Bois",
      "answers": [
        "Robin des Bois",
        "Le Roi Soleil",
        "Les Dix Commandements",
        "Mozart, l'opéra rock"
      ]
    },
    {
      "prompt": "Dans quelle ville est-il né ?",
      "title": "Strasbourg",
      "answers": [
        "Strasbourg",
        "Paris",
        "Lille",
        "Lyon"
      ]
    }
  ]
},
{
  "id": "gims",
  "name": "Gims",
  "songs": [
    "Bella",
    "J'me tire",
    "Sapés comme jamais",
    "Est-ce que tu m'aimes ?",
    "La même",
    "Spider"
  ],
  "culture": [
    {
      "prompt": "De quel groupe Gims faisait-il partie ?",
      "title": "Sexion d'Assaut",
      "answers": [
        "Sexion d'Assaut",
        "113",
        "IAM",
        "Sniper"
      ]
    },
    {
      "prompt": "Quel est son premier album solo ?",
      "title": "Subliminal",
      "answers": [
        "Subliminal",
        "Mon cœur avait raison",
        "Ceinture noire",
        "Le Fléau"
      ]
    },
    {
      "prompt": "Quel chanteur est son frère ?",
      "title": "Dadju",
      "answers": [
        "Dadju",
        "Black M",
        "Soprano",
        "Lartiste"
      ]
    },
    {
      "prompt": "Dans quelle ville est-il né ?",
      "title": "Kinshasa",
      "answers": [
        "Kinshasa",
        "Dakar",
        "Paris",
        "Abidjan"
      ]
    }
  ]
},
{
  "id": "chrisBrown",
  "name": "Chris Brown",
  "songs": [
    "Run It!",
    "With You",
    "Forever",
    "No Air",
    "Under the Influence",
    "Take You Down"
  ],
  "culture": [
    {
      "prompt": "Quel est le titre de son premier album studio ?",
      "title": "Chris Brown",
      "answers": [
        "Chris Brown",
        "Exclusive",
        "F.A.M.E.",
        "Fortune"
      ]
    },
    {
      "prompt": "Avec quelle chanteuse interprète-t-il No Air ?",
      "title": "Jordin Sparks",
      "answers": [
        "Jordin Sparks",
        "Rihanna",
        "Ciara",
        "Beyoncé"
      ]
    },
    {
      "prompt": "Dans quel État américain est-il né ?",
      "title": "Virginie",
      "answers": [
        "Virginie",
        "Texas",
        "Floride",
        "Californie"
      ]
    },
    {
      "prompt": "Quel album a remporté le Grammy du meilleur album R&B en 2012 ?",
      "title": "F.A.M.E.",
      "answers": [
        "F.A.M.E.",
        "Exclusive",
        "Fortune",
        "X"
      ]
    }
  ]
},
{
  "id": "nickiMinaj",
  "name": "Nicki Minaj",
  "songs": [
    "Super Bass",
    "Starships",
    "Anaconda",
    "Moment 4 Life",
    "Chun-Li",
    "Super Freaky Girl"
  ],
  "culture": [
    {
      "prompt": "Quel est son premier album studio ?",
      "title": "Pink Friday",
      "answers": [
        "Pink Friday",
        "Queen",
        "The Pinkprint",
        "Pink Friday 2"
      ]
    },
    {
      "prompt": "Dans quel pays est-elle née ?",
      "title": "Trinité-et-Tobago",
      "answers": [
        "Trinité-et-Tobago",
        "États-Unis",
        "Jamaïque",
        "Barbade"
      ]
    },
    {
      "prompt": "Quel rappeur figure sur Moment 4 Life ?",
      "title": "Drake",
      "answers": [
        "Drake",
        "Eminem",
        "Jay-Z",
        "Kanye West"
      ]
    },
    {
      "prompt": "Comment appelle-t-on ses fans ?",
      "title": "Barbz",
      "answers": [
        "Barbz",
        "BeyHive",
        "Swifties",
        "Little Monsters"
      ]
    }
  ]
},
{
  "id": "tupac",
  "name": "2Pac",
  "songs": [
    "California Love",
    "Changes",
    "Dear Mama",
    "Keep Ya Head Up",
    "Hit 'Em Up",
    "Hail Mary"
  ],
  "culture": [
    {
      "prompt": "Quel est son prénom de naissance ?",
      "title": "Lesane",
      "answers": [
        "Lesane",
        "Andre",
        "Christopher",
        "Calvin"
      ]
    },
    {
      "prompt": "Quel rappeur participe à California Love ?",
      "title": "Dr. Dre",
      "answers": [
        "Dr. Dre",
        "Nas",
        "Jay-Z",
        "Ice Cube"
      ]
    },
    {
      "prompt": "Quel album est sorti en 1996 ?",
      "title": "All Eyez on Me",
      "answers": [
        "All Eyez on Me",
        "Me Against the World",
        "Strictly 4 My N.I.G.G.A.Z.",
        "2Pacalypse Now"
      ]
    },
    {
      "prompt": "Quel était son autre nom de scène ?",
      "title": "Makaveli",
      "answers": [
        "Makaveli",
        "Slim Shady",
        "Biggie",
        "Snoop Lion"
      ]
    }
  ]
},
{
  "id": "burnaBoy",
  "name": "Burna Boy",
  "songs": [
    "Last Last",
    "On the Low",
    "Ye",
    "Anybody",
    "City Boys",
    "Gbona"
  ],
  "culture": [
    {
      "prompt": "De quel pays vient Burna Boy ?",
      "title": "Nigeria",
      "answers": [
        "Nigeria",
        "Ghana",
        "Sénégal",
        "Kenya"
      ]
    },
    {
      "prompt": "Quel album a remporté un Grammy en 2021 ?",
      "title": "Twice as Tall",
      "answers": [
        "Twice as Tall",
        "African Giant",
        "Love, Damini",
        "Outside"
      ]
    },
    {
      "prompt": "Quel est son prénom ?",
      "title": "Damini",
      "answers": [
        "Damini",
        "David",
        "Ayodeji",
        "Divine"
      ]
    },
    {
      "prompt": "Quel titre de Toni Braxton est samplé dans Last Last ?",
      "title": "He Wasn't Man Enough",
      "answers": [
        "He Wasn't Man Enough",
        "Un-Break My Heart",
        "Breathe Again",
        "You're Makin' Me High"
      ]
    }
  ]
}
  ];
  const API_TIMEOUT_MS = 10000;
  const artistStart = document.getElementById("artistStartScreen");
  const appShell = document.getElementById("appShell");
  const cards = artistStart?.querySelector(".artist-cards");
  const main = appShell?.querySelector("main");
  if (!cards || !main) return;

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }
  function shuffle(list) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function requestJSONP(url) {
    return new Promise((resolve, reject) => {
      const callback = `quizzmuArtist_${Date.now()}_${Math.random().toString(36).slice(2)}`;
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
        if (!payload || payload.error) reject(new Error("Deezer n’a pas renvoyé les données attendues."));
        else resolve(payload);
      };
      script.onerror = () => fail("La requête Deezer a échoué.");
      script.src = `${url}${url.includes("?") ? "&" : "?"}output=jsonp&callback=${encodeURIComponent(callback)}`;
      timeout = window.setTimeout(() => fail("La requête Deezer a expiré."), API_TIMEOUT_MS);
      document.head.appendChild(script);
    });
  }

  ARTISTS.forEach((artist) => {
    const questions = [
      ...artist.songs.map((title) => ({ type: "blindtest", title, search: `${title} ${artist.name}` })),
      ...artist.culture.map((question) => ({ type: "culture", ...question }))
    ];
    const card = document.createElement("article");
    card.className = "artist-card";
    card.setAttribute("aria-labelledby", `${artist.id}CardTitle`);
    card.innerHTML = `<div class="artist-card-copy"><p class="eyebrow">QUIZ ARTISTE · 10 QUESTIONS</p><h3 id="${artist.id}CardTitle"></h3><p>6 blind tests et 4 questions de culture musicale.</p></div><button class="primary-btn artist-start-button" type="button"></button>`;
    card.querySelector("h3").textContent = artist.name;
    card.querySelector("button").textContent = `Jouer le quiz ${artist.name}`;
    cards.appendChild(card);

    const game = document.createElement("section");
    game.className = "panel artist-view hidden";
    game.setAttribute("aria-labelledby", `${artist.id}QuestionPrompt`);
    game.innerHTML = '<div class="artist-game-content"><div class="game-header"><span class="round-badge" data-round></span><span class="score-badge" data-score></span></div><p class="eyebrow" data-type></p><div class="hint-card artist-question-card"><p class="hint-label">QUESTION</p><h3 data-prompt></h3></div><div class="artist-audio-area" data-audio-area><button class="primary-btn artist-play-button" type="button" data-play disabled>Chargement de l’extrait…</button><audio preload="none"></audio><p class="feedback" role="status" aria-live="polite" data-status></p></div><div class="artist-choices" aria-label="Propositions de réponse" data-choices></div><div class="artist-reveal" hidden aria-live="polite" data-reveal></div><div class="artist-next-row" style="justify-content:space-between"><button class="ghost-btn" type="button" data-pass>Passer</button><button class="primary-btn" type="button" data-next hidden>Question suivante →</button></div></div>';
    const end = document.createElement("section");
    end.className = "panel artist-view hidden";
    end.setAttribute("aria-labelledby", `${artist.id}EndTitle`);
    end.innerHTML = '<div class="panel-content center"><span class="badge success">QUIZ ARTISTE TERMINÉ</span><h2 data-end-title></h2><p class="artist-final-score" data-final-score></p><div class="end-actions"><button class="primary-btn" type="button" data-restart>Rejouer ce quiz</button><button class="ghost-btn" type="button" data-directory>Retour aux artistes</button></div></div>';
    end.querySelector("[data-end-title]").textContent = `Quiz ${artist.name} terminé !`;
    main.append(game, end);

    const audio = game.querySelector("audio");
    const playButton = game.querySelector("[data-play]");
    const passButton = game.querySelector("[data-pass]");
    const nextButton = game.querySelector("[data-next]");
    const choices = game.querySelector("[data-choices]");
    const status = game.querySelector("[data-status]");
    const reveal = game.querySelector("[data-reveal]");
    let runQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let requestVersion = 0;
    let currentTrack = null;
    let songResults = [];
    const quizTimer = QuizzmuTimer.create(game.querySelector(".game-header"), () => answer("", true, true));
    let inQuiz = false;

    function setStatus(message, kind = "") {
      status.textContent = message;
      status.className = `feedback ${kind}`.trim();
    }
    function stopAudio() {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      playButton.disabled = true;
      playButton.textContent = "▶ Lire l’extrait";
    }
    async function getTrack(question) {
      const response = await requestJSONP(`https://api.deezer.com/search?q=${encodeURIComponent(question.search)}`);
      const expected = normalize(question.title);
      const match = (Array.isArray(response.data) ? response.data : []).find((item) => {
        const title = normalize(item.title);
        return (title === expected || title.startsWith(`${expected} `)) && normalize(item.artist?.name).includes(normalize(artist.name));
      });
      if (!match?.id) throw new Error("Deezer n’a pas trouvé ce morceau.");
      const payload = await requestJSONP(`https://api.deezer.com/track/${encodeURIComponent(match.id)}`);
      const track = payload.data || payload;
      const actualTitle = normalize(track.title);
      if (!(actualTitle === expected || actualTitle.startsWith(`${expected} `)) || !normalize(track.artist?.name).includes(normalize(artist.name))) {
        throw new Error("Le résultat Deezer ne correspond pas au morceau demandé.");
      }
      return track;
    }
    async function getCultureCover(question) {
      const endpoint = question.coverType === "album" ? "album" : "track";
      const query = question.coverSearch || `${question.title} ${artist.name}`;
      const results = await requestJSONP(`https://api.deezer.com/search/${endpoint}?q=${encodeURIComponent(query)}`);
      const expected = normalize(question.coverTitle || question.title);
      const match = (Array.isArray(results.data) ? results.data : []).find((item) => {
        const title = normalize(item.title);
        return (title === expected || title.startsWith(`${expected} `)) && normalize(item.artist?.name).includes(normalize(artist.name));
      });
      const cover = question.coverType === "album" ? match?.cover_big || match?.cover_medium : match?.album?.cover_big || match?.album?.cover_medium;
      return typeof cover === "string" && cover.startsWith("https://") ? cover : null;
    }
    function renderChoices(question) {
      const answers = question.type === "culture"
        ? question.answers
        : shuffle([question.title, ...shuffle(artist.songs.filter((title) => title !== question.title)).slice(0, 3)]);
      choices.replaceChildren();
      shuffle(answers).forEach((label) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "artist-choice";
        button.textContent = label;
        button.addEventListener("click", () => answer(label));
        choices.appendChild(button);
      });
    }
    async function renderQuestion() {
      const version = ++requestVersion;
      const question = runQuestions[currentIndex];
      answered = false;
      quizTimer.reset(question.type === "blindtest");
    currentTrack = null;
      stopAudio();
      game.querySelector("[data-round]").textContent = `Question ${currentIndex + 1} / ${runQuestions.length}`;
      game.querySelector("[data-score]").textContent = `Score : ${score} / 100`;
      game.querySelector("[data-type]").textContent = question.type === "blindtest" ? `Blind test · ${artist.name}` : `Culture musicale · ${artist.name}`;
      game.querySelector("[data-prompt]").textContent = question.prompt || "Quel est le titre du morceau ?";
      game.querySelector("[data-audio-area]").hidden = question.type !== "blindtest";
      reveal.hidden = true;
      QuizzmuReactions.clear(reveal);
    reveal.replaceChildren();
      nextButton.hidden = true;
      passButton.disabled = false;
      renderChoices(question);
      if (question.type !== "blindtest") return;
      playButton.textContent = "Recherche de l’extrait…";
      setStatus("Recherche du morceau et de son extrait via Deezer…");
      try {
        const track = await getTrack(question);
        if (version !== requestVersion || !inQuiz) return;
        currentTrack = track;
        if (!track.preview || typeof track.preview !== "string") {
          playButton.textContent = "Extrait indisponible";
          quizTimer.start();
    setStatus("Deezer ne fournit pas d’extrait pour ce morceau. Tu peux répondre ou passer.", "error");
          return;
        }
        audio.src = track.preview;
        audio.load();
        playButton.disabled = false;
        playButton.textContent = "▶ Lire l’extrait";
        setStatus("Extrait chargé. Écoute puis choisis une réponse.", "success");
      } catch (error) {
        if (version !== requestVersion || !inQuiz) return;
        playButton.textContent = "Extrait indisponible";
        quizTimer.start();
    setStatus(`${error.message || "Une erreur Deezer est survenue."} Tu peux répondre ou passer.`, "error");
      }
    }
    function answer(selectedAnswer, wasPassed = false, timedOut = false) {
      if (answered) return;
      answered = true;
    quizTimer.stop();
      requestVersion += 1;
      const question = runQuestions[currentIndex];
      stopAudio();
      const correct = !wasPassed && normalize(selectedAnswer) === normalize(question.title);
      if (correct) score += 10;
      songResults.push({ title: question.title, artist: question.type === 'blindtest' ? (currentTrack?.artist?.name || artist.name) : artist.name, coverUrl: question.type === 'blindtest' ? (currentTrack?.album?.cover_medium || currentTrack?.album?.cover_big || '') : '', correct, label: question.type === 'culture' ? question.prompt : '' });
      window.QMProgress?.answer(game.querySelector("[data-score]"),correct);
      choices.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
        if (normalize(button.textContent) === normalize(question.title)) button.classList.add("correct");
        else if (!wasPassed && normalize(button.textContent) === normalize(selectedAnswer)) button.classList.add("incorrect");
      });
      game.querySelector("[data-score]").textContent = `Score : ${score} / 100`;
      const heading = document.createElement("strong");
      heading.textContent = timedOut ? "Temps écoulé !" : wasPassed ? "Question passée." : correct ? "Bonne réponse ! +10 points" : "Réponse incorrecte.";
      const details = document.createElement("p");
      details.textContent = question.type === "blindtest"
        ? `La bonne réponse : ${currentTrack?.title || question.title} — ${currentTrack?.artist?.name || artist.name}.`
        : `La bonne réponse : ${question.title}.`;
      const copy = document.createElement("div");
      copy.className = "artist-reveal-copy";
      copy.append(heading, details);
      const content = document.createElement("div");
      content.className = "artist-reveal-content";
      content.appendChild(copy);
      reveal.replaceChildren(content);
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
      } else if (question.type === "culture") {
        const revealVersion = requestVersion;
        getCultureCover(question).then((coverUrl) => {
          if (revealVersion !== requestVersion || !answered) return;
          addCover(coverUrl, question.coverTitle || question.title);
        }).catch(() => {});
      }
      QuizzmuReactions.show(reveal, correct);
      reveal.hidden = false;
      if (question.type === "blindtest" && !currentTrack?.preview) setStatus("L’extrait Deezer est indisponible, mais tu peux continuer.", "error");
      nextButton.textContent = currentIndex === runQuestions.length - 1 ? "Voir mon score →" : "Question suivante →";
      nextButton.hidden = false;
      passButton.disabled = true;
    }
    function start() {
      requestVersion += 1;
      stopAudio();
      inQuiz = true;
      runQuestions = shuffle(questions);
      currentIndex = 0;
      score = 0;
      songResults = [];
      window.QMProgress?.reset(game.querySelector("[data-score]"));
      answered = false;
      artistStart.classList.add("hidden");
      end.classList.add("hidden");
      game.classList.remove("hidden");
      renderQuestion();
    }
    function renderSongRecap(container, items) {
      let recap=container.querySelector('.qm-song-recap'); if(!recap){recap=document.createElement('div');recap.className='qm-song-recap';container.querySelector('.panel-content')?.appendChild(recap);}
      recap.replaceChildren(...items.map((item,index)=>{const row=document.createElement('div');row.className='qm-song-recap-row '+(item.correct?'is-correct':'is-incorrect');const image=document.createElement('img');image.className='qm-song-recap-cover';image.alt='Pochette de '+item.title;image.loading='lazy';if(item.coverUrl)image.src=item.coverUrl;else image.hidden=true;const copy=document.createElement('span');copy.className='qm-song-recap-copy';const title=document.createElement('strong');title.textContent=item.title;const artist=document.createElement('small');artist.textContent=item.label||item.artist;copy.append(title,artist);const result=document.createElement('span');result.className='qm-song-recap-result';result.textContent=item.correct?'✓':'✕';row.append(image,copy,result);row.setAttribute('aria-label','Question '+(index+1)+' : '+item.title+', '+(item.correct?'bonne réponse':'mauvaise réponse'));return row;}));
    }
    function finish() {
    quizTimer.stop();
      requestVersion += 1;
      stopAudio();
      inQuiz = false;
      game.classList.add("hidden");
      artistStart.classList.add("hidden");
      end.classList.remove("hidden");
      end.querySelector("[data-final-score]").textContent = `Ton score : ${score} / 100`;
      renderSongRecap(end, songResults);
    window.QMProgress?.record(end.querySelector("[data-final-score]"),"artist:"+artist.name,score);
    }
    function leaveToDirectory() {
    quizTimer.stop();
      if (!inQuiz && game.classList.contains("hidden") && end.classList.contains("hidden")) return;
      requestVersion += 1;
      inQuiz = false;
      stopAudio();
      game.classList.add("hidden");
      end.classList.add("hidden");
      artistStart.classList.remove("hidden");
    }

    card.querySelector("button").addEventListener("click", start);
    passButton.addEventListener("click", () => answer("", true));
    nextButton.addEventListener("click", () => {
      if (!answered) return;
      if (currentIndex < runQuestions.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else finish();
    });
    playButton.addEventListener("click", async () => {
      if (!currentTrack?.preview || answered) return;
      if (audio.paused) {
        try { await audio.play(); }
        catch { setStatus("La lecture de l’extrait a échoué. Tu peux répondre ou passer.", "error"); }
      } else audio.pause();
    });
    audio.addEventListener("play", () => { if (!answered) quizTimer.start(); playButton.textContent = "⏸ Pause"; });
    audio.addEventListener("pause", () => { if (currentTrack?.preview && !answered) playButton.textContent = "▶ Lire l’extrait"; });
    audio.addEventListener("ended", () => { if (!answered) playButton.textContent = "▶ Rejouer l’extrait"; });
    audio.addEventListener("error", () => {
      if (!currentTrack) return;
      setStatus("L’extrait Deezer est indisponible ou a expiré. Tu peux répondre ou passer.", "error");
      playButton.disabled = true;
      playButton.textContent = "Extrait indisponible";
    });
    end.querySelector("[data-restart]").addEventListener("click", start);
    end.querySelector("[data-directory]").addEventListener("click", leaveToDirectory);
    document.getElementById("artistDirectoryButton")?.addEventListener("click", leaveToDirectory);
    document.querySelectorAll(".category-tab").forEach((button) => button.addEventListener("click", leaveToDirectory));
    document.getElementById("chooseModeBtn")?.addEventListener("click", leaveToDirectory);
    window.addEventListener("pagehide", () => { inQuiz = false; requestVersion += 1; stopAudio(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && inQuiz) stopAudio(); });
  });
})();
