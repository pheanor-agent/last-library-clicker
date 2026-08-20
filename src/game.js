import { MANIFEST, MANIFEST_BY_ID, CHAPTERS, STORY_FRAGMENTS, STORY_FRAGMENTS_BY_ID, STORY_COMBINATIONS } from './content.js';

export const SAVE_KEY = 'last-library.save.v1';
export const ARCHIVE_MAX = 8;
export const STORY_ARCHIVE_MAX = 5;
export const STORY_TIME_MIN_MS = 30_000;
export const STORY_TIME_MAX_MS = 60_000;
export const STORY_RECORD_MIN = 10;
export const STORY_RECORD_MAX = 20;
const UPGRADE_KEYS = ['recordPower', 'scribe', 'archiveRoom'];

export function createInitialState(now = Date.now()) {
  return {
    schemaVersion: 1,
    knowledge: 0,
    totalKnowledge: 0,
    upgrades: { recordPower: 0, scribe: 0, archiveRoom: 0 },
    discoveredTextIds: [],
    storyFragmentId: null,
    storyArchiveIds: [],
    storyChapter: 'ruins',
    pendingChapterId: null,
    storyLastUpdatedAtMs: 0,
    storyLastKnowledge: 0,
    storyRecordCount: 0,
    storyNextUpdateAtMs: now + STORY_TIME_MIN_MS,
    storyNextRecordCount: STORY_RECORD_MIN,
    productionRemainder: 0,
    lastSavedAtMs: now
  };
}

export function cloneState(state) {
  return {
    ...state,
    upgrades: { ...state.upgrades },
    discoveredTextIds: [...state.discoveredTextIds],
    storyFragmentId: state.storyFragmentId ?? null,
    storyArchiveIds: Array.isArray(state.storyArchiveIds) ? [...state.storyArchiveIds] : [],
    storyChapter: state.storyChapter ?? 'ruins',
    pendingChapterId: state.pendingChapterId ?? null,
    storyLastUpdatedAtMs: state.storyLastUpdatedAtMs ?? 0,
    storyLastKnowledge: state.storyLastKnowledge ?? 0,
    storyRecordCount: state.storyRecordCount ?? 0,
    storyNextUpdateAtMs: state.storyNextUpdateAtMs ?? ((state.storyLastUpdatedAtMs ?? 0) + STORY_TIME_MIN_MS),
    storyNextRecordCount: state.storyNextRecordCount ?? STORY_RECORD_MIN
  };
}

export function derive(state) {
  const chapter = CHAPTERS.find((item) => item.id === state.storyChapter) ?? CHAPTERS[0];
  const nextChapter = CHAPTERS[CHAPTERS.indexOf(chapter) + 1] ?? null;
  const chapterProgress = nextChapter
    ? (state.totalKnowledge - chapter.threshold) / (nextChapter.threshold - chapter.threshold)
    : 1;
  const moodPhase = Math.min(3, Math.floor(Math.max(0, chapterProgress) * 3) + 1);
  return {
    stage: chapter.id,
    stageLabel: chapter.label,
    chapterProgress: Math.min(1, Math.max(0, chapterProgress)),
    moodPhase,
    chapterReady: Boolean(nextChapter && (state.pendingChapterId === nextChapter.id || state.totalKnowledge >= nextChapter.threshold)),
    pendingChapter: nextChapter && (state.pendingChapterId === nextChapter.id || state.totalKnowledge >= nextChapter.threshold) ? nextChapter : null,
    clickPower: 1 + state.upgrades.recordPower,
    autoRatePerSec: state.upgrades.scribe,
    offlineCapHours: 8 + state.upgrades.archiveRoom * 2,
    currentGoal: chapter.goal
  };
}

export function syncChapterUnlock(state) {
  const next = cloneState(state);
  const index = CHAPTERS.findIndex((item) => item.id === next.storyChapter);
  const following = CHAPTERS[index + 1] ?? null;
  if (!following) next.pendingChapterId = null;
  else if (next.totalKnowledge >= following.threshold) next.pendingChapterId = following.id;
  return next;
}

