import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSandboxSnippet,
  calculatePricingEstimate,
  filterDocSections,
  filterQaItems,
  filterRegistries,
  validateApiKeyForm,
} from './calculations';
import { DOC_SECTIONS, PRICING_ADDONS, REGISTRIES, SANDBOX_SCENARIOS } from '../data/registries';
import { QA_ITEMS } from '../data/siteContent';

test('filterRegistries returns The Gambia for phase_1_gm and SN/LR for phase_2_expansion', () => {
  const gambia = filterRegistries(REGISTRIES, {
    corridor: 'phase_1_gm',
    capability: 'all',
    routingMode: 'all',
    query: '',
  });
  assert.equal(gambia.length, 1);
  assert.equal(gambia[0].isoCode, 'GM');

  const expansion = filterRegistries(REGISTRIES, {
    corridor: 'phase_2_expansion',
    capability: 'biometric_id',
    routingMode: 'planned_adapter',
    query: '',
  });
  assert.equal(expansion.length, 2);
  assert.deepEqual(
    expansion.map((r) => r.isoCode).sort(),
    ['LR', 'SN']
  );

  const graSearch = filterRegistries(REGISTRIES, {
    corridor: 'all',
    capability: 'tax_tin',
    routingMode: 'integration_fixture',
    query: 'GRA',
  });
  assert.equal(graSearch.length, 1);
  assert.equal(graSearch[0].isoCode, 'GM');
});

test('calculatePricingEstimate applies Corridor Starter, Regional Growth, and Sovereign Enterprise tiers', () => {
  const starter = calculatePricingEstimate(25000, false, [], PRICING_ADDONS);
  assert.equal(starter.tierName, 'Corridor Starter');
  assert.equal(starter.estimatedMonthlyTotalUsd, 12250);
  assert.equal(starter.annualSavingsUsd, 0);

  const regionalAnnual = calculatePricingEstimate(
    80000,
    true,
    ['continuous_pep', 'sovereign_enclave'],
    PRICING_ADDONS
  );
  assert.equal(regionalAnnual.tierName, 'Regional Growth');
  assert.equal(regionalAnnual.flatAddOnMonthlyUsd, 1500);
  assert.ok(regionalAnnual.annualSavingsUsd > 0);

  const enterprise = calculatePricingEstimate(250000, false, [], PRICING_ADDONS);
  assert.equal(enterprise.tierName, 'Sovereign Enterprise');
  assert.equal(enterprise.basePerCheckUsd, 0.24);
});

test('filterDocSections narrows documentation by keyword', () => {
  const hits = filterDocSections(DOC_SECTIONS, 'GRA TIN');
  assert.ok(hits.length >= 1);
  assert.ok(hits.some((doc) => doc.id === 'verify-entity'));

  const empty = filterDocSections(DOC_SECTIONS, 'xyznonexistenttoken');
  assert.equal(empty.length, 0);
});

test('validateApiKeyForm rejects incomplete/invalid inputs and accepts valid data', () => {
  const invalid = validateApiKeyForm({
    fullName: 'A',
    workEmail: 'not-an-email',
    companyName: '',
    monthlyVolume: '25,000 – 100,000',
    corridors: [],
    useCase: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.workEmail);
  assert.ok(invalid.companyName);
  assert.ok(invalid.corridors);

  const valid = validateApiKeyForm({
    fullName: 'Fatou Jallow',
    workEmail: 'fatou@senegambiapay.gm',
    companyName: 'Senegambia Payments Ltd',
    monthlyVolume: '25,000 – 100,000',
    corridors: ['The Gambia (Phase 1)', 'Senegal (Phase 2)'],
    useCase: 'GAM ID onboarding fixture',
  });
  assert.deepEqual(valid, {});
});

test('buildSandboxSnippet produces valid syntax for each supported language', () => {
  const scenario = SANDBOX_SCENARIOS[0];
  assert.equal(scenario.countryCode, 'GM');
  assert.match(buildSandboxSnippet(scenario, 'curl'), /curl -X POST/);
  assert.match(buildSandboxSnippet(scenario, 'typescript'), /await fetch/);
  assert.match(buildSandboxSnippet(scenario, 'python'), /requests\.post/);
  assert.match(buildSandboxSnippet(scenario, 'node'), /https\.request/);
});

test('filterQaItems filters by category and search query', () => {
  const all = filterQaItems(QA_ITEMS, 'all', '');
  assert.equal(all.length, QA_ITEMS.length);

  const gambiaCorridor = filterQaItems(QA_ITEMS, 'Corridors & MoUs', 'Gambia');
  assert.ok(gambiaCorridor.length >= 2);
  assert.ok(gambiaCorridor.every((q) => q.category === 'Corridors & MoUs'));

  const none = filterQaItems(QA_ITEMS, 'Pricing & Access', 'nonexistenttokenxyz');
  assert.equal(none.length, 0);
});
