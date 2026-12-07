const assert = require('node:assert/strict');
const { assessStock } = require('../scripts/planner-stock.js');

const wholeMilk = 'dairy-milk-whole';
const almondMilk = 'alt-milk-almond';
const cauliflower = 'veg-cauliflower';
const clove = 'veg-garlic';
const alternatives = new Map([[wholeMilk, { members: new Set([wholeMilk, almondMilk]) }]]);
const swap = (required, candidate) => required === wholeMilk && candidate === almondMilk;
const line = (slug, quantity, unit) => ({ slug, quantity, unit });
const request = (lines, allowSubstitute = swap) => ({ lines, allowSubstitute });
const analyze = (requests, pantryInventory = {}, inventoryProfiles = {}) =>
  assessStock({ requests, pantryInventory, substitutionGraph: alternatives, inventoryProfiles });
const lookup = (slug, quantity, unit) => ({ [slug]: { quantity, unit } });
const wholeCup = request([line(wholeMilk, 1, 'cup')]);
const covered = { missing: [], substitutions: [] };
const missingMilk = { missing: [wholeMilk], substitutions: [] };
const substituted = { missing: [], substitutions: [{ requiredSlug: wholeMilk, substituteSlug: almondMilk }] };

for (const quantity of [0, '0', '', -3, '  ', 'unknown', '5 jars', '3/0']) {
  assert.deepEqual(analyze([request([line(cauliflower, 1, 'each')])], lookup(cauliflower, quantity, 'each')),
    [{ missing: [cauliflower], substitutions: [] }], `Stock "${quantity}" is not available.`);
}
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, '¼', 'cups')), [missingMilk]);
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, '1/4', 'liter')), [substituted]);
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, '16', 'tablespoons')), [substituted]);
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, 1, 'can')), [missingMilk]);
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, 10, 'oz')), [missingMilk]);
assert.deepEqual(analyze([wholeCup], lookup(almondMilk, 1, 'cup')), [substituted]);
assert.deepEqual(analyze([request(wholeCup.lines, () => false)], lookup(almondMilk, 1, 'cup')), [missingMilk]);
assert.deepEqual(analyze([{ lines: wholeCup.lines }], lookup(almondMilk, 8, 'cup')), [missingMilk]);

assert.deepEqual(analyze([request([line(cauliflower, '1 1/2', 'pounds')])], lookup(cauliflower, 24, 'oz')), [covered]);
assert.deepEqual(analyze([request([line(clove, '3', 'cloves')])], lookup(clove, 4, 'clove')), [covered]);
assert.deepEqual(analyze([request([line(clove, '3', 'cloves')])], lookup(clove, 4, 'each')),
  [{ missing: [clove], substitutions: [] }], 'A garlic head must not be treated as a clove.');
assert.deepEqual(analyze([request([line(cauliflower, 1, 'can (15 ounces)')])], lookup(cauliflower, 1, 'can')),
  [{ missing: [cauliflower], substitutions: [] }], 'Package size must not be guessed.');
assert.deepEqual(analyze([request([line(cauliflower, 1, 'can (15 ounces)')])], lookup(cauliflower, 16, 'oz')), [covered]);
assert.deepEqual(analyze([request([line(cauliflower, 30, 'oz')])], lookup(cauliflower, 2, 'cans (15 ounces each)')), [covered]);
assert.deepEqual(analyze([request([line('dairy-butter-unsalted', 8, 'tablespoons')])],
  lookup('dairy-butter-unsalted', 1, 'stick')), [covered], 'Known exact ingredient profile can convert stock.');

const freeform = request([line(wholeMilk, '', 'to taste')]);
assert.deepEqual(analyze([freeform], lookup(wholeMilk, '½', 'cup')), [covered]);
assert.deepEqual(analyze([freeform], lookup(almondMilk, 1, 'cup')), [missingMilk]);
assert.deepEqual(analyze([request([line(wholeMilk, 0, 'cup')])]), [covered], 'An explicit zero requirement needs no stock.');
assert.deepEqual(analyze([request([line(wholeMilk, 'about 1/2', 'cup')])], lookup(wholeMilk, 10, 'cup')),
  [missingMilk], 'Unrecognized quantities must not be claimed as covered.');

assert.deepEqual(analyze([wholeCup, wholeCup], lookup(wholeMilk, '1½', 'cups')), [covered, missingMilk]);
assert.deepEqual(analyze([wholeCup, wholeCup], lookup(almondMilk, '1.5', 'cups')), [substituted, missingMilk]);
assert.deepEqual(analyze([wholeCup, request([line(almondMilk, 1, 'cup')])], lookup(almondMilk, 1, 'cup')),
  [missingMilk, covered], 'Reserve the exact requirement before considering swaps.');
assert.deepEqual(analyze([wholeCup, request([line(almondMilk, '', 'to taste')])], lookup(almondMilk, 1, 'cup')),
  [missingMilk, covered], 'Do not assume indeterminate exact stock can also cover a swap.');
assert.deepEqual(analyze([wholeCup], { ...lookup(wholeMilk, 0.25, 'cup'), ...lookup(almondMilk, 4, 'cup') }),
  [missingMilk], 'Do not combine partial original stock with a swap.');
assert.deepEqual(analyze([request([line(wholeMilk, 0.75, 'cup'), line(wholeMilk, 0.5, 'cups'), line(wholeMilk, 0.5, 'cup')])],
  lookup(wholeMilk, 1, 'cup')), [missingMilk], 'Repeated lines share stock and missing IDs are unique.');
const source = lookup(wholeMilk, 2, 'cup');
assert.deepEqual(analyze([wholeCup, wholeCup], source), [covered, covered]);
assert.equal(source[wholeMilk].quantity, 2, 'Assessing a plan must not consume saved pantry stock.');

console.log('Planner stock quantity, conversion, allocation, and substitution tests passed.');
