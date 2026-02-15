type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return;

  const payload = { ...params };
  const win = window as Window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };

  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, payload);
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: eventName, ...payload });
  }
}
