import { MANIFEST, MANIFEST_BY_ID } from './content.js';

export const SAVE_KEY = 'last-library.save.v1';
export const ARCHIVE_MAX = 8;
const UPGRADE_KEYS = ['recordPower', 'scribe', 'archiveRoom'];

export function createInitialState(now = Date.now()) {
  return {
    schemaVersion: 1,
    knowledge: 0,
    totalKnowledge: 0,
    upgrades: { recordPower: 0, scribe: 0, archiveRoom: 0 },
    discoveredTextIds: [],
    productionRemainder: 0,
    lastSavedAtMs: now
  };
}

export function cloneState(state) {
  return { ...state, upgrades: { ...state.upgrades }, discoveredTextIds: [...state.discoveredTextIds] };
}

export function derive(state) {
  const stage = state.totalKnowledge < 100 ? 'ruins' : state.totalKnowledge < 1000 ? 'survivors' : 'chronicle';
  const stageLabel = { ruins: '폐허의 시대', survivors: '생존자의 시대', chronicle: '연대의 시대' }[stage];
  return {
    stage,
    stageLabel,
    clickPower: 1 + state.upgrades.recordPower,
    autoRatePerSec: state.upgrades.scribe,
    offlineCapHours: 8 + state.upgrades.archiveRoom * 2,
    currentGoal: stage === 'ruins' ? '첫 기록을 남기세요.' : stage === 'survivors' ? '생존자의 기록을 모으세요.' : '최초 명령의 흔적을 찾으세요.'
  };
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
  const next = cloneState(state);
  const amount = derive(next).clickPower;
  next.knowledge += amount;
  next.totalKnowledge += amount;
  const document = selectNextDocument(next, manifest);
  if (document) next.discoveredTextIds.push(document.id);
  return { state: next, amount, document };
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
  return { state: next, gain, elapsedSec: seconds };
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
