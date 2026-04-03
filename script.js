// ====================== CONFIG & DATA ======================
let team1Score = 0;
let team2Score = 0;
let team1Name = "Team 1";
let team2Name = "Team 2";
let winScore = 10;
let timerDuration = 60;
let useTimer = true;
let currentTimer = null;
let selectedTeam = null;

// ====================== VERTALINGEN ======================
const translations = {
  nl: {
    title: "Wavelength",
    newCard: "🎴 Nieuw kaartje",
    startTimer: "⏱ Start Timer",
    skipTimer: "⏭ Timer skippen",
    giveToTeam1: "Geef punten aan Team 1",
    giveToTeam2: "Geef punten aan Team 2",
    zeroPoints: "0 Punten (fout)",
    team1: "Team 1",
    team2: "Team 2",
    settings: "⚙️ Instellingen",
    winScoreLabel: "Punten om te winnen",
    timerLabel: "Tijd per ronde (seconden)",
    useTimerLabel: "Timer gebruiken",
    newGame: "♻️ Nieuw spel",
    save: "Opslaan",
    back: "Terug"
  }
};

function t(key) {
  return translations.nl[key] || key;
}

// ====================== 60+ KAARTJES ======================
const cards = [
  { left: "Meisjesnaam", right: "Jongensnaam" },
  { left: "Heet", right: "Koud" }, { left: "Verleden", right: "Toekomst" },
  { left: "Goed", right: "Slecht" }, { left: "Donker", right: "Licht" },
  { left: "Hard", right: "Zacht" }, { left: "Luid", right: "Stil" },
  { left: "Snel", right: "Langzaam" }, { left: "Gelukkig", right: "Verdrietig" },
  { left: "Zoet", right: "Zuur" }, { left: "Groot", right: "Klein" },
  { left: "Chaos", right: "Orde" }, { left: "Begin", right: "Einde" },
  { left: "Stad", right: "Natuur" }, { left: "Vriendschap", right: "Liefde" },
  { left: "Dood", right: "Leven" }, { left: "Succes", right: "Mislukking" },
  { left: "Oud", right: "Nieuw" }, { left: "Vrede", right: "Oorlog" },
  { left: "Koffie", right: "Thee" }, { left: "Kat", right: "Hond" },
  { left: "Zomer", right: "Winter" }, { left: "Internet", right: "Echte wereld" },
  { left: "Held", right: "Schurk" }, { left: "Pizza", right: "Sushi" },
  { left: "Vroeg", right: "Laat" }, { left: "Leuk", right: "Saai" },
  { left: "Luxueus", right: "Simpel" }, { left: "Vuur", right: "Water" },
  { left: "Wetenschap", right: "Magie" }, { left: "Introvert", right: "Extrovert" },
  { left: "Netflix", right: "Bioscoop" }, { left: "Romantisch", right: "Praktisch" },
  { left: "Muziek", right: "Stilte" }, { left: "Avontuur", right: "Veiligheid" },
  { left: "Zoete snack", right: "Hartige snack" }, { left: "Morgen", right: "Gisteren" },
  { left: "Optimistisch", right: "Pessimistisch" }, { left: "Strand", right: "Bergen" },
  { left: "Spontaan", right: "Gepland" }, { left: "Klassiek", right: "Modern" },
  { left: "Stad", right: "Platteland" }, { left: "Boek", right: "Film" },
  { left: "Zon", right: "Regen" }, { left: "Huis", right: "Buiten" },
  { left: "Vliegen", right: "Zwemmen" }, { left: "Droom", right: "Realiteit" },
  { left: "Zoet", right: "Hartig" }, { left: "Beginner", right: "Expert" },
  { left: "Koud", right: "Warm" }, { left: "Actie", right: "Rust" },
  { left: "Social media", right: "Echte ontmoeting" }, { left: "Auto", right: "Fiets" },
  { left: "Feest", right: "Chillen" }, { left: "Vrolijk", right: "Serieus" },
  { left: "Berg", right: "Zee" }, { left: "Kunst", right: "Wetenschap" },
  { left: "Honger", right: "Vol" }, { left: "Weekend", right: "Werkdag" },
  { left: "Telefoon", right: "Geen telefoon" }, { left: "Lachen", right: "Huilen" }
];

