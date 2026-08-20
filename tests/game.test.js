import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState, derive, record, applyElapsed, applyOffline,
  buyUpgrade, confirmChapter, decodeImport, encodeExport, validateState, advanceStory, touchStoryFragment,
  revealedStoryCombinations, resetState, STORY_TIME_MIN_MS, STORY_TIME_MAX_MS, STORY_RECORD_MIN, STORY_RECORD_MAX
} from '../src/game.js';
import { CHAPTERS, MANIFEST, STORY_COMBINATIONS, STORY_FRAGMENTS } from '../src/content.js';

const stateAt = (changes = {}) => ({ ...createInitialState(1_000), ...changes, upgrades: { ...createInitialState(1_000).upgrades, ...(changes.upgrades ?? {}) } });

test('V1: first record grants knowledge and ruins.01', () => {
  const result = record(createInitialState(1_000));
  assert.equal(result.state.knowledge, 1);
  assert.equal(result.state.totalKnowledge, 1);
  assert.equal(result.document.id, 'ruins.01');
});

test('V2: upgrade purchase changes click power and scribe production', () => {
  const bought = buyUpgrade(stateAt({ knowledge: 10, totalKnowledge: 10 }), 'recordPower');
  assert.equal(bought.purchased, true);
  assert.equal(record(bought.state).amount, 2);
  const scribe = buyUpgrade(stateAt({ knowledge: 25, totalKnowledge: 25 }), 'scribe');
  assert.equal(scribe.purchased, true);
  assert.equal(applyElapsed({ ...scribe.state, productionRemainder: 0 }, 10).state.knowledge, 10);
});

test('V2: remainder is preserved and archiveRoom is cap-only', () => {
  const base = stateAt({ upgrades: { scribe: 1, archiveRoom: 0 }, productionRemainder: 0.999 });
  const result = applyElapsed(base, 0.001);
  assert.equal(result.gain, 1);
  assert.equal(result.state.productionRemainder, 0);
  const maxed = stateAt({ knowledge: 9999, upgrades: { archiveRoom: 8, scribe: 3 } });
  const noOp = buyUpgrade(maxed, 'archiveRoom');
  assert.equal(noOp.purchased, false);
  assert.deepEqual(noOp.state, maxed);
  assert.equal(derive(maxed).autoRatePerSec, 3);
  assert.equal(derive(maxed).offlineCapHours, 24);
});

test('V3: milestones and manual-only document sequence', () => {
  let state = stateAt({ totalKnowledge: 850, knowledge: 850, storyChapter: 'survivors', discoveredTextIds: ['ruins.01', 'ruins.02', 'ruins.03'] });
  const first = record(state);
  assert.equal(first.document.id, 'survivors.01');
  const production = applyElapsed({ ...first.state, upgrades: { ...first.state.upgrades, scribe: 1 } }, 1000);
  assert.deepEqual(production.state.discoveredTextIds, first.state.discoveredTextIds);
  state = stateAt({ totalKnowledge: 25_650, knowledge: 25_650, storyChapter: 'chronicle', discoveredTextIds: ['ruins.01', 'ruins.02', 'ruins.03', 'survivors.01', 'survivors.02', 'survivors.03'] });
  assert.equal(record(state).document.id, 'chronicle.01');
});

test('V4: offline cap uses seconds and preserves remainder', () => {
  const state = stateAt({ upgrades: { scribe: 1 }, lastSavedAtMs: 0 });
  const result = applyOffline(state, 9 * 60 * 60 * 1000);
  assert.equal(result.gain, 28_800);
  assert.equal(result.elapsedSec, 8 * 60 * 60);
});

test('V5: export/import valid and invalid payloads fail closed', () => {
  const state = stateAt({ knowledge: 100, totalKnowledge: 100, discoveredTextIds: ['ruins.01'] });
  const decoded = decodeImport(encodeExport(state, 2_000));
  assert.equal(decoded.ok, true);
  assert.equal(decoded.state.knowledge, 100);
  const duplicate = { ...state, discoveredTextIds: ['ruins.01', 'ruins.01'] };
  assert.equal(validateState(duplicate).ok, false);
  assert.equal(decodeImport(JSON.stringify({ game: 'other', exportedAtMs: 1, save: state })).ok, false);
  const triggerViolation = { ...state, discoveredTextIds: ['ruins.03'] };
  assert.equal(validateState(triggerViolation).ok, false);
});

test('V6: manifest has nine stable IDs', () => {
  assert.equal(MANIFEST.length, 9);
  assert.equal(new Set(MANIFEST.map((item) => item.id)).size, 9);
  assert.deepEqual(MANIFEST.map((item) => item.id), [
    'ruins.01', 'ruins.02', 'ruins.03', 'survivors.01', 'survivors.02', 'survivors.03', 'chronicle.01', 'chronicle.02', 'chronicle.03'
  ]);
});

test('Story: initial and timed updates stay inside the current chapter', () => {
  const initial = advanceStory(createInitialState(1_000), 1_000, () => 0.5);
  assert.equal(initial.updated, true);
  assert.equal(initial.fragment.chapter, 'ruins');
  const later = advanceStory(initial.state, 62_000, () => 0.5);
  assert.equal(later.updated, true);
  assert.equal(later.fragment.chapter, 'ruins');
  assert.notEqual(later.fragment.id, initial.fragment.id);
});

