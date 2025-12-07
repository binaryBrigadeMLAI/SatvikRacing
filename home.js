
const drivers = [
  {
    name: "Lando Norris",
    nationality: "British",
    team: "McLaren",
    points: 390,
    wins2025: 5,
    podiums2025: 14,
    totalPoints: 523,
    totalPodiums: 23
  },
  {
    name: "Oscar Piastri",
    nationality: "Australian",
    team: "McLaren",
    points: 366,
    wins2025: 7,
    podiums2025: 14,
    totalPoints: 366,
    totalPodiums: 14
  },
  {
    name: "Max Verstappen",
    nationality: "Dutch",
    team: "Red Bull",
    points: 366,
    wins2025: 4,
    podiums2025: 9,
    totalPoints: 366,
    totalPodiums: 9
  },
  {
    name: "George Russell",
    nationality: "British",
    team: "Mercedes",
    points: 294,
    wins2025: 2,
    podiums2025: 8,
    totalPoints: 294,
    totalPodiums: 8
  },
  {
    name: "Charles Leclerc",
    nationality: "Monegasque",
    team: "Ferrari",
    points: 226,
    wins2025: 0,
    podiums2025: 5,
    totalPoints: 226,
    totalPodiums: 5
  },
  {
    name: "Lewis Hamilton",
    nationality: "British",
    team: "Ferrari",
    points: 152,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 152,
    totalPodiums: 0
  },
  {
    name: "Kimi Antonelli",
    nationality: "Italian",
    team: "Mercedes",
    points: 137,
    wins2025: 0,
    podiums2025: 1,
    totalPoints: 137,
    totalPodiums: 1
  },
  {
    name: "Alexander Albon",
    nationality: "Thai",
    team: "Williams",
    points: 73,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 73,
    totalPodiums: 0
  },
  {
    name: "Isack Hadjar",
    nationality: "French",
    team: "Racing Bulls",
    points: 51,
    wins2025: 0,
    podiums2025: 1,
    totalPoints: 51,
    totalPodiums: 1
  },
  {
    name: "Nico Hülkenberg",
    nationality: "German",
    team: "Sauber",
    points: 49,
    wins2025: 0,
    podiums2025: 1,
    totalPoints: 49,
    totalPodiums: 1
  },
  {
    name: "Carlos Sainz",
    nationality: "Spanish",
    team: "Williams",
    points: 48,
    wins2025: 0,
    podiums2025: 1,
    totalPoints: 48,
    totalPodiums: 1
  },
  {
    name: "Oliver Bearman",
    nationality: "British",
    team: "Haas",
    points: 41,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 41,
    totalPodiums: 0
  },
  {
    name: "Fernando Alonso",
    nationality: "Spanish",
    team: "Aston Martin",
    points: 40,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 40,
    totalPodiums: 0
  },
  {
    name: "Liam Lawson",
    nationality: "New Zealander",
    team: "Racing Bulls",
    points: 36,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 36,
    totalPodiums: 0
  },
  {
    name: "Esteban Ocon",
    nationality: "French",
    team: "Haas",
    points: 32,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 32,
    totalPodiums: 0
  },
  {
    name: "Lance Stroll",
    nationality: "Canadian",
    team: "Aston Martin",
    points: 32,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 32,
    totalPodiums: 0
  },
  {
    name: "Yuki Tsunoda",
    nationality: "Japanese",
    team: "Red Bull",
    points: 28,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 28,
    totalPodiums: 0
  },
  {
    name: "Pierre Gasly",
    nationality: "French",
    team: "Alpine",
    points: 22,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 22,
    totalPodiums: 0
  },
  {
    name: "Gabriel Bortoleto",
    nationality: "Brazilian",
    team: "Sauber",
    points: 19,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 19,
    totalPodiums: 0
  },
  {
    name: "Jack Doohan",
    nationality: "Australian",
    team: "Alpine",
    points: 0,
    wins2025: 0,
    podiums2025: 0,
    totalPoints: 0,
    totalPodiums: 0
  }
];

let ijd = drivers[Math.floor(Math.random() * drivers.length)];

console.log(ijd)

let gameTimerId = null;
let attempts = 0;
const maxAttempts = 8;
let gameOver = false;

function startClock() {
  const hEl = document.querySelector('.sdii3');
  const mEl = document.querySelector('.doi3i');
  const sEl = document.querySelector('.sidji');

  if (!hEl || !mEl || !sEl) {
    console.error("Clock elements missing!");
    return;
  }

  // reset display
  let h = 0;
  let m = 0;
  let s = 0;
  const pad = v => String(v).padStart(2, '0');
  function updateDisplay() {
    hEl.textContent = pad(h);
    mEl.textContent = pad(m);
    sEl.textContent = pad(s);
  }
  updateDisplay();

  // clear existing timer if any
  if (gameTimerId !== null) clearInterval(gameTimerId);
  gameTimerId = setInterval(() => {
    s++;
    if (s === 60) { s = 0; m++; }
    if (m === 60) { m = 0; h++; }
    updateDisplay();
  }, 1000);
}

document.querySelector('.ssd').addEventListener('click', function(){
    location.reload()
})