// ====================== TUTORIAL ======================
const tutorialSlides = [
  { title: "Welkom bij Wavelength!", text: "Een superleuk party-spel waarbij je elkaars gedachten moet lezen met een spectrum!" },
  { title: "Hoe werkt een ronde?", text: "1. Trek een kaart\n2. Geef een hint\n3. Het team bespreekt en zet de wijzer op het IRL draaibord" },
  { title: "Punten", text: "Na de timer kies je welk team punten krijgt\nen daarna kies je 1, 2 of 3 punten.\n0 punten als het helemaal fout was." },
  { title: "Veel plezier!", text: "Gebruik je fysieke draaibord en geniet met je vrienden!" }
];

let tutorialPage = 0;

function renderTutorial() {
  const app = document.getElementById('app');
  const slide = tutorialSlides[tutorialPage];

  app.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-zinc-950">
      <h1 class="text-5xl font-bold mb-8">${slide.title}</h1>
      <div class="max-w-md bg-zinc-900 p-8 rounded-3xl mb-12 leading-relaxed text-lg">
        ${slide.text.replace(/\n/g, '<br><br>')}
      </div>
      <div class="flex flex-col gap-4 w-full max-w-xs">
        ${tutorialPage < tutorialSlides.length - 1 
          ? `<button onclick="nextTutorialPage()" class="bg-white text-black py-6 rounded-3xl text-2xl font-bold">Volgende</button>`
          : `<button onclick="startGame()" class="bg-emerald-500 py-6 rounded-3xl text-2xl font-bold">Start het spel!</button>`
        }
        <button onclick="startGame()" class="py-4 text-zinc-400 text-lg">Overslaan</button>
      </div>
    </div>
  `;
}

function nextTutorialPage() {
  tutorialPage++;
  renderTutorial();
}

// ====================== MAIN APP ======================
function startGame() {
  renderApp();
}

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="flex justify-between items-center mb-6 px-2">
      <h1 class="text-4xl font-bold">${t('title')}</h1>
      <div class="flex gap-2">
        <button onclick="showSettingsScreen()" class="px-5 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl text-lg">${t('settings')}</button>
        <button onclick="resetGame()" class="px-5 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl text-lg">${t('newGame')}</button>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 mb-8 px-2">
      <div onclick="editTeamName(1)" class="bg-zinc-900 p-6 rounded-3xl text-center cursor-pointer active:scale-95 transition">
        <div class="text-emerald-400 text-sm mb-1">${team1Name}</div>
        <div id="score1" class="text-7xl font-bold">${team1Score}</div>
      </div>
      <div onclick="editTeamName(2)" class="bg-zinc-900 p-6 rounded-3xl text-center cursor-pointer active:scale-95 transition">
        <div class="text-emerald-400 text-sm mb-1">${team2Name}</div>
        <div id="score2" class="text-7xl font-bold">${team2Score}</div>
      </div>
    </div>

    <div id="game-area" class="px-2"></div>
  `;
  renderGameArea();
}

