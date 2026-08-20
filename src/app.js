import {
  SAVE_KEY, createInitialState, derive, record, applyElapsed, applyOffline,
  buyUpgrade, upgradeCost, encodeExport, decodeImport, validateState, logEntry,
  advanceStory, confirmChapter, touchStoryFragment, revealedStoryCombinations, resetState
} from './game.js';
import { MANIFEST, STORY_FRAGMENTS_BY_ID } from './content.js';

const $ = (selector) => document.querySelector(selector);
const number = new Intl.NumberFormat('ko-KR');
let state;
let lastUpdateAtMs = Date.now();
let logs = [];
let saveError = false;
let transitionTimer;

function readStoredState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const candidate = JSON.parse(raw);
    return validateState(candidate).ok ? candidate : null;
  } catch {
    return null;
  }
}

function persist(candidate, now = Date.now()) {
  const next = { ...candidate, lastSavedAtMs: now };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(next));
    state = next;
    saveError = false;
    return true;
  } catch {
    saveError = true;
    return false;
  }
}

function boot() {
  const now = Date.now();
  const stored = readStoredState();
  if (!stored) {
    state = createInitialState(now);
    persist(state, now);
  } else {
    const offline = applyOffline(stored, now).state;
    if (!persist(offline, now)) state = stored;
    addLog('system', offline === stored ? '저장된 기록을 불러왔습니다.' : '오프라인 기록을 반영했습니다.');
  }
  lastUpdateAtMs = now;
  updateStory(now);
  render();
}

function addLog(type, text) {
  logs = [logEntry(type, text), ...logs].slice(0, 10);
}

function tick(now = Date.now()) {
  const elapsedSec = Math.max(0, now - lastUpdateAtMs) / 1000;
  if (elapsedSec > 0 && state.upgrades.scribe > 0) {
    const result = applyElapsed(state, elapsedSec);
    state = result.state;
  }
  lastUpdateAtMs = now;
  updateStory(now);
}

function updateStory(now = Date.now()) {
  const result = advanceStory(state, now);
  if (!result.updated) return result;
  state = result.state;
  if (result.reason === 'chapter') showChapterTransition(result.fragment.chapter);
  addLog('story', result.reason === 'chapter' ? `${result.fragment.chapter} 챕터의 새 조각이 나타났습니다.` : '새로운 이야기 조각이 나타났습니다.');
  return result;
}

function showChapterTransition(chapterId) {
  const banner = $('#chapter-transition');
  const details = derive(state);
  if (!banner) return;
  banner.textContent = `${details.stageLabel} — 새로운 시대의 기록이 열렸습니다. ${details.currentGoal}`;
  banner.hidden = false;
  banner.classList.remove('is-active');
  void banner.offsetWidth;
  banner.classList.add('is-active');
  banner.focus({ preventScroll: true });
  clearTimeout(transitionTimer);
  transitionTimer = setTimeout(() => {
    banner.classList.remove('is-active');
    banner.hidden = true;
  }, 4200);
}

function checkpoint(now = Date.now()) {
  tick(now);
  const saved = persist(state, now);
  if (!saved) render();
  return saved;
}

function displayRecord() {
  const result = record(state, MANIFEST);
  state = result.state;
  updateStory();
  if (result.document) addLog('story', `새로운 흔적이 이어졌습니다: ${result.document.title}`);
  else addLog('record', `지식 ${number.format(result.amount)}을 기록했습니다.`);
  checkpoint();
  render();
}

function displayAdvanceChapter() {
  checkpoint();
  const result = confirmChapter(state);
  if (!result.confirmed) return render();
  state = result.state;
  updateStory();
  showChapterTransition(result.chapter.id);
  addLog('story', `${result.chapter.label}으로 넘어갔습니다. 새로운 기록을 시작합니다.`);
  checkpoint();
  render();
}

function displayUpgrade(id) {
  checkpoint();
  const result = buyUpgrade(state, id);
  if (result.purchased) {
    state = result.state;
    const names = { recordPower: '기록 효율', scribe: '필경사', archiveRoom: '보존실' };
    addLog('upgrade', `${names[id]} 레벨 ${state.upgrades[id]} 달성`);
    checkpoint();
  }
  render();
}

function resetGame() {
  if (!window.confirm('현재 기록과 업그레이드를 모두 지우고 처음부터 시작할까요?')) return;
  const now = Date.now();
  state = resetState(now);
  logs = [];
  saveError = false;
  lastUpdateAtMs = now;
  updateStory(now);
  persist(state, now);
  addLog('system', '새로운 기록을 시작했습니다.');
  render();
}

