// Telegram Mini App bootstrap + app-level state

const HEARTWINS_LOCAL_KEY = 'heartwins_miniapp_state';

const defaultState = {
  awarenessScore: 0,
  lastBreathCompletedAt: null,
  currentChakra: 'anahata'
};

let hwState = { ...defaultState };

function loadState() {
  try {
    const raw = localStorage.getItem(HEARTWINS_LOCAL_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    hwState = { ...defaultState, ...parsed };
  } catch (e) {
    console.warn('Failed to parse local state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(HEARTWINS_LOCAL_KEY, JSON.stringify(hwState));
  } catch (e) {
    console.warn('Failed to save local state:', e);
  }
}

function updateAwarenessUI() {
  const el = document.getElementById('awarenessScore');
  if (el) {
    el.textContent = hwState.awarenessScore.toFixed(2);
  }
}

function initTelegram() {
  if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    try {
      tg.expand();
    } catch (e) {}

    const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
    const greet = document.getElementById('tgUserGreeting');
    if (greet && user) {
      greet.textContent = `@${user.username || user.first_name || 'гость'}`;
    } else if (greet) {
      greet.textContent = 'гость · offline';
    }
  } else {
    const greet = document.getElementById('tgUserGreeting');
    if (greet) {
      greet.textContent = 'web preview · без Telegram';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateAwarenessUI();
  initTelegram();
});

window.hwState = hwState;
window.hwUpdateAwarenessUI = updateAwarenessUI;
window.hwSaveState = saveState;
