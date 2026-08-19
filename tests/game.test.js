import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState, derive, record, applyElapsed, applyOffline,
  buyUpgrade, decodeImport, encodeExport, validateState
} from '../src/game.js';
import { MANIFEST } from '../src/content.js';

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
  let state = stateAt({ totalKnowledge: 100, knowledge: 100, discoveredTextIds: ['ruins.01', 'ruins.02', 'ruins.03'] });
  const first = record(state);
  assert.equal(first.document.id, 'survivors.01');
  const production = applyElapsed({ ...first.state, upgrades: { ...first.state.upgrades, scribe: 1 } }, 1000);
  assert.deepEqual(production.state.discoveredTextIds, first.state.discoveredTextIds);
  state = stateAt({ totalKnowledge: 1000, knowledge: 1000, discoveredTextIds: ['ruins.01', 'ruins.02', 'ruins.03', 'survivors.01', 'survivors.02', 'survivors.03'] });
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