function theEnd(win) {
  // stop clock
  if (gameTimerId !== null) {
    clearInterval(gameTimerId);
    gameTimerId = null;
  }
  const overlay = document.querySelector('.dii3');
  if (!overlay) return;
  overlay.style.display = 'flex';
  const triesEl = overlay.querySelector('.difi4');
  const msgEl = overlay.querySelector('.ii3');
  if (triesEl) triesEl.textContent = String(attempts);
  if (msgEl) msgEl.textContent = win ? 'You guessed correctly!' : `Answer was: ${ijd.name}`;
  // mark game over and disable input to prevent further actions
  gameOver = true;
  const inputEl = document.querySelector('.sook3');
  if (inputEl) inputEl.disabled = true;
}

// start first game clock
startClock();

document.querySelector('.sid3qw').addEventListener('submit', function(e){
  e.preventDefault();
  if (gameOver) return; // ignore submissions after game end
  const raw = document.querySelector('.sook3').value || '';
  const nsa3me = raw.trim();
  if (!nsa3me) return; // ignore empty

  // find driver case-insensitively
  const idjfi = drivers.find(d => d.name.toLowerCase() === nsa3me.toLowerCase());
  if (!idjfi) {
    const notFoundEl = document.querySelector('.notfound');
    const inputEl = document.querySelector('.sook3');
    if (notFoundEl) notFoundEl.style.display = 'block';
    if (inputEl) inputEl.value = '';
    setTimeout(() => {
      if (notFoundEl) notFoundEl.style.display = 'none';
      if (inputEl) inputEl.value = '';
    }, 10000);
    return;
  }
    let difidjf = '';   
    if(ijd.name !== idjfi.name){
        difidjf = `            <p class="dfi4 bg">${idjfi.name}</p>
`;
    } else{
                difidjf = `            <p class="dfi4 bag">${idjfi.name}</p>
`;
    }
    let sdsd2 = ''
    if(ijd.nationality !== idjfi.nationality){
        sdsd2 = `            <p class="dfi4 bg">${idjfi.nationality}</p>
`;
    } else{
                sdsd2 = `            <p class="dfi4 bag">${idjfi.nationality}</p>
`;
    }
    let sd23 = ''
    if(ijd.team !== idjfi.team){
        sd23 = `            <p class="dfi4 bg">${idjfi.team}</p>
`;
    } else{
                sd23 = `            <p class="dfi4 bag">${idjfi.team}</p>
`;
    }
    let sd231 = ''
    if(ijd.wins2025 > idjfi.wins2025){
        sd231 = `            <p class="dfi4 bg">${idjfi.wins2025}↑</p>
`;
    } else if(ijd.wins2025 < idjfi.wins2025){
                sd231 = `            <p class="dfi4 bg">${idjfi.wins2025}↓</p>
`;
    } else{
                        sd231 = `            <p class="dfi4 bag">${idjfi.wins2025}</p>
`;
    }
    let sd2331 = ''
    if(ijd.points > idjfi.points){
        sd2331 = `            <p class="dfi4 bg">${idjfi.points}↑</p>
`;
    } else if(ijd.points < idjfi.points){
                sd2331 = `            <p class="dfi4 bg">${idjfi.points}↓</p>
`;
    } else{
                        sd2331 = `            <p class="dfi4 bag">${idjfi.points}</p>
`;
    }
    let sd23331 = ''
    if(ijd.podiums2025 > idjfi.podiums2025){
        sd23331 = `            <p class="dfi4 bg">${idjfi.podiums2025}↑</p>
`;
    } else if(ijd.podiums2025 < idjfi.podiums2025){
                sd23331 = `            <p class="dfi4 bg">${idjfi.podiums2025}↓</p>
`;
    } else{
                        sd23331 = `            <p class="dfi4 bag">${idjfi.podiums2025}</p>
`;
    }
  document.querySelector('.isi2').insertAdjacentHTML('beforeend', `
    <div class="oi2j user-guess">
      ${difidjf}
      ${sdsd2}
      ${sd23}
      ${sd231}
      ${sd2331}
      ${sd23331}
    </div>
  `);

  // increment attempts and update display
  attempts += 1;
  const osokEl = document.querySelector('.osok2');
  if (osokEl) osokEl.textContent = String(attempts);

  // check win
  if (idjfi.name === ijd.name) {
    theEnd(true);
    return;
  }

  // check max attempts
  if (attempts >= maxAttempts) {
    theEnd(false);
    return;
  }
});

// Play again handler: reset game state
document.addEventListener('click', function(e){
  if (!e.target) return;
  if (e.target.classList && e.target.classList.contains('playAgain')) {
    // hide overlay
    const overlay = document.querySelector('.dii3');
    if (overlay) overlay.style.display = 'none';

    // clear user guesses
    const guesses = document.querySelectorAll('.isi2 .user-guess');
    guesses.forEach(g => g.remove());

    // reset attempts
    attempts = 0;
    const osokEl = document.querySelector('.osok2');
    if (osokEl) osokEl.textContent = String(attempts);

    // hide notfound message and clear input
    const notFoundEl = document.querySelector('.notfound');
    if (notFoundEl) notFoundEl.style.display = 'none';
    const inputEl = document.querySelector('.sook3');
    if (inputEl) inputEl.value = '';

    // pick new random driver
    ijd = drivers[Math.floor(Math.random() * drivers.length)];
    console.log('New target:', ijd);

    // restart clock
    startClock();
    // re-enable interactions
    gameOver = false;
    if (inputEl) inputEl.disabled = false;
  }
});
