import { test, expect, type Page } from '@playwright/test';
import { gotoHydrated } from './navigation';

/**
 * The feedback form sends one `survey sent` event and only then says so.
 *
 * Like analytics.spec.ts, an init script wraps `capture` the moment
 * initAnalytics assigns the SDK to `window.posthog`. This wrapper does not call
 * through: posthog-js drops every capture from a WebDriver browser (see
 * DEPLOY.md) and returns undefined, which the form rightly reports as a
 * failure. Returning a value stands in for the SDK accepting the event.
 * playwright.config.ts builds with fixed survey and question ids.
 */

interface PostHogCall { event: string; props: Record<string, unknown> }

declare global {
  interface Window {
    __phCalls?: PostHogCall[];
  }
}

async function setUpSink(page: Page, { accept }: { accept: boolean }) {
  await page.addInitScript((accept) => {
    let value: unknown;
    window.__phCalls = [];
    Object.defineProperty(window, 'posthog', {
      configurable: true,
      get: () => value,
      set: (ph: { capture: (event: string, props?: Record<string, unknown>) => unknown }) => {
        value = ph;
        ph.capture = (event, props) => {
          window.__phCalls!.push({ event, props: props ?? {} });
          return accept ? { event } : undefined;
        };
      },
    });
  }, accept);
  await page.route('**/*', (route) => {
    const { hostname } = new URL(route.request().url());
    return hostname === 'localhost' || hostname === '127.0.0.1' ? route.continue() : route.abort();
  });
}

test('feedback is sent as a survey response tagged with the tool it came from', async ({ page }) => {
  await setUpSink(page, { accept: true });
  await gotoHydrated(page, '/feedback/?from=/merge-pdf/');

  await page.getByTestId('feedback-text').fill('Merging worked. Please add PDF to Word.');
  await page.getByRole('button', { name: 'Send feedback' }).click();
  await expect(page.getByRole('status')).toContainText('your feedback was sent');

  const surveys = (await page.evaluate(() => window.__phCalls ?? [])).filter((c) => c.event === 'survey sent');
  expect(surveys).toHaveLength(1);
  expect(surveys[0].props).toMatchObject({
    $survey_id: 'e2e-feedback-survey',
    '$survey_response_e2e-feedback-question': 'Merging worked. Please add PDF to Word.',
    $survey_completed: true,
    tool: 'merge-pdf',
  });
});

test('a dropped response shows the failure and keeps the text', async ({ page }) => {
  await setUpSink(page, { accept: false });
  await gotoHydrated(page, '/feedback/?from=/merge-pdf/');

  await page.getByTestId('feedback-text').fill('This should not vanish.');
  await page.getByRole('button', { name: 'Send feedback' }).click();
  await expect(page.getByRole('alert')).toContainText('could not be sent');
  await expect(page.getByTestId('feedback-text')).toHaveValue('This should not vanish.');
  await expect(page.locator('article a[href^="mailto:"]')).toBeVisible();
});

test('the footer links to feedback from the page the visitor is on', async ({ page }) => {
  await gotoHydrated(page, '/merge-pdf/');
  await expect(page.locator('footer').getByRole('link', { name: 'Feedback' })).toHaveAttribute(
    'href',
    '/feedback/?from=%2Fmerge-pdf%2F',
  );
});
