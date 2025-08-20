/* Analytics utilities */

export function trackEvent(eventCategory: string, eventAction: string, eventLabel: string, eventValue?: number): void {
  try {
    if (window && window.ga) {
      window.ga('send', 'event', eventCategory, eventAction, eventLabel, eventValue);
    }
  } catch (error) {
    console.error('Analytics tracking error:', error);
  }
}

export function logPageView(url: string): void {
  try {
    if (window && window.ga) {
      window.ga('send', 'pageview', url);
    }
  } catch (error) {
    console.error('Analytics pageview error:', error);
  }
}