test('Story: chapter transition updates immediately and touch archive keeps five newest', () => {
  const base = stateAt({ totalKnowledge: 850, knowledge: 850, storyChapter: 'ruins', storyFragmentId: 'ruins.fragment.01', storyLastUpdatedAtMs: 90_000, storyLastKnowledge: 99 });
  const changed = advanceStory(base, 90_001, () => 0.5);
  assert.equal(changed.updated, true);
  assert.equal(changed.reason, 'time');
  assert.equal(changed.fragment.chapter, 'ruins');

  let state = createInitialState(1_000);
  for (const fragment of STORY_FRAGMENTS.slice(0, 6)) {
    state = { ...state, storyFragmentId: fragment.id };
    state = touchStoryFragment(state, fragment.id).state;
  }
  assert.equal(state.storyArchiveIds.length, 5);
  assert.deepEqual(state.storyArchiveIds, STORY_FRAGMENTS.slice(1, 6).map((item) => item.id).reverse());
  assert.equal(validateState(state).ok, true);
});

test('Story: malformed story archive fails closed', () => {
  const state = createInitialState(1_000);
  assert.equal(validateState({ ...state, storyArchiveIds: ['unknown.fragment'] }).ok, false);
  assert.equal(validateState({ ...state, storyArchiveIds: STORY_FRAGMENTS.slice(0, 6).map((item) => item.id) }).ok, false);
  assert.equal(validateState({ ...state, pendingChapterId: 'unknown.chapter' }).ok, false);
});

test('Story: knowledge threshold creates a pending chapter and confirmation advances one chapter', () => {
  const reached = record(stateAt({ totalKnowledge: 849, knowledge: 849, storyChapter: 'ruins' })).state;
  assert.equal(reached.totalKnowledge, 850);
  assert.equal(reached.storyChapter, 'ruins');
  assert.equal(reached.pendingChapterId, 'survivors');
  assert.equal(derive(reached).chapterReady, true);

  const confirmed = confirmChapter(reached);
  assert.equal(confirmed.confirmed, true);
  assert.equal(confirmed.state.storyChapter, 'survivors');
  assert.equal(confirmed.state.pendingChapterId, null);
  assert.equal(confirmed.state.storyFragmentId, null);
});

test('Story: refresh schedule is 30-60 seconds or 10-20 record clicks', () => {
  const initial = advanceStory(createInitialState(1_000), 1_000, () => 0.5);
  assert.ok(initial.state.storyNextUpdateAtMs - 1_000 >= STORY_TIME_MIN_MS);
  assert.ok(initial.state.storyNextUpdateAtMs - 1_000 <= STORY_TIME_MAX_MS);
  assert.ok(initial.state.storyNextRecordCount >= STORY_RECORD_MIN);
  assert.ok(initial.state.storyNextRecordCount <= STORY_RECORD_MAX);
  let state = initial.state;
  for (let index = 0; index < state.storyNextRecordCount - 1; index += 1) state = record(state).state;
  assert.equal(advanceStory(state, 2_000, () => 0.5).updated, false);
  state = record(state).state;
  assert.equal(advanceStory(state, 2_000, () => 0.5).updated, true);
});

test('Story: ten chapters use acceleration-compensated thresholds and moods progress inside a chapter', () => {
  assert.deepEqual(CHAPTERS.map((chapter) => chapter.threshold), [0, 850, 2_200, 4_050, 6_400, 9_250, 12_600, 16_450, 20_800, 25_650]);
  for (const chapter of CHAPTERS) {
    const normal = STORY_FRAGMENTS.filter((fragment) => fragment.chapter === chapter.id && !fragment.foreshadow);
    assert.equal(normal.length, 15);
    assert.deepEqual([...new Set(normal.map((fragment) => fragment.phase))], [1, 2, 3]);
  }
  assert.equal(derive(stateAt({ totalKnowledge: 1 })).moodPhase, 1);
  assert.equal(derive(stateAt({ totalKnowledge: 300 })).moodPhase, 2);
  assert.equal(derive(stateAt({ totalKnowledge: 700 })).moodPhase, 3);
  assert.equal(derive(stateAt({ totalKnowledge: 850 })).stage, 'ruins');
  assert.equal(derive(stateAt({ totalKnowledge: 850, storyChapter: 'survivors' })).stage, 'survivors');
});

test('Story: curated combinations reveal when two required fragments are touched', () => {
  const state = stateAt({ storyArchiveIds: ['ruins.fragment.1', 'survivors.fragment.6'] });
  const revealed = revealedStoryCombinations(state);
  assert.equal(STORY_COMBINATIONS.length, 10);
  assert.equal(revealed.some((combination) => combination.id === 'combination.01'), true);
  assert.equal(revealed[0].text.length > 100, true);
  assert.equal(revealedStoryCombinations(stateAt({ storyArchiveIds: ['ruins.fragment.1'] })).length, 0);
});

test('Reset: returns a clean initial state', () => {
  const reset = resetState(9_000);
  assert.equal(reset.knowledge, 0);
  assert.equal(reset.totalKnowledge, 0);
  assert.deepEqual(reset.discoveredTextIds, []);
  assert.deepEqual(reset.storyArchiveIds, []);
  assert.equal(reset.lastSavedAtMs, 9_000);
  assert.equal(validateState(reset).ok, true);
});