export function confirmChapter(state) {
  const next = syncChapterUnlock(state);
  const index = CHAPTERS.findIndex((item) => item.id === next.storyChapter);
  const following = CHAPTERS[index + 1] ?? null;
  if (!following || next.pendingChapterId !== following.id) return { state: next, confirmed: false, chapter: null };
  next.storyChapter = following.id;
  next.pendingChapterId = null;
  next.storyFragmentId = null;
  return { state: syncChapterUnlock(next), confirmed: true, chapter: following };
}

function nextStage(stage) {
  const index = CHAPTERS.findIndex((item) => item.id === stage);
  return CHAPTERS[index + 1]?.id ?? null;
}

function weightedPick(items, random) {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let cursor = random() * total;
  return items.find((item) => (cursor -= item.weight) < 0) ?? items[items.length - 1];
}

export function selectStoryFragment(state, random = Math.random) {
  const details = derive(state);
  const chapter = details.stage;
  const archived = new Set(state.storyArchiveIds ?? []);
  let candidates = STORY_FRAGMENTS.filter((item) => item.chapter === chapter && item.phase === details.moodPhase && item.id !== state.storyFragmentId && !archived.has(item.id));
  if (!candidates.length) candidates = STORY_FRAGMENTS.filter((item) => item.chapter === chapter && item.phase === details.moodPhase && item.id !== state.storyFragmentId);
  if (!candidates.length) candidates = STORY_FRAGMENTS.filter((item) => item.chapter === chapter && item.id !== state.storyFragmentId);
  const following = nextStage(chapter);
  if (following && random() < 0.12) {
    const foreshadows = STORY_FRAGMENTS.filter((item) => item.chapter === following && item.foreshadow);
    if (foreshadows.length) candidates = [...candidates, ...foreshadows];
  }
  return candidates.length ? weightedPick(candidates, random) : null;
}

export function advanceStory(state, nowMs = Date.now(), random = Math.random) {
  const next = cloneState(state);
  const details = derive(next);
  const chapterChanged = next.storyChapter !== details.stage;
  const noFragment = !next.storyFragmentId;
  const timeDue = nowMs >= next.storyNextUpdateAtMs;
  const recordDue = next.storyRecordCount >= next.storyNextRecordCount;
  if (!noFragment && !chapterChanged && !timeDue && !recordDue) {
    return { state: next, fragment: null, updated: false, reason: 'not-due' };
  }
  const fragment = selectStoryFragment(next, random);
  if (!fragment) return { state: next, fragment: null, updated: false, reason: 'empty' };
  next.storyFragmentId = fragment.id;
  next.storyChapter = details.stage;
  next.storyLastUpdatedAtMs = nowMs;
  next.storyLastKnowledge = next.totalKnowledge;
  next.storyRecordCount = 0;
  next.storyNextUpdateAtMs = nowMs + STORY_TIME_MIN_MS + Math.floor(random() * (STORY_TIME_MAX_MS - STORY_TIME_MIN_MS + 1));
  next.storyNextRecordCount = STORY_RECORD_MIN + Math.floor(random() * (STORY_RECORD_MAX - STORY_RECORD_MIN + 1));
  return { state: next, fragment, updated: true, reason: chapterChanged ? 'chapter' : noFragment ? 'initial' : timeDue ? 'time' : 'record' };
}

export function touchStoryFragment(state, id) {
  if (!id || id !== state.storyFragmentId || !STORY_FRAGMENTS_BY_ID.has(id)) return { state: cloneState(state), touched: false };
  const next = cloneState(state);
  next.storyArchiveIds = [id, ...next.storyArchiveIds.filter((item) => item !== id)].slice(0, STORY_ARCHIVE_MAX);
  return { state: next, touched: true };
}

export function revealedStoryCombinations(state) {
  const touched = new Set(state.storyArchiveIds ?? []);
  return STORY_COMBINATIONS.filter((combination) => combination.requiredFragmentIds.filter((id) => touched.has(id)).length >= combination.minimumFragments);
}