function renderGameArea() {
  document.getElementById('game-area').innerHTML = `
    <button onclick="drawNewCard()" class="w-full bg-white text-black py-8 rounded-3xl text-3xl font-bold mb-8 active:scale-95 transition">
      ${t('newCard')}
    </button>

    <div id="card-display" class="hidden bg-zinc-900 rounded-3xl p-10 text-center mb-8">
      <div id="spectrum" class="text-4xl font-bold mb-12"></div>
      <button onclick="startTimerAfterCard()" class="w-full bg-emerald-500 hover:bg-emerald-600 py-8 rounded-3xl text-3xl font-bold active:scale-95 transition">
        ${t('startTimer')}
      </button>
    </div>

    <div id="timer-area" class="hidden">
      <div class="bg-zinc-900 rounded-3xl p-6 mb-6">
        <div class="flex justify-between text-lg mb-3">
          <span>Tijd over</span>
          <span id="time-left" class="font-bold">60</span>
        </div>
        <div class="h-4 bg-zinc-800 rounded-full overflow-hidden">
          <div id="timer-bar" class="h-4 bg-emerald-500 w-full transition-all"></div>
        </div>
      </div>
      <button onclick="skipTimer()" class="w-full py-5 bg-zinc-800 hover:bg-zinc-700 rounded-3xl text-xl">
        ${t('skipTimer')}
      </button>
    </div>

    <div id="team-choice" class="hidden grid grid-cols-2 gap-4">
      <button onclick="selectTeam(1)" class="bg-emerald-600 hover:bg-emerald-500 py-10 rounded-3xl text-2xl font-bold active:scale-95">
        ${t('giveToTeam1')}
      </button>
      <button onclick="selectTeam(2)" class="bg-emerald-600 hover:bg-emerald-500 py-10 rounded-3xl text-2xl font-bold active:scale-95">
        ${t('giveToTeam2')}
      </button>
      <button onclick="giveZeroPoints()" class="col-span-2 bg-zinc-700 hover:bg-zinc-600 py-8 rounded-3xl text-2xl font-bold active:scale-95">
        ${t('zeroPoints')}
      </button>
    </div>

    <div id="points-choice" class="hidden grid grid-cols-3 gap-4">
      <button onclick="giveSelectedPoints(1)" class="py-12 bg-zinc-800 hover:bg-zinc-700 rounded-3xl text-4xl font-bold active:scale-95">1</button>
      <button onclick="giveSelectedPoints(2)" class="py-12 bg-zinc-800 hover:bg-zinc-700 rounded-3xl text-4xl font-bold active:scale-95">2</button>
      <button onclick="giveSelectedPoints(3)" class="py-12 bg-zinc-800 hover:bg-zinc-700 rounded-3xl text-4xl font-bold active:scale-95">3</button>
    </div>
  `;
}

// ====================== GAME FLOW ======================
function drawNewCard() {
  const card = cards[Math.floor(Math.random() * cards.length)];
  document.getElementById('card-display').classList.remove('hidden');
  document.getElementById('spectrum').innerHTML = `${card.left} ——— ${card.right}`;

  document.getElementById('timer-area').classList.add('hidden');
  document.getElementById('team-choice').classList.add('hidden');
  document.getElementById('points-choice').classList.add('hidden');
}

function startTimerAfterCard() {
  document.getElementById('card-display').classList.add('hidden');
  if (useTimer) startTimer();
  else showTeamChoice();
}

function startTimer() {
  let timeLeft = timerDuration;
  document.getElementById('timer-area').classList.remove('hidden');

  if (currentTimer) clearInterval(currentTimer);

  currentTimer = setInterval(() => {
    timeLeft--;
    document.getElementById('time-left').textContent = timeLeft;
    document.getElementById('timer-bar').style.width = (timeLeft / timerDuration * 100) + '%';
    if (timeLeft <= 0) {
      clearInterval(currentTimer);
      showTeamChoice();
    }
  }, 1000);
}

function skipTimer() {
  if (currentTimer) clearInterval(currentTimer);
  showTeamChoice();
}

function showTeamChoice() {
  document.getElementById('timer-area').classList.add('hidden');
  document.getElementById('team-choice').classList.remove('hidden');
}

function selectTeam(team) {
  selectedTeam = team;
  document.getElementById('team-choice').classList.add('hidden');
  document.getElementById('points-choice').classList.remove('hidden');
}

function giveZeroPoints() {
  alert("0 punten toegekend");
  renderApp();
}

function giveSelectedPoints(points) {
  if (selectedTeam === 1) team1Score += points;
  else if (selectedTeam === 2) team2Score += points;

  checkWin();
  renderApp();
}

