import {
  PROJECT_TYPES,
  FEATURES,
  COMPLEXITIES,
  DELIVERY_OPTIONS,
  CURRENCIES,
} from '@/lib/estimator/config';

import type {
  ProjectType,
  SupportedLocale,
} from '@/lib/estimator/config';

import type {
  EstimateInput,
} from '@/lib/estimator/calculate';

export interface EstimatorTransfer {
  projectType: ProjectType;
}

export interface ProposalTransfer {
  input: EstimateInput;
  locale: SupportedLocale;
  minimumPrice: number;
  maximumPrice: number;
  minimumWeeks: number;
  maximumWeeks: number;
}

export interface InquiryTransfer {
  source:
    | 'service-packages'
    | 'project-proposal'
    | 'project-estimator';

  locale: SupportedLocale;
  message: string;
}

export const CONTACT_SERVICES = [
  'web-development',
  'backend-api',
  'ecommerce',
  'full-stack-development',
  'mvp',
  'maintenance',
  'employment',
  'other',
] as const;

export type ContactService =
  (typeof CONTACT_SERVICES)[number];

export interface ContactTransfer {
  locale: SupportedLocale;
  service: ContactService;
  message: string;
}

interface Payloads {
  estimator: EstimatorTransfer;
  proposal: ProposalTransfer;
  inquiry: InquiryTransfer;
  contact: ContactTransfer;
}

type Destination = keyof Payloads;

const PREFIX = 'eddy-commercial-journey:';

const VERSION = 1;

const TTL = 30 * 60 * 1000;

export const MAX_INQUIRY_LENGTH = 20000;

function object(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function locale(
  value: unknown,
): value is SupportedLocale {
  return (
    value === 'en' ||
    value === 'ko' ||
    value === 'fr'
  );
}

function projectType(
  value: unknown,
): value is ProjectType {
  return PROJECT_TYPES.some(
    (item) => item.id === value,
  );
}

function nonnegative(
  value: unknown,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0
  );
}

function estimateInput(
  value: unknown,
): value is EstimateInput {
  if (!object(value)) {
    return false;
  }

  const features = value.features;

  return (
    projectType(value.projectType) &&

    Array.isArray(features) &&

    features.length <= FEATURES.length &&

    new Set(features).size === features.length &&

    features.every((id) =>
      FEATURES.some(
        (item) => item.id === id,
      ),
    ) &&

    COMPLEXITIES.some(
      (item) => item.id === value.complexity,
    ) &&

    DELIVERY_OPTIONS.some(
      (item) => item.id === value.delivery,
    ) &&

    CURRENCIES.some(
      (item) => item === value.currency,
    )
  );
}

const validators: {
  [K in Destination]: (
    value: unknown,
  ) => value is Payloads[K];
} = {
  estimator: (
    value,
  ): value is EstimatorTransfer =>
    object(value) &&
    projectType(value.projectType),

  proposal: (
    value,
  ): value is ProposalTransfer =>
    object(value) &&
    estimateInput(value.input) &&
    locale(value.locale) &&
    nonnegative(value.minimumPrice) &&
    nonnegative(value.maximumPrice) &&
    nonnegative(value.minimumWeeks) &&
    nonnegative(value.maximumWeeks) &&
    value.minimumPrice <= value.maximumPrice &&
    value.minimumWeeks <= value.maximumWeeks,

  contact: (
    value,
  ): value is ContactTransfer =>
    object(value) &&
    locale(value.locale) &&
    CONTACT_SERVICES.some(
      (service) => service === value.service,
    ) &&
    typeof value.message === 'string' &&
    value.message.trim().length > 0 &&
    value.message.length <= MAX_INQUIRY_LENGTH,

  inquiry: (
    value,
  ): value is InquiryTransfer =>
    object(value) &&
    locale(value.locale) &&
    (
      value.source === 'service-packages' ||
      value.source === 'project-proposal' ||
      value.source === 'project-estimator'
    ) &&
    typeof value.message === 'string' &&
    value.message.trim().length > 0 &&
    value.message.length <= MAX_INQUIRY_LENGTH,
};

export function saveJourney<
  K extends Destination,
>(
  destination: K,
  payload: Payloads[K],
): boolean {
  if (
    typeof window === 'undefined' ||
    !validators[destination](payload)
  ) {
    return false;
  }

  try {
    window.sessionStorage.setItem(
      PREFIX + destination,
      JSON.stringify({
        version: VERSION,
        createdAt: Date.now(),
        payload,
      }),
    );

    return true;
  } catch {
    return false;
  }
}

export function clearJourney(
  destination: Destination,
): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.removeItem(
      PREFIX + destination,
    );
  } catch {
    // Browser storage may be unavailable.
  }
}

export function readJourney<
  K extends Destination,
>(
  destination: K,
): Payloads[K] | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(
      PREFIX + destination,
    );

    if (!raw) {
      return null;
    }

    const value: unknown = JSON.parse(raw);

    if (
      object(value) &&
      value.version === VERSION &&
      typeof value.createdAt === 'number' &&
      Number.isFinite(value.createdAt) &&
      Date.now() >= value.createdAt &&
      Date.now() - value.createdAt <= TTL &&
      validators[destination](value.payload)
    ) {
      return value.payload;
    }
  } catch {
    // Invalid or unavailable storage.
  }

  clearJourney(destination);

  return null;
}

export function consumeJourney<
  K extends Destination,
>(
  destination: K,
): Payloads[K] | null {
  const payload = readJourney(destination);

  clearJourney(destination);

  return payload;
}

export function clearCommercialJourney(): void {
  clearJourney('estimator');
  clearJourney('proposal');
  clearJourney('inquiry');
  clearJourney('contact');
}
