import {
  PROJECT_TYPES,
  FEATURES,
  COMPLEXITIES,
  DELIVERY_OPTIONS,
  ESTIMATION_SETTINGS,
  CURRENCY_SETTINGS,
  DEFAULT_CURRENCIES,
} from './config';

import type {
  ProjectType,
  ProjectFeature,
  ProjectComplexity,
  DeliveryType,
  Currency,
  SupportedLocale,
} from './config';

export interface EstimateInput {
  projectType: ProjectType;
  features: ProjectFeature[];
  complexity: ProjectComplexity;
  delivery: DeliveryType;
  currency: Currency;
}

export interface EstimateBreakdown {
  baseHours: number;
  featureHours: number;
  developmentHours: number;
  planningHours: number;
  testingHours: number;
  contingencyHours: number;
  totalHours: number;
}

export interface ProjectEstimate {
  currency: Currency;

  minimumPrice: number;
  maximumPrice: number;
  estimatedPrice: number;

  minimumWeeks: number;
  maximumWeeks: number;
  estimatedWeeks: number;

  featureCount: number;

  breakdown: EstimateBreakdown;

  requiresConsultation: boolean;
}

function roundUp(
  value: number,
  increment: number,
): number {
  return Math.ceil(
    value / increment,
  ) * increment;
}

function roundDown(
  value: number,
  increment: number,
): number {
  return Math.floor(
    value / increment,
  ) * increment;
}

export function calculateEstimate(
  input: EstimateInput,
): ProjectEstimate {
  const project = PROJECT_TYPES.find(
    (item) => item.id === input.projectType,
  );

  const complexity = COMPLEXITIES.find(
    (item) => item.id === input.complexity,
  );

  const delivery = DELIVERY_OPTIONS.find(
    (item) => item.id === input.delivery,
  );

  const currency =
    CURRENCY_SETTINGS[input.currency];

  if (
    !project ||
    !complexity ||
    !delivery ||
    !currency
  ) {
    throw new Error(
      'Invalid estimation configuration.',
    );
  }

  const uniqueFeatures = [
    ...new Set(input.features),
  ];

  for (const feature of uniqueFeatures) {
    if (!FEATURES.some(
      (item) => item.id === feature,
    )) {
      throw new Error(
        `Invalid feature: ${feature}`,
      );
    }
  }

  const baseHours = project.baseHours;

  const featureHours = FEATURES.filter(
    (feature) =>
      uniqueFeatures.includes(feature.id),
  ).reduce(
    (total, feature) =>
      total + feature.hours,
    0,
  );

  const developmentHours = Math.ceil(
    (baseHours + featureHours) *
    complexity.multiplier,
  );

  const planningHours = Math.ceil(
    developmentHours *
    ESTIMATION_SETTINGS.planningPercentage,
  );

  const testingHours = Math.ceil(
    developmentHours *
    ESTIMATION_SETTINGS.testingPercentage,
  );

  const subtotalHours =
    developmentHours +
    planningHours +
    testingHours;

  const contingencyHours = Math.ceil(
    subtotalHours *
    ESTIMATION_SETTINGS.contingencyPercentage,
  );

  const totalHours =
    subtotalHours +
    contingencyHours;

  const priceKRW =
    totalHours *
    complexity.hourlyRateKRW *
    delivery.priceMultiplier;

  const convertedPrice =
    priceKRW * currency.rate;

  const minimumPrice = Math.max(
    currency.rounding,

    roundDown(
      convertedPrice *
        ESTIMATION_SETTINGS
          .minimumEstimateMultiplier,

      currency.rounding,
    ),
  );

  const maximumPrice = Math.max(
    minimumPrice,

    roundUp(
      convertedPrice *
        ESTIMATION_SETTINGS
          .maximumEstimateMultiplier,

      currency.rounding,
    ),
  );

  const estimatedPrice = roundUp(
    convertedPrice,
    currency.rounding,
  );

  const weeks =
    totalHours /
    ESTIMATION_SETTINGS
      .productiveHoursPerWeek;

  const minimumWeeks = Math.max(
    1,
    Math.ceil(weeks * 0.85),
  );

  const maximumWeeks = Math.max(
    minimumWeeks,
    Math.ceil(weeks * 1.25),
  );

  return {
    currency: input.currency,

    minimumPrice,
    maximumPrice,
    estimatedPrice,

    minimumWeeks,
    maximumWeeks,

    estimatedWeeks: Math.ceil(weeks),

    featureCount: uniqueFeatures.length,

    breakdown: {
      baseHours,
      featureHours,
      developmentHours,
      planningHours,
      testingHours,
      contingencyHours,
      totalHours,
    },

    requiresConsultation:
      input.projectType === 'custom' ||
      input.complexity === 'enterprise' ||
      input.delivery === 'priority' ||
      totalHours >= 400,
  };
}

export function formatCurrency(
  amount: number,
  currency: Currency,
  locale?: SupportedLocale,
): string {
  const localeMap = {
    en: 'en-US',
    ko: 'ko-KR',
    fr: 'fr-FR',
  } as const;

  const language = locale
    ? localeMap[locale]
    : CURRENCY_SETTINGS[currency].locale;

  if (
    currency === 'XAF' ||
    currency === 'XOF'
  ) {
    const formatted =
      new Intl.NumberFormat(language, {
        maximumFractionDigits: 0,
      }).format(amount);

    return `${formatted} FCFA (${currency})`;
  }

  return new Intl.NumberFormat(
    language,
    {
      style: 'currency',
      currency,
      currencyDisplay: 'code',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    },
  ).format(amount);
}

export function formatPriceRange(
  estimate: ProjectEstimate,
  locale?: SupportedLocale,
): string {
  return [
    formatCurrency(
      estimate.minimumPrice,
      estimate.currency,
      locale,
    ),

    formatCurrency(
      estimate.maximumPrice,
      estimate.currency,
      locale,
    ),
  ].join(' – ');
}

export function getRecommendedFeatures(
  projectType: ProjectType,
): ProjectFeature[] {
  return [
    ...(
      PROJECT_TYPES.find(
        (project) =>
          project.id === projectType,
      )?.recommendedFeatures ?? []
    ),
  ];
}

export function getDefaultEstimateInput(
  locale: SupportedLocale = 'en',
): EstimateInput {
  return {
    projectType: 'web-application',
    features: [],
    complexity: 'standard',
    delivery: 'standard',
    currency: DEFAULT_CURRENCIES[locale],
  };
}