export function requirementMet(state, item) {
  const requirement = item.requirement;
  if (requirement.kind === 'first-record') return state.totalKnowledge > 0;
  if (requirement.kind === 'upgrade-level') {
    return state.upgrades[requirement.upgrade] >= requirement.level && state.discoveredTextIds.includes(requirement.predecessor);
  }
  if (requirement.kind === 'milestone') {
    return state.totalKnowledge >= requirement.totalKnowledge && (!requirement.predecessor || state.discoveredTextIds.includes(requirement.predecessor));
  }
  if (requirement.kind === 'document') return state.discoveredTextIds.includes(requirement.predecessor);
  return false;
}

export function selectNextDocument(state, manifest = MANIFEST) {
  const stage = derive(state).stage;
  return manifest
    .filter((item) => item.stage === stage)
    .sort((a, b) => a.id.localeCompare(b.id))
    .find((item) => !state.discoveredTextIds.includes(item.id) && requirementMet(state, item)) ?? null;
}

export function record(state, manifest = MANIFEST) {
  let next = cloneState(state);
  const amount = derive(next).clickPower;
  next.knowledge += amount;
  next.totalKnowledge += amount;
  next.storyRecordCount += 1;
  next = syncChapterUnlock(next);
  const document = selectNextDocument(next, manifest);
  if (document) next.discoveredTextIds.push(document.id);
  return { state: next, amount, document };
}

export function resetState(now = Date.now()) {
  return createInitialState(now);
}

export function applyElapsed(state, elapsedSec) {
  const next = cloneState(state);
  const seconds = Math.max(0, elapsedSec);
  const raw = next.upgrades.scribe * seconds + next.productionRemainder;
  const gain = Math.floor(raw);
  next.productionRemainder = raw - gain;
  if (gain > 0) {
    next.knowledge += gain;
    next.totalKnowledge += gain;
  }
  return { state: gain > 0 ? syncChapterUnlock(next) : next, gain, elapsedSec: seconds };
}

export function applyOffline(state, nowMs) {
  const elapsedMs = Math.max(0, nowMs - state.lastSavedAtMs);
  const capMs = derive(state).offlineCapHours * 60 * 60 * 1000;
  return applyElapsed(state, Math.min(elapsedMs, capMs) / 1000);
}

export function upgradeCost(id, level) {
  const base = { recordPower: 10, scribe: 25, archiveRoom: 100 }[id];
  return Math.floor(base * (1.15 ** level));
}

export function buyUpgrade(state, id) {
  if (!UPGRADE_KEYS.includes(id)) return { state: cloneState(state), purchased: false, reason: 'unknown-upgrade' };
  if (id === 'archiveRoom' && state.upgrades.archiveRoom >= ARCHIVE_MAX) return { state: cloneState(state), purchased: false, reason: 'max-level' };
  const level = state.upgrades[id];
  const cost = upgradeCost(id, level);
  if (state.knowledge < cost) return { state: cloneState(state), purchased: false, reason: 'insufficient-knowledge', cost };
  const next = cloneState(state);
  next.knowledge -= cost;
  next.upgrades[id] += 1;
  return { state: next, purchased: true, cost };
}

function isFiniteNonNegativeInteger(value) {
  return Number.isInteger(value) && Number.isFinite(value) && value >= 0;
}