function checkWin() {
  if (team1Score >= winScore) alert(`🎉 ${team1Name} heeft gewonnen!`);
  if (team2Score >= winScore) alert(`🎉 ${team2Name} heeft gewonnen!`);
}

// ====================== SETTINGS ======================
function showSettingsScreen() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="p-6 max-w-md mx-auto">
      <div class="flex items-center justify-between mb-8">
        <button onclick="renderApp()" class="text-4xl">${t('back')}</button>
        <h1 class="text-3xl font-bold">${t('settings')}</h1>
      </div>
      <div class="bg-zinc-900 p-8 rounded-3xl space-y-8">
        <div>
          <label class="block text-zinc-400 mb-2">${t('team1')} naam</label>
          <input id="team1input" value="${team1Name}" class="w-full bg-zinc-800 p-5 rounded-2xl text-2xl">
        </div>
        <div>
          <label class="block text-zinc-400 mb-2">${t('team2')} naam</label>
          <input id="team2input" value="${team2Name}" class="w-full bg-zinc-800 p-5 rounded-2xl text-2xl">
        </div>
        <div>
          <label class="block text-zinc-400 mb-2">${t('winScoreLabel')}</label>
          <input id="wininput" type="number" value="${winScore}" class="w-full bg-zinc-800 p-5 rounded-2xl text-2xl">
        </div>
        <div>
          <label class="block text-zinc-400 mb-2">${t('timerLabel')}</label>
          <input id="timerinput" type="number" value="${timerDuration}" class="w-full bg-zinc-800 p-5 rounded-2xl text-2xl">
        </div>
        <div class="flex items-center gap-4 text-2xl">
          <input type="checkbox" id="timercheck" ${useTimer ? 'checked' : ''} class="w-6 h-6">
          <label for="timercheck">${t('useTimerLabel')}</label>
        </div>
      </div>
      <button onclick="saveSettings()" class="mt-10 w-full bg-white text-black py-7 rounded-3xl text-2xl font-bold">
        ${t('save')}
      </button>
    </div>
  `;
}

function saveSettings() {
  team1Name = document.getElementById('team1input').value || "Team 1";
  team2Name = document.getElementById('team2input').value || "Team 2";
  winScore = parseInt(document.getElementById('wininput').value) || 10;
  timerDuration = parseInt(document.getElementById('timerinput').value) || 60;
  useTimer = document.getElementById('timercheck').checked;

  localStorage.setItem('team1Name', team1Name);
  localStorage.setItem('team2Name', team2Name);
  localStorage.setItem('winScore', winScore);
  localStorage.setItem('timerDuration', timerDuration);
  localStorage.setItem('useTimer', useTimer);

  renderApp();
}

// ====================== OVERIGE ======================
function editTeamName(team) {
  const name = prompt(`Nieuwe naam voor ${team === 1 ? team1Name : team2Name}:`, team === 1 ? team1Name : team2Name);
  if (name) {
    if (team === 1) team1Name = name;
    else team2Name = name;
    renderApp();
  }
}

function resetGame() {
  if (confirm("Scores resetten en nieuw spel starten?")) {
    team1Score = 0;
    team2Score = 0;
    renderApp();
  }
}

// ====================== INIT ======================
function init() {
  team1Score = 0;
  team2Score = 0;

  // Laad instellingen
  if (localStorage.getItem('team1Name')) team1Name = localStorage.getItem('team1Name');
  if (localStorage.getItem('team2Name')) team2Name = localStorage.getItem('team2Name');
  if (localStorage.getItem('winScore')) winScore = parseInt(localStorage.getItem('winScore'));
  if (localStorage.getItem('timerDuration')) timerDuration = parseInt(localStorage.getItem('timerDuration'));
  if (localStorage.getItem('useTimer') !== null) useTimer = localStorage.getItem('useTimer') === 'true';

  tutorialPage = 0;
  renderTutorial();
}

window.onload = init;