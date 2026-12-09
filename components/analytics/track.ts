type AnalyticsEvent =
  | 'business_solution_selected'
  | 'service_package_selected'
  | 'estimator_started'
  | 'estimator_completed'
  | 'proposal_started'
  | 'proposal_completed'
  | 'consultation_started'
  | 'contact_prefilled'
  | 'contact_submitted'
  | 'project_demo_opened'
  | 'project_repository_opened';

type AnalyticsProperties = {
  locale?: 'en' | 'ko' | 'fr';
  service?: string;
  project?: string;
  category?: string;
  currency?: string;
};

type AnalyticsWindow = Window & {
  umami?: {
    track: (
      event: string,
      data?: AnalyticsProperties,
    ) => unknown;
  };
};

export function trackEvent(
  event: AnalyticsEvent,
  properties?: AnalyticsProperties,
): void {
  if (
    typeof window === 'undefined' ||
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== 'true'
  ) {
    return;
  }

  const analyticsWindow =
    window as AnalyticsWindow;

  if (!analyticsWindow.umami) {
    return;
  }

  try {
    const result =
      analyticsWindow.umami.track(
        event,
        properties,
      );

    void Promise.resolve(result).catch(() => {
      // Analytics must never interrupt
      // the customer's workflow.
    });
  } catch {
    // Analytics failures must not affect
    // the application.
  }
}