export function validateState(candidate) {
  if (!candidate || candidate.schemaVersion !== 1) return { ok: false, reason: 'schema' };
  if (!isFiniteNonNegativeInteger(candidate.knowledge) || !isFiniteNonNegativeInteger(candidate.totalKnowledge)) return { ok: false, reason: 'resource' };
  if (!candidate.upgrades || Object.keys(candidate.upgrades).some((key) => !UPGRADE_KEYS.includes(key)) || UPGRADE_KEYS.some((key) => !isFiniteNonNegativeInteger(candidate.upgrades[key]))) return { ok: false, reason: 'upgrades' };
  if (candidate.upgrades.archiveRoom > ARCHIVE_MAX) return { ok: false, reason: 'archive-max' };
  if (!Array.isArray(candidate.discoveredTextIds) || new Set(candidate.discoveredTextIds).size !== candidate.discoveredTextIds.length) return { ok: false, reason: 'duplicate-documents' };
  for (const id of candidate.discoveredTextIds) if (!MANIFEST_BY_ID.has(id)) return { ok: false, reason: 'unknown-document' };
  if (!Number.isFinite(candidate.productionRemainder) || candidate.productionRemainder < 0 || candidate.productionRemainder >= 1) return { ok: false, reason: 'remainder' };
  if (!isFiniteNonNegativeInteger(candidate.lastSavedAtMs)) return { ok: false, reason: 'timestamp' };
  const replay = createInitialState(candidate.lastSavedAtMs);
  for (const id of candidate.discoveredTextIds) {
    const item = MANIFEST_BY_ID.get(id);
    if (!requirementMet({ ...candidate, discoveredTextIds: replay.discoveredTextIds }, item)) return { ok: false, reason: 'trigger-order' };
    replay.discoveredTextIds.push(id);
  }
  if (!CHAPTERS.some((item) => item.id === candidate.storyChapter)) return { ok: false, reason: 'unknown-story-chapter' };
  if (candidate.pendingChapterId !== undefined && candidate.pendingChapterId !== null && !CHAPTERS.some((item) => item.id === candidate.pendingChapterId)) return { ok: false, reason: 'unknown-pending-chapter' };
  if (candidate.storyFragmentId != null && !STORY_FRAGMENTS_BY_ID.has(candidate.storyFragmentId)) return { ok: false, reason: 'unknown-story-fragment' };
  if (candidate.storyArchiveIds !== undefined && (!Array.isArray(candidate.storyArchiveIds) || candidate.storyArchiveIds.length > STORY_ARCHIVE_MAX || new Set(candidate.storyArchiveIds).size !== candidate.storyArchiveIds.length || candidate.storyArchiveIds.some((id) => !STORY_FRAGMENTS_BY_ID.has(id)))) return { ok: false, reason: 'story-archive' };
  if (candidate.storyLastUpdatedAtMs !== undefined && !isFiniteNonNegativeInteger(candidate.storyLastUpdatedAtMs)) return { ok: false, reason: 'story-timestamp' };
  if (candidate.storyLastKnowledge !== undefined && !isFiniteNonNegativeInteger(candidate.storyLastKnowledge)) return { ok: false, reason: 'story-knowledge' };
  if (candidate.storyRecordCount !== undefined && !isFiniteNonNegativeInteger(candidate.storyRecordCount)) return { ok: false, reason: 'story-record-count' };
  if (candidate.storyNextUpdateAtMs !== undefined && !isFiniteNonNegativeInteger(candidate.storyNextUpdateAtMs)) return { ok: false, reason: 'story-next-timestamp' };
  if (candidate.storyNextRecordCount !== undefined && (!isFiniteNonNegativeInteger(candidate.storyNextRecordCount) || candidate.storyNextRecordCount < STORY_RECORD_MIN || candidate.storyNextRecordCount > STORY_RECORD_MAX)) return { ok: false, reason: 'story-next-record-count' };
  return { ok: true };
}

export function encodeExport(state, now = Date.now()) {
  return JSON.stringify({ game: 'last-library', exportedAtMs: now, save: state }, null, 2);
}

export function decodeImport(text) {
  let payload;
  try { payload = JSON.parse(text); } catch { return { ok: false, reason: 'json' }; }
  if (!payload || payload.game !== 'last-library' || !isFiniteNonNegativeInteger(payload.exportedAtMs)) return { ok: false, reason: 'envelope' };
  const validation = validateState(payload.save);
  return validation.ok ? { ok: true, state: cloneState(payload.save) } : validation;
}

export function logEntry(type, text, now = Date.now()) {
  return { type, text, at: now };
}