function render() {
  const details = derive(state);
  const currentStory = state.storyFragmentId ? STORY_FRAGMENTS_BY_ID.get(state.storyFragmentId) : null;
  $('#knowledge').textContent = number.format(state.knowledge);
  $('#rate').textContent = `${number.format(details.autoRatePerSec)} /초`;
  $('#stage').textContent = details.stageLabel;
  $('#goal').textContent = details.currentGoal;
  const advanceButton = $('#advance-chapter');
  advanceButton.hidden = !details.pendingChapter;
  if (details.pendingChapter) {
    advanceButton.textContent = `${details.pendingChapter.label}으로 이동`;
    advanceButton.setAttribute('aria-label', `${details.pendingChapter.label}으로 이동. 누적 지식 ${number.format(details.pendingChapter.threshold)}에 도달했습니다.`);
  }
  $('#story-chapter').textContent = `${details.stageLabel} · 이야기 조각`;
  $('#story-fragment').textContent = currentStory?.text ?? '아직 읽히지 않은 문장이 어둠 속에 남아 있습니다.';
  $('#story-fragment').disabled = !currentStory;
  $('#story-archive-count').textContent = `${state.storyArchiveIds.length}/5`;
  $('#story-archive').innerHTML = state.storyArchiveIds.map((id) => STORY_FRAGMENTS_BY_ID.get(id)).filter(Boolean).map((fragment) => `<li>${fragment.text}</li>`).join('') || '<li>터치해 보관한 조각이 없습니다.</li>';
  $('#story-combinations').innerHTML = revealedStoryCombinations(state).map((combination) => `<article class="combination"><h3>${combination.title}</h3><p>${combination.text}</p></article>`).join('') || '<p>두 개 이상의 조각이 맞물리면 더 긴 기록이 나타납니다.</p>';
  $('#save-status').textContent = saveError ? '저장 오류 — Export로 백업하세요.' : `자동 저장됨 · ${new Date(state.lastSavedAtMs).toLocaleTimeString('ko-KR')}`;

  $('#upgrades').innerHTML = ['recordPower', 'scribe', 'archiveRoom'].map((id) => {
    const names = { recordPower: '기록 효율', scribe: '필경사', archiveRoom: '보존실' };
    const effects = { recordPower: '기록하기 보상 +1', scribe: '초당 지식 +1', archiveRoom: '오프라인 상한 +2시간' };
    const level = state.upgrades[id];
    const maxed = id === 'archiveRoom' && level >= 8;
    const cost = maxed ? '최대 레벨' : `${number.format(upgradeCost(id, level))} 지식`;
    return `<div class="upgrade"><div><strong>${names[id]} Lv.${level}</strong><small>${effects[id]} · 비용 ${cost}</small></div><button type="button" data-upgrade="${id}" ${maxed ? 'disabled' : ''}>구매</button></div>`;
  }).join('');

  $('#event-log').innerHTML = logs.length ? logs.map((item) => `<li><span>${item.text}</span> <time>${new Date(item.at).toLocaleTimeString('ko-KR')}</time></li>`).join('') : '<li>아직 기록이 없습니다.</li>';
}

$('#record').addEventListener('click', displayRecord);
$('#advance-chapter').addEventListener('click', displayAdvanceChapter);
$('#story-fragment').addEventListener('click', () => {
  const result = touchStoryFragment(state, state.storyFragmentId);
  if (!result.touched) return;
  state = result.state;
  addLog('story', '이야기 조각을 터치한 지식에 남겼습니다.');
  checkpoint();
  render();
});
$('#upgrades').addEventListener('click', (event) => {
  const button = event.target.closest('[data-upgrade]');
  if (button) displayUpgrade(button.dataset.upgrade);
});
$('#reset').addEventListener('click', resetGame);
$('#export').addEventListener('click', () => {
  checkpoint();
  const blob = new Blob([encodeExport(state)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'last-library-save.json';
  anchor.click();
  URL.revokeObjectURL(url);
  $('#import-message').textContent = 'Export 파일을 저장했습니다.';
});
$('#import').addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  checkpoint();
  const result = decodeImport(await file.text());
  if (!result.ok) {
    $('#import-message').textContent = `Import 거부: ${result.reason}`;
    $('#import-message').classList.add('error');
    event.target.value = '';
    return;
  }
  const imported = applyOffline(result.state, Date.now()).state;
  if (persist(imported, Date.now())) {
    lastUpdateAtMs = Date.now();
    logs = [];
    $('#import-message').textContent = 'Import 완료했습니다.';
    $('#import-message').classList.remove('error');
    render();
  }
  event.target.value = '';
});

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') checkpoint(); });
window.addEventListener('pagehide', () => checkpoint());
setInterval(() => { tick(); render(); }, 1000);
setInterval(() => checkpoint(), 10000);
boot();
