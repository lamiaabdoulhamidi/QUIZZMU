(() => {
"use strict";
const BANK=window.QuizzmuGenreFreeTracks||{};
const VARIETE_HINTS={
  "Pour que tu m'aimes encore": "Ce morceau de la chanteuse québécoise a été écrit et composé par Jean-Jacques Goldman.",
  "Dernière danse": "Ce morceau est le premier single de cette chanteuse, également connue pour « Tourner dans le vide ».",
  "Je te donne": "Ce morceau est chanté en français et en anglais, en duo avec Michael Jones.",
  "Allumer le feu": "Ce morceau a été écrit par Zazie pour le célèbre rockeur français décédé en 2017.",
  "Ella, elle l'a": "Ce morceau rend hommage à la chanteuse américaine Ella Fitzgerald.",
  "La Bohème": "Ce morceau évoque les souvenirs de jeunesse à Montmartre d’un célèbre chanteur français d’origine arménienne.",
  "Avenir": "Cette chanteuse a été révélée par The Voice et a joué dans le film La Famille Bélier.",
  "La Vie en rose": "Cette chanteuse emblématique de la chanson française, surnommée « La Môme », est également connue pour « Non, je ne regrette rien ».",
  "Place des grands hommes": "Ce morceau raconte les retrouvailles d’un groupe d’amis dix ans plus tard.",
  "L'Aziza": "Ce morceau dénonce le racisme. Son interprète est décédé dans un accident d’hélicoptère en 1986.",
  "Je l'aime à mourir": "Ce morceau a notamment été repris par Shakira.",
  "Désenchantée": "Ce morceau sorti en 1991 est l’un des plus grands succès de la chanteuse, également connue pour « Libertine ».",
  "Savoir aimer": "Dans le clip de ce morceau, le chanteur utilise la langue des signes.",
  "Le Paradis blanc": "Ce chanteur, mari de France Gall, a également composé la comédie musicale Starmania avec Luc Plamondon.",
  "Joe le taxi": "La chanteuse n’avait que 14 ans lorsque ce morceau est sorti.",
  "On s'attache": "Ce chanteur s’est fait connaître grâce à la comédie musicale Le Roi Soleil.",
  "Je veux": "Dans ce morceau, la chanteuse explique que l’argent et le luxe ne font pas son bonheur.",
  "La Maladie d'amour": "Ce chanteur est également connu pour son morceau « Les Lacs du Connemara ».",
  "En apesanteur": "Ce morceau raconte une rencontre dans un ascenseur.",
  "À fleur de toi": "Cette chanteuse a réalisé de nombreuses collaborations avec Slimane.",
  "Foule sentimentale": "Dans ce morceau, le chanteur critique la société de consommation.",
  "La Javanaise": "L’interprète de ce morceau a formé un couple emblématique avec Jane Birkin.",
  "Tous les garçons et les filles": "Ce morceau sorti en 1962 évoque la solitude d’une jeune fille qui rêve de connaître l’amour.",
  "Lettre à France": "Ce morceau évoque le manque de son pays alors que le chanteur vit aux États-Unis.",
  "Ne me quitte pas": "Ce célèbre chanteur belge, décédé en 1978, est également connu pour « Amsterdam ».",
  "L'Aigle noir": "L’interprète de ce morceau était surnommée « La Dame en noir ».",
  "Osez Joséphine": "Ce chanteur est également connu pour son morceau « Gaby oh Gaby ».",
  "Amoureuse": "Cette chanteuse a été mariée au chanteur américain Stephen Stills.",
  "Week-end à Rome": "Le titre fait référence à un court séjour dans la capitale italienne.",
  "Un homme heureux": "Ce morceau est principalement accompagné au piano et figure sur l’album Sheller en solitaire."
};
const AFRO_HINTS={
  "AZAMAN": "Ce morceau est extrait de l’album HEIS, sorti en 2024.",
  "Last Last": "Ce morceau reprend un sample de He Wasn’t Man Enough de Toni Braxton.",
  "Water": "Ce morceau d’une chanteuse sud-africaine est devenu viral grâce à une danse avec de l’eau.",
  "Johnny": "Dans ce morceau, la chanteuse nigériane recherche un homme infidèle.",
  "Fall": "Le titre signifie « tomber » en anglais.",
  "Essence": "Ce morceau est une collaboration avec Tems et possède un remix avec Justin Bieber.",
  "4 Kampé": "Ce morceau aux sonorités haïtiennes possède un remix avec Burna Boy.",
  "Calm Down": "Ce morceau a connu un succès mondial grâce à sa collaboration avec Selena Gomez.",
  "Love Nwantiti": "Ce morceau d’un artiste nigérian est devenu viral sur TikTok en 2021.",
  "Magic in the Air": "Ce morceau est interprété par un groupe ivoirien également connu pour son titre Premier Gaou.",
  "Ye": "Ce morceau a bénéficié d’un regain de visibilité grâce à un album de Kanye West portant le même nom.",
  "Free Mind": "Cette chanteuse nigériane a également collaboré avec Wizkid et Drake.",
  "Lonely at the Top": "Le titre évoque la solitude que l’on peut ressentir malgré le succès.",
  "Soso": "Dans ce morceau, le chanteur nigérian demande à être libéré de sa douleur.",
  "Peru": "Ce morceau est une collaboration avec le chanteur britannique Ed Sheeran.",
  "Meuda": "L’artiste faisait auparavant partie du groupe 4Keus.",
  "Eloko Oyo": "Ce morceau reprend une chanson de l’artiste congolais Mabele Elisi.",
  "Personally": "Dans le clip, les deux frères rendent hommage à Michael Jackson.",
  "Tanzania": "Ce morceau d’amapiano porte le nom d’un pays d’Afrique de l’Est.",
  "Ojuelegba": "Le titre porte le nom d’un quartier de Lagos, au Nigeria.",
  "Anybody": "Ce morceau est extrait de l’album African Giant, sorti en 2019.",
  "Dumebi": "Ce morceau a contribué à révéler ce jeune artiste nigérian en 2019.",
  "Bad Influence": "Le titre signifie « mauvaise influence » en anglais.",
  "Sungba": "Ce morceau possède un remix en collaboration avec Burna Boy.",
  "Koroba": "Cette chanteuse nigériane a également collaboré avec Brandy sur le morceau « Somebody’s Son ».",
  "Leg Over": "Cet artiste nigérian a largement contribué à populariser le style Banku Music.",
  "A Flyé": "Cet artiste congolais a débuté sa carrière au sein du Quartier Latin de Koffi Olomidé.",
  "Jeje": "L’interprète de ce morceau est l’un des artistes tanzaniens les plus connus.",
  "Sponono": "Ce morceau d’amapiano réunit notamment Wizkid, Burna Boy et Cassper Nyovest."
};
const RNB_HINTS={
  "Let Me Love You": "Le titre signifie « Laisse-moi t’aimer » en anglais.",
  "So Sick": "Dans ce morceau, le chanteur explique qu’il ne supporte plus d’écouter des chansons d’amour.",
  "Umbrella": "Le titre signifie « parapluie » en anglais.",
  "No One": "L’interprète de ce morceau est une chanteuse américaine connue pour son talent au piano.",
  "Crazy in Love": "Ce morceau est une collaboration entre la chanteuse et son mari, un couple emblématique du milieu musical.",
  "Le temps": "Cet artiste a remporté Danse avec les stars en 2021.",
  "Reine": "L’interprète de ce morceau est le petit frère de Gims.",
  "À fleur de toi": "Cette chanteuse a réalisé de nombreuses collaborations avec Slimane.",
  "Ma philosophie": "La chanteuse a été révélée par l’émission Nouvelle Star en 2004.",
  "My Salsa": "Ce morceau est une collaboration avec le chanteur canadien Tory Lanez.",
  "Kiss It Better": "Ce morceau est extrait de l’album ANTI, sorti en 2016.",
  "Take You Down": "L’interprète de ce morceau est aussi connu pour ses talents de danseur.",
  "Don't": "Ce morceau a révélé l’artiste au grand public et figure sur son album TRAPSOUL.",
  "Playing Games": "Ce morceau reprend des éléments de Say My Name des Destiny’s Child.",
  "Snooze": "Justin Bieber apparaît dans le clip de ce morceau.",
  "C'est chelou": "Cette chanteuse est également connue pour son morceau « Tourner la page ».",
  "Parce qu'on vient de loin": "Ce chanteur est également connu pour son morceau « Seul au monde ».",
  "C'est trop": "Ce chanteur est également connu pour son morceau « Rossignol ».",
  "L'olivier": "Le titre fait référence à un arbre symbolisant notamment la paix.",
  "Jolie madame": "Ce morceau est une collaboration avec la chanteuse Ronisia.",
  "Focus": "Cette chanteuse américaine s’est fait connaître en entretenant le mystère autour de son identité.",
  "Get You": "Ce morceau est une collaboration avec la chanteuse Kali Uchis.",
  "Damage": "Ce morceau reprend un sample de Making Love in the Rain, sorti en 1987.",
  "Session 32": "Ce morceau dure moins de deux minutes et repose principalement sur une guitare acoustique.",
  "Persian Rugs": "Le titre signifie « tapis persans » en anglais.",
  "Exchange": "Ce morceau utilise un sample de Swing My Way de K.P. & Envyi.",
  "Thinkin Bout You": "Ce morceau avait initialement été écrit pour la chanteuse Bridget Kelly.",
  "Adorn": "Ce morceau a remporté le Grammy Award de la meilleure chanson R&B en 2013.",
  "Sure Thing": "Sorti en 2010, ce morceau a connu un regain de popularité grâce à TikTok plusieurs années plus tard.",
  "Come and See Me": "Drake participe à ce morceau et Kylie Jenner apparaît dans son clip."
};
const RAP_HINTS={
  "Au DD": "Le clip de ce morceau a été tourné sur la tour Eiffel.",
  "La vie qu'on mène": "Ce morceau est extrait de l’album Destin, sorti en 2019.",
  "HAINE&SEX": "L’artiste est l’une des figures majeures de la drill française.",
  "Bolide allemand": "Le titre fait référence à une voiture de sport.",
  "Réseaux": "Cet artiste a popularisé le mot « charo » dans le rap français.",
  "God's Plan": "Dans le clip, ce rappeur canadien distribue près d’un million de dollars dans la rue.",
  "SICKO MODE": "Drake participe à ce morceau, connu pour ses changements d’instrumentale.",
  "WAP": "Ce morceau est une collaboration entre deux rappeuses américaines.",
  "Not Like Us": "Ce morceau est né d’un clash avec Drake.",
  "Empire State of Mind": "En collaboration avec Alicia Keys, ce morceau rend hommage à New York.",
  "Macarena": "Le titre porte le nom d’une danse devenue mondialement célèbre dans les années 1990.",
  "Champs-Élysées": "Le titre fait référence à une célèbre avenue parisienne.",
  "On verra": "Ce morceau est extrait de son premier album solo, Feu.",
  "92i Veyron": "C’est l’un des morceaux les plus connus de ce rappeur du 92.",
  "Wati by Night": "Gims et Black M faisaient partie du groupe à l’origine de ce morceau.",
  "Bodak Yellow": "Ce morceau s’inspire du flow du rappeur Kodak Black.",
  "Mask Off": "Ce morceau est reconnaissable grâce à sa célèbre mélodie de flûte.",
  "Praise The Lord (Da Shine)": "Ce morceau est une collaboration avec le rappeur britannique Skepta.",
  "Super Bass": "Ce morceau a été popularisé notamment par Taylor Swift, qui l’avait rappé en interview.",
  "In Da Club": "Ce morceau d’un rappeur américain est souvent joué lors des anniversaires.",
  "Étoile": "Le titre désigne un astre visible dans le ciel.",
  "Uranus": "Le titre fait référence à la septième planète du système solaire.",
  "Kietu": "Le titre est une question écrite en langage phonétique.",
  "Binks to Binks 6": "Ce morceau fait partie d’une célèbre série de freestyles numérotés d’un rappeur français.",
  "Interlude": "Le titre désigne généralement une transition entre deux morceaux d’un album.",
  "Tuscan Leather": "Le titre est inspiré du nom d’un parfum de Tom Ford.",
  "Maria I'm Drunk": "Justin Bieber et Young Thug participent à ce morceau.",
  "FEAR.": "Dans ce morceau, le rappeur évoque ses peurs à 7, 17 et 27 ans.",
  "Codeine Crazy": "Ce morceau clôture la mixtape Monster, sortie en 2014.",
  "Saint Pablo": "Ce morceau a été ajouté à l’album The Life of Pablo après sa sortie initiale."
};
const POP_HINTS={
  "Billie Jean": "Ce morceau du roi de la pop est associé à sa célèbre danse, le moonwalk.",
  "Poker Face": "Le titre désigne une expression du visage qui ne laisse transparaître aucune émotion.",
  "Toxic": "Dans le clip, la chanteuse apparaît notamment en tenue d’hôtesse de l’air.",
  "Roar": "Dans le clip, la chanteuse se retrouve dans la jungle.",
  "Uptown Funk": "Ce morceau est une collaboration avec Bruno Mars.",
  "Hello": "Le titre signifie « Bonjour » en anglais.",
  "Blinding Lights": "Dans le clip, le chanteur porte sa célèbre veste rouge.",
  "Shake It Off": "Dans le clip, la chanteuse s’essaie à plusieurs styles de danse.",
  "Waka Waka (This Time for Africa)": "Ce morceau était l’hymne officiel de la Coupe du monde de football de 2010.",
  "Baby": "Ce morceau a été interprété par le chanteur canadien en collaboration avec Ludacris.",
  "Bad Romance": "Ce morceau est extrait de The Fame Monster, sorti en 2009.",
  "Thank U, Next": "Dans ce morceau, la chanteuse évoque plusieurs de ses anciens compagnons.",
  "Wrecking Ball": "Dans le clip, la chanteuse se balance sur une boule de démolition.",
  "Chandelier": "Le clip met en scène la jeune danseuse Maddie Ziegler.",
  "Perfect": "Ce morceau romantique possède une version en duo avec Beyoncé.",
  "New Rules": "Dans ce morceau, la chanteuse donne des conseils pour ne pas retourner avec son ex.",
  "Payphone": "Ce morceau est une collaboration avec le rappeur Wiz Khalifa.",
  "Rude Boy": "Ce morceau de la chanteuse barbadienne est extrait de l’album Rated R.",
  "Halo": "Ce morceau est extrait de l’album I Am... Sasha Fierce.",
  "Dark Horse": "Le clip de ce morceau s’inspire de l’Égypte antique.",
  "Human Nature": "Ce morceau du roi de la pop a été samplé par le rappeur Nas dans « It Ain’t Hard to Tell ».",
  "Marry the Night": "Ce morceau est extrait de l’album Born This Way.",
  "Frozen": "Dans le clip, la reine de la pop apparaît vêtue de noir dans un désert.",
  "Overprotected": "Dans ce morceau, la chanteuse exprime son envie de liberté et d’indépendance.",
  "Freedom! '90": "Le clip met en scène plusieurs mannequins célèbres, dont Naomi Campbell.",
  "Time After Time": "Cette chanteuse américaine est également connue pour « Girls Just Want to Have Fun ».",
  "Feel": "L’interprète de ce morceau faisait auparavant partie du groupe Take That.",
  "Beautiful": "Ce morceau transmet un message d’acceptation de soi.",
  "All Good Things (Come to an End)": "Ce morceau a notamment été coécrit par Chris Martin, le chanteur de Coldplay.",
  "Cool": "Cette chanteuse était également la chanteuse principale du groupe No Doubt."
};
const genres={pop:"Pop",rap:"Rap",rnb:"R&B",afro:"Afro",variete:"Variété française"};
let state=null,bypass=false,version=0;
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");
function edit(a,b){if(Math.abs(a.length-b.length)>2)return 99;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,p[j]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=n;}return p[b.length];}
function correct(input,title){const a=norm(input),b=norm(title);return !!a&&(a===b||edit(a,b)<=(b.length>=16?2:b.length>=5?1:0));}
// Accepte une réponse seule ou au milieu d'une saisie artiste + morceau,
// indépendamment de l'ordre, des accents, apostrophes, espaces et tirets.
function matchesPart(input,target){
  if(correct(input,target))return true;
  const words=norm(input).split(" ").filter(Boolean), expected=norm(target).split(" ").filter(Boolean);
  if(!words.length||!expected.length)return false;
  const compactExpected=expected.join("");
  const tolerance=compactExpected.length>=16?2:compactExpected.length>=6?1:0;
  for(let i=0;i<words.length;i++){
    const max=Math.min(words.length,i+expected.length+2);
    let joined="";
    for(let j=i;j<max;j++){
      joined+=words[j];
      if(Math.abs(joined.length-compactExpected.length)>tolerance)continue;
      if(joined===compactExpected||edit(joined,compactExpected)<=tolerance)return true;
    }
  }
  return false;
}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function mask(title){let first=false;return [...title].map(c=>{if(/[\p{L}\p{N}]/u.test(c)){if(!first){first=true;return c.toUpperCase();}return "_";}return c===" "?"  ":c;}).join(" ");}
function fetchJsonp(url){return new Promise((resolve,reject)=>{const cb="qmFree_"+Date.now()+"_"+Math.random().toString(36).slice(2),script=document.createElement("script");let done=false;const cleanup=()=>{clearTimeout(timeout);script.remove();try{delete window[cb];}catch{window[cb]=undefined;}};const fail=()=>{if(done)return;done=true;cleanup();reject(new Error("Deezer indisponible"));};window[cb]=data=>{if(done)return;done=true;cleanup();data&&!data.error?resolve(data):reject(new Error("Deezer indisponible"));};script.onerror=fail;script.src=url+(url.includes("?")?"&":"?")+"output=jsonp&callback="+encodeURIComponent(cb);const timeout=setTimeout(fail,10000);document.head.appendChild(script);});}
function exact(t,s){if(!t?.id||!t?.preview||!t?.artist?.name||!t?.title)return false;const n=norm(t.title.replace(/\s*(?:\(|\[)?(?:feat\.?|ft\.?|with)\s+.*$/i,""));if(n!==norm(s.title)||norm(t.artist.name)!==norm(s.artist))return false;if(s.featuring){const credits=[t.title,t.title_version,...(t.contributors||[]).map(p=>p?.name)].filter(Boolean).map(norm).join(" ");if(!credits.includes(norm(s.featuring)))return false;}return /^https:\/\//.test(t.preview);}
async function preview(s){const q=[s.title,s.artist,s.featuring].filter(Boolean).join(" ");const result=await fetchJsonp("https://api.deezer.com/search?q="+encodeURIComponent(q)+"&limit=25");const t=(result.data||[]).find(x=>exact(x,s));if(!t)throw Error("Morceau absent");const full=await fetchJsonp("https://api.deezer.com/track/"+encodeURIComponent(t.id));const x=full.data||full;if(!exact(x,s))throw Error("Morceau absent");return x;}
function panel(g){return document.querySelector("."+g+"-deezer-panel");}
function hideBase(g,hidden){const p=panel(g);if(!p)return;["heading","level-picker","attribution","play-area","final-area"].forEach(c=>{const x=p.querySelector("."+g+"-deezer-"+c)||p.querySelector("."+g+"-"+c);if(x)x.style.display=hidden?"none":"";});}
function clear(){version++;if(!state)return;if(state.timer)clearInterval(state.timer);if(state.audio){state.audio.pause();state.audio.removeAttribute("src");}const g=state.g;state.overlay?.remove();state=null;hideBase(g,false);}
function choice(g,l,original){clear();const p=panel(g);if(!p)return;hideBase(g,true);const el=document.createElement("div");el.className="genre-answer-picker";el.innerHTML='<h3>Comment veux-tu jouer ?</h3><p>'+genres[g]+' · '+l.charAt(0).toUpperCase()+l.slice(1)+'</p><div class="genre-answer-options"><button class="genre-answer-option" data-qcm type="button"><strong>🎵 QCM</strong><span>4 propositions · 15 secondes</span></button><button class="genre-answer-option" data-free type="button"><strong>✍️ Réponse libre</strong><span>Artiste + titre · 25 secondes</span></button></div>';p.appendChild(el);state={g,l,overlay:el};el.querySelector("[data-qcm]").onclick=()=>{clear();bypass=true;try{original.click();}finally{bypass=false;}};el.querySelector("[data-free]").onclick=()=>startFree(g,l);}
function startFree(g,l){clear();const p=panel(g);if(!p)return;hideBase(g,true);const songs=shuffle(BANK[g]?.[l]||[]);if(!songs.length)return;const el=document.createElement("div");el.className="genre-free-panel";el.innerHTML="\n<div class=\"genre-free-hud\">\n  <div class=\"genre-free-top\">\n    <div class=\"genre-free-hud-left\">\n      <span class=\"genre-free-tag\" data-genre-name></span>\n      <span class=\"genre-free-question\" data-round>Question 1 / 10</span>\n      <span class=\"score-badge genre-free-score\" data-score>0 / 100</span>\n    </div>\n    <span class=\"genre-free-timer\" data-clock role=\"timer\" aria-label=\"Temps restant\">25 s</span>\n  </div>\n  <div class=\"genre-free-timebar\" role=\"progressbar\" aria-label=\"Temps restant\" aria-valuemin=\"0\" aria-valuemax=\"25\" aria-valuenow=\"25\"><span data-timefill></span></div>\n</div>\n<div data-game class=\"genre-free-game\">\n  <p class=\"genre-free-intro\" data-status aria-live=\"polite\"></p>\n  <div class=\"hint-card artist-question-card\"><p class=\"hint-label\">QUESTION</p><h3>Quel est le titre du morceau et qui l’interprète ?</h3></div>\n  <div class=\"genre-free-listen\">\n    <span class=\"genre-free-listen-label\">ÉCOUTE L’EXTRAIT</span>\n    <button class=\"primary-btn\" data-play type=\"button\" disabled>▶ Lire l’extrait</button>\n    <audio preload=\"none\"></audio>\n  </div>\n  <div class=\"genre-free-found\" aria-label=\"Réponses à trouver\">\n    <div class=\"genre-free-found-row\"><span>ARTISTE</span><strong data-found-artist>?</strong></div>\n    <div class=\"genre-free-found-row\"><span>MORCEAU</span><strong data-found-title>?</strong></div>\n  </div>\n  <form class=\"genre-free-form\">\n    <div class=\"genre-free-entry\">\n      <input id=\"genreFreeGuess\" data-guess type=\"text\" placeholder=\"Écris ta réponse…\" aria-label=\"Nom de l’artiste ou titre du morceau\" autocomplete=\"off\" spellcheck=\"false\"/>\n      <button class=\"primary-btn genre-free-send\" type=\"submit\" aria-label=\"Envoyer la réponse\">➜</button>\n    </div>\n    <div class=\"genre-free-actions\">\n      <button class=\"ghost-btn\" data-hint type=\"button\">💡 Indice (−2 pts)</button>\n      <button class=\"ghost-btn\" data-skip type=\"button\">Passer</button>\n    </div>\n  </form>\n  <div class=\"genre-free-help hidden\" data-help>\n    <p class=\"genre-free-mask hidden\" data-h1></p>\n    <p class=\"hidden\" data-h2></p>\n  </div>\n  <p class=\"feedback genre-free-feedback\" data-feedback aria-live=\"polite\"></p>\n  <button class=\"primary-btn genre-free-next hidden\" data-next type=\"button\">Question suivante →</button>\n</div>\n<div class=\"genre-free-final genre-free-final-area hidden\" data-final>\n  <span class=\"badge success\">FIN DE PARTIE</span>\n  <h2>Partie terminée !</h2>\n  <p id=\"genreFreeFinalScore\" data-final-score>Ton score final : 0 / 100 points.</p>\n  <div class=\"qm-song-recap\" data-recap aria-label=\"Récapitulatif des morceaux\"></div>\n  <button class=\"primary-btn\" data-replay type=\"button\">Rejouer ce niveau</button>\n</div>\n<p class=\"genre-free-attribution\">Extraits de 30 secondes fournis par <a href=\"https://www.deezer.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Deezer</a>.</p>";p.appendChild(el);
el.querySelector("[data-genre-name]").textContent=genres[g].toLocaleUpperCase("fr");
const $=selector=>el.querySelector(selector),audio=$("audio"),play=$("[data-play]"),guessInput=$("[data-guess]"),foundArtist=$("[data-found-artist]"),foundTitle=$("[data-found-title]"),submitButton=$('form button[type="submit"]'),hint=$("[data-hint]"),next=$("[data-next]"),skip=$("[data-skip]");
const s={g,l,overlay:el,audio,songs,index:0,score:0,results:[],timer:null,remaining:25,started:false,done:false,hints:0,song:null,track:null,artistFound:false,titleFound:false};state=s;const v=++version;const live=()=>state===s&&version===v;
function stop(){if(s.timer)clearInterval(s.timer);s.timer=null;audio.pause();audio.removeAttribute("src");audio.load();}
function clock(){const remaining=Math.max(0,s.remaining),bar=$("[data-timefill]"),track=$(".genre-free-timebar");$("[data-clock]").textContent=remaining+" s";$("[data-clock]").style.color=remaining<=5?"#ff8195":"";bar.style.width=(remaining/25*100)+"%";bar.classList.toggle("is-urgent",remaining<=5);track.setAttribute("aria-valuenow",String(remaining));}
function startTimer(){if(s.started||s.done)return;s.started=true;hint.disabled=false;s.timer=setInterval(()=>{s.remaining--;clock();if(s.remaining<=0)finish(false,true);},1000);}
function status(t,kind=""){$("[data-status]").textContent=t;$("[data-status]").className="genre-free-intro "+kind;}
function showFound(){foundArtist.textContent=s.artistFound?s.song.artist:"?";foundTitle.textContent=s.titleFound?s.song.title:"?";foundArtist.classList.toggle("is-found",s.artistFound);foundTitle.classList.toggle("is-found",s.titleFound);}
function finish(_ok,timeout=false){if(!live()||s.done||!s.song)return;s.done=true;stop();guessInput.disabled=true;submitButton.disabled=true;hint.disabled=true;skip.disabled=true;play.disabled=true;const basePoints=(s.artistFound?5:0)+(s.titleFound?5:0);const points=Math.max(0,basePoints-(s.hints?2:0));s.score+=points;s.results.push({title:s.song.title,artist:s.song.artist,coverUrl:s.track?.album?.cover_medium||s.track?.album?.cover_big||s.track?.album?.cover||'',correct:basePoints===10});window.QMProgress?.answer($("[data-score]"),basePoints===10);$("[data-score]").textContent=s.score+" / 100";showFound();const feedback=$("[data-feedback]");feedback.textContent=(basePoints===10?"Réponse complète ! +"+points+" points. ":basePoints===5?"Réponse partielle ! +"+points+" points. ":timeout?"Temps écoulé ! Aucun point. ":"Aucun point cette fois. ")+"Réponse : « "+s.song.title+" » — "+s.song.artist+".";feedback.className="feedback genre-free-feedback "+(points?"success":"error");window.QuizzmuReactions?.show(feedback,points>0);const coverUrl=s.track?.album?.cover_medium||s.track?.album?.cover_big||s.track?.album?.cover;if(coverUrl){const figure=document.createElement("figure");figure.className="genre-answer-cover";const image=document.createElement("img");image.src=coverUrl;image.alt="Pochette de l’album "+s.song.title;image.loading="eager";image.decoding="async";image.onerror=()=>figure.remove();figure.appendChild(image);const reveal=document.createElement("div");reveal.className="genre-answer-reveal";feedback.before(reveal);reveal.append(feedback,figure);}next.textContent=s.index===s.songs.length-1?"Voir mon score →":"Question suivante →";next.classList.remove("hidden");next.scrollIntoView({behavior:"smooth",block:"nearest"});}
async function question(){if(!live())return;stop();s.done=false;s.started=false;s.hints=0;s.artistFound=false;s.titleFound=false;s.remaining=25;clock();guessInput.value="";showFound();guessInput.disabled=true;submitButton.disabled=true;hint.disabled=true;skip.disabled=true;hint.textContent="💡 Indice (−2 pts)";$("[data-h1]").classList.add("hidden");$("[data-h2]").classList.add("hidden");$("[data-help]").classList.add("hidden");const feedback=$("[data-feedback]");feedback.textContent="";const oldReveal=el.querySelector(".genre-answer-reveal");if(oldReveal){oldReveal.before(feedback);oldReveal.remove();}s.track=null;next.classList.add("hidden");play.disabled=true;play.textContent="Chargement…";$("[data-round]").textContent="Question "+(s.index+1)+" / "+s.songs.length;$("[data-score]").textContent=s.score+" / 100";s.song=s.songs[s.index];status("Recherche de l’extrait sur Deezer…");const song=s.song;try{const track=await preview(song);if(!live()||s.song!==song)return;s.track=track;audio.src=track.preview;audio.load();play.disabled=false;play.textContent="▶ Lire l’extrait";guessInput.disabled=false;submitButton.disabled=false;hint.disabled=true;skip.disabled=false;status("");}catch{if(!live())return;status("Extrait indisponible. Recherche d’un autre morceau…","error");s.songs.splice(s.index,1);if(s.songs.length===0){status("Aucun extrait disponible. Réessaie plus tard.","error");next.textContent="Réessayer →";next.classList.remove("hidden");return;}if(s.index>=s.songs.length)s.index=0;question();}}
function final(){stop();const recap=$("[data-recap]");recap.replaceChildren(...s.results.map((item,index)=>{const row=document.createElement('div');row.className='qm-song-recap-row '+(item.correct?'is-correct':'is-incorrect');const image=document.createElement('img');image.className='qm-song-recap-cover';image.alt='Pochette de '+item.title;image.loading='lazy';if(item.coverUrl)image.src=item.coverUrl;else image.hidden=true;const copy=document.createElement('span');copy.className='qm-song-recap-copy';const title=document.createElement('strong');title.textContent=item.title;const artist=document.createElement('small');artist.textContent=item.artist;copy.append(title,artist);const result=document.createElement('span');result.className='qm-song-recap-result';result.textContent=item.correct?'✓':'✕';row.append(image,copy,result);row.setAttribute('aria-label','Morceau '+(index+1)+' : '+item.title+', '+(item.correct?'bonne réponse':'mauvaise réponse'));return row;}));$("[data-game]").classList.add("hidden");$(".genre-free-hud").classList.add("hidden");$("[data-final-score]").textContent="Ton score final : "+s.score+" / 100 points.";window.QMProgress?.record($("[data-final-score]"),"free:"+g+":"+l,s.score);$("[data-final]").classList.remove("hidden");window.scrollTo(0,0);}
$("form").onsubmit=e=>{e.preventDefault();if(!live()||s.done||!s.song||!s.started){if(!s.started)status("Lance l’extrait pour commencer.","error");return;}const guess=guessInput.value.trim();if(!guess)return;let found=false;if(!s.artistFound&&(matchesPart(guess,s.song.artist)||(s.g==="pop"&&s.song.title==="Uptown Funk"&&matchesPart(guess,"Bruno Mars")))){s.artistFound=true;found=true;}if(!s.titleFound&&(matchesPart(guess,s.song.title)||(s.g==="pop"&&s.song.title==="Waka Waka (This Time for Africa)"&&matchesPart(guess,"Waka Waka"))||(s.g==="pop"&&s.song.title==="All Good Things (Come to an End)"&&matchesPart(guess,"All Good Things")))){s.titleFound=true;found=true;}guessInput.value="";showFound();if(s.artistFound&&s.titleFound){finish(true);return;}status(found?"Bien joué ! Continue pour trouver l’autre réponse.":"Pas encore, essaie une autre réponse.",found?"success":"error");};skip.onclick=()=>finish(false,true);
hint.onclick=()=>{if(!live()||s.done||!s.song||!s.started||s.hints>=1)return;s.hints=1;$("[data-help]").classList.remove("hidden");$("[data-h1]").textContent="Indice : "+((s.g==="pop" && POP_HINTS[s.song.title]) || (s.g==="rap" && RAP_HINTS[s.song.title]) || (s.g==="rnb" && RNB_HINTS[s.song.title]) || (s.g==="variete" && VARIETE_HINTS[s.song.title]) || (s.g==="afro" && (s.l==="moyen" && s.song.title==="Johnny" ? "Cette chanteuse nigériane est également connue pour son morceau « Tangerine »." : AFRO_HINTS[s.song.title])) || (s.titleFound?"L’artiste commence par « "+s.song.artist.charAt(0).toUpperCase()+" ».":mask(s.song.title)));$("[data-h1]").classList.remove("hidden");hint.textContent="💡 Indice utilisé (−2 pts)";hint.disabled=true;};
play.onclick=async()=>{if(s.done||play.disabled)return;if(!audio.paused){audio.pause();return;}try{await audio.play();startTimer();play.textContent="⏸ Pause";}catch{status("Impossible de lire cet extrait. Réessaie.","error");}};
audio.onpause=()=>{if(live()&&!s.done)play.textContent="▶ Lire l’extrait";};
audio.onended=()=>{if(live()&&!s.done)play.textContent="▶ Réécouter l’extrait";};
next.onclick=()=>{if(!live())return;if(s.songs.length===0){startFree(g,l);return;}if(!s.done)return;if(++s.index>=s.songs.length)final();else question();};
$("[data-replay]").onclick=()=>startFree(g,l);
question();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-rap-level],[data-rnb-level],[data-afro-level],[data-variete-level],[data-pop-level]");if(!b||bypass)return;const g=Object.keys(genres).find(x=>b.hasAttribute("data-"+x+"-level"));if(!g)return;e.preventDefault();e.stopImmediatePropagation();choice(g,b.getAttribute("data-"+g+"-level"),b);},true);
document.addEventListener("click",e=>{if(!state)return;const b=e.target.closest("button");if(b&&b.matches(".rap-back-button,.rnb-back-button,.afro-back-button,.variete-back-button,.pop-back-button,#chooseModeBtn,.genre-btn,[data-open-mode],.category-tab"))clear();},true);
window.addEventListener("pagehide",clear);
})();