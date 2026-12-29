import type {
  ApiKeyFormErrors,
  ApiKeyFormState,
  CheckCapability,
  CodeLanguage,
  CorridorId,
  DocSection,
  PricingAddOn,
  PricingEstimate,
  QaCategory,
  QaItem,
  RegistrySource,
  RoutingMode,
  SandboxScenario,
} from '../types/kyc';

export function filterRegistries(
  registries: RegistrySource[],
  filters: {
    corridor: CorridorId;
    capability: CheckCapability | 'all';
    routingMode: RoutingMode | 'all';
    query: string;
  }
): RegistrySource[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return registries.filter((reg) => {
    if (filters.corridor !== 'all' && reg.corridor !== filters.corridor) {
      return false;
    }
    if (filters.capability !== 'all' && !reg.capabilities.includes(filters.capability)) {
      return false;
    }
    if (filters.routingMode !== 'all' && reg.routingMode !== filters.routingMode) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${reg.country} ${reg.isoCode} ${reg.authorityName} ${reg.shortAuthority} ${reg.corridorLabel} ${reg.primaryRail}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function calculatePricingEstimate(
  monthlyVolume: number,
  annualBilling: boolean,
  selectedAddOnIds: string[],
  allAddOns: PricingAddOn[]
): PricingEstimate {
  const volume = Math.max(1000, Math.round(monthlyVolume));

  let tierName: PricingEstimate['tierName'] = 'Corridor Starter';
  let basePerCheckUsd = 0.49;
  let dedicatedThroughputRps = 25;
  let uptimeTarget = 'Partnership track target';
  let supportTier = 'Shared Slack & developer support';

  if (volume >= 200000) {
    tierName = 'Sovereign Enterprise';
    basePerCheckUsd = 0.24;
    dedicatedThroughputRps = 250;
    uptimeTarget = 'Custom SLA (post-MoU)';
    supportTier = 'Dedicated solutions engineer & 24/7 escalation';
  } else if (volume >= 40000) {
    tierName = 'Regional Growth';
    basePerCheckUsd = 0.38;
    dedicatedThroughputRps = 75;
    uptimeTarget = '99.9% target (adapter SLA)';
    supportTier = 'Priority Slack & compliance onboarding review';
  } else if (volume <= 1000) {
    tierName = 'Sandbox';
    basePerCheckUsd = 0;
    dedicatedThroughputRps = 10;
    uptimeTarget = 'Best-effort fixture uptime';
    supportTier = 'Documentation & community support';
  }

  const discountMultiplier = annualBilling ? 0.85 : 1;
  const discountedBasePerCheck = Number((basePerCheckUsd * discountMultiplier).toFixed(4));

  const selectedAddOns = allAddOns.filter((addon) => selectedAddOnIds.includes(addon.id));
  const addOnPerCheckUsd = selectedAddOns.reduce((sum, addon) => sum + addon.perCheckUsd, 0);
  const flatAddOnMonthlyUsd = selectedAddOns.reduce((sum, addon) => sum + addon.flatMonthlyUsd, 0);

  const rawMonthlyBeforeDiscount = volume * (basePerCheckUsd + addOnPerCheckUsd) + flatAddOnMonthlyUsd;
  const estimatedMonthlyTotalUsd = Math.round(
    volume * (discountedBasePerCheck + addOnPerCheckUsd) + flatAddOnMonthlyUsd
  );
  const estimatedAnnualTotalUsd = estimatedMonthlyTotalUsd * 12;
  const annualSavingsUsd = annualBilling
    ? Math.max(0, Math.round(rawMonthlyBeforeDiscount * 12 - estimatedAnnualTotalUsd))
    : 0;

  const blendedPerCheckUsd = Number((estimatedMonthlyTotalUsd / volume).toFixed(3));

  return {
    monthlyVolume: volume,
    annualBilling,
    tierName,
    basePerCheckUsd: discountedBasePerCheck,
    addOnPerCheckUsd: Number(addOnPerCheckUsd.toFixed(3)),
    blendedPerCheckUsd,
    flatAddOnMonthlyUsd,
    estimatedMonthlyTotalUsd,
    estimatedAnnualTotalUsd,
    annualSavingsUsd,
    dedicatedThroughputRps,
    uptimeTarget,
    supportTier,
  };
}

export function formatCurrencyUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPerCheckUsd(amount: number): string {
  return `$${amount.toFixed(3)}`;
}

export function filterDocSections(sections: DocSection[], query: string): DocSection[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return sections;
  }
  return sections.filter((section) => {
    const haystack = [
      section.title,
      section.category,
      section.summary,
      section.endpoint?.path ?? '',
      section.bullets.join(' '),
      section.code,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterQaItems(
  items: QaItem[],
  category: QaCategory,
  query: string
): QaItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = `${item.category} ${item.question} ${item.answer}`.toLowerCase();
    return haystack.includes(normalized);
  });
}

export function validateApiKeyForm(form: ApiKeyFormState): ApiKeyFormErrors {
  const errors: ApiKeyFormErrors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(form.workEmail.trim())) {
    errors.workEmail = 'Enter a valid work email address.';
  }

  if (form.companyName.trim().length < 2) {
    errors.companyName = 'Enter your organization name.';
  }

  if (form.corridors.length === 0) {
    errors.corridors = 'Select at least one corridor.';
  }

  return errors;
}

export function buildSandboxSnippet(scenario: SandboxScenario, language: CodeLanguage): string {
  const url = `https://api.verigrid.id${scenario.endpoint}`;
  const jsonBody = JSON.stringify(scenario.requestPayload, null, 2);

  if (language === 'curl') {
    return `curl -X POST "${url}" \\
  -H "Authorization: Bearer vg_test_82f0a19c..." \\
  -H "Idempotency-Key: req_${scenario.id}_01" \\
  -H "Content-Type: application/json" \\
  -d '${jsonBody}'`;
  }

  if (language === 'typescript') {
    return `const response = await fetch("${url}", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.VERIGRID_API_KEY}\`,
    "Idempotency-Key": "req_${scenario.id}_01",
    "Content-Type": "application/json",
  },
  body: JSON.stringify(${jsonBody}),
});

const verification = await response.json();
console.log(verification.status, verification.receipt.hash);`;
  }

  if (language === 'python') {
    const pyBody = jsonBody
      .replace(/: true/g, ': True')
      .replace(/: false/g, ': False')
      .replace(/: null/g, ': None');
    return `import os
import requests

response = requests.post(
    "${url}",
    headers={
        "Authorization": f"Bearer {os.environ['VERIGRID_API_KEY']}",
        "Idempotency-Key": "req_${scenario.id}_01",
    },
    json=${pyBody},
    timeout=5,
)

result = response.json()
print(result["status"], result["receipt"]["hash"])`;
  }

  return `import https from "node:https";

const payload = JSON.stringify(${jsonBody});

const req = https.request("${url}", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.VERIGRID_API_KEY}\`,
    "Idempotency-Key": "req_${scenario.id}_01",
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload),
  },
}, (res) => {
  let body = "";
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => console.log(JSON.parse(body)));
});

req.write(payload);
req.end();`;
}
