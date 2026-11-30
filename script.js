// Avengers: Doomsday release date
const releaseDate = new Date("December 18, 2026 00:00:00").getTime();

function updateTimer() {
  const now = new Date().getTime();
  const diff = releaseDate - now;

  if (diff <= 0) {
    document.getElementById("days").innerText = 0;
    document.getElementById("hours").innerText = 0;
    document.getElementById("minutes").innerText = 0;
    document.getElementById("seconds").innerText = 0;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);

// --- PART 1: DOOM-OS BOOT SEQUENCE ---
const outputEl = document.getElementById("output");
const formEl = document.getElementById("cmd-form");
const inputEl = document.getElementById("cmd-input");
const terminalEl = document.getElementById("terminal");
const threatTagEl = document.getElementById("threat-tag");

function printLine(text, className = "") {
  const div = document.createElement("div");
  if (className) div.className = className;
  div.textContent = text;
  outputEl.appendChild(div);
  terminalEl.scrollTop = terminalEl.scrollHeight;
  return div;
}

const BOOT_LINES = [
  "[0.0014] Booting DOOM-OS v4.19 // Castle Doomstadt...",
  "[0.0640] Verifying Latverian encryption [OK]",
  "[0.1422] Blocking Baxter Building telemetry [OK]",
  "[0.2980] Temporal lock synced with Doomsday countdown [OK]",
  "ACCESS GRANTED. Type 'help' to see available commands."
];

async function runBoot() {
  for (let i = 0; i < BOOT_LINES.length; i++) {
    const line = BOOT_LINES[i];
    const cls = i === BOOT_LINES.length - 1 ? "line-green" : "line-dim";
    const el = printLine("", cls);

    for (let c = 0; c < line.length; c++) {
      el.textContent += line[c];
      await new Promise((r) => setTimeout(r, 12));
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  inputEl.disabled = false;
  inputEl.focus();
}

terminalEl.addEventListener("click", () => {
  if (!inputEl.disabled) inputEl.focus();
});

runBoot();

// --- PART 2: INTERACTIVE COMMANDS & INCURSION MODE ---
const COMMANDS = {
  help: () => [
    "AVAILABLE COMMANDS:",
    "  help       - List all terminal commands",
    "  countdown  - Read exact temporal lock status",
    "  cast       - Open classified cast dossier",
    "  incursion  - Trigger multiverse incursion alert",
    "  stabilize  - Restore normal containment",
    "  clear      - Clear terminal screen",
    "  [SECRETS]  - Try hidden keywords: latveria, stark, reed, sudo"
  ],
  countdown: () => {
    const d = document.getElementById("days").innerText;
    const h = document.getElementById("hours").innerText;
    const m = document.getElementById("minutes").innerText;
    const s = document.getElementById("seconds").innerText;
    return [
      `TEMPORAL LOCK: ${d}D ${h}H ${m}M ${s}S remaining.`,
      "STATUS: Multiversal convergence irreversible."
    ];
  },
  cast: () => [
    "CLASSIFIED DOSSIER // TARGETS:",
    "  > Victor von Doom   :: Robert Downey Jr.",
    "  > Reed Richards     :: Pedro Pascal",
    "  > Sue Storm         :: Vanessa Kirby",
    "  > Johnny Storm      :: Joseph Quinn",
    "  > Ben Grimm         :: Ebon Moss-Bachrach",
    "  > Sam Wilson        :: Anthony Mackie"
  ],
  incursion: () => {
    document.body.classList.add("incursion-mode");
    threatTagEl.textContent = "[CRITICAL]";
    return [
      "!!! WARNING: MULTIVERSAL INCURSION DETECTED !!!",
      "EARTH-616 BOUNDARY INTEGRITY DROPPING RAPIDLY.",
      "Type 'stabilize' to restore containment."
    ];
  },
  stabilize: () => {
    document.body.classList.remove("incursion-mode");
    threatTagEl.textContent = "[NOMINAL]";
    return ["[OK] Containment field stabilized. Telemetry nominal."];
  },
  latveria: () => [
    "ALL HAIL DOOM. Crime: 0%. Sovereignty: 100%."
  ],
  stark: () => [
    "ERROR 404: 'Tony Stark' record overwritten by Victor von Doom."
  ],
  reed: () => [
    "ACCESS BLOCKED: Do not mention Richards inside Castle Doomstadt."
  ],
  sudo: () => [
    "Nice try. There is only one root user in Latveria."
  ]
};

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = inputEl.value.trim();
  if (!raw) return;

  printLine(`victor@latveria:~$ ${raw}`, "line-gold");
  inputEl.value = "";

  const cmd = raw.toLowerCase();

  if (cmd === "clear") {
    outputEl.innerHTML = "";
    return;
  }

  if (COMMANDS[cmd]) {
    const style = cmd === "incursion" ? "line-alert" : "";
    COMMANDS[cmd]().forEach((line) => printLine(line, style));
  } else {
    printLine(`Unknown command: '${raw}'. Type 'help' for commands.`, "line-dim");
  }
});
