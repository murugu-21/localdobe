import { test, expect, type Page } from '@playwright/test';
import { gotoHydrated } from './navigation';

// The capture wrapper does not call through: posthog-js drops every capture
// from a WebDriver browser and returns undefined.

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
      set: (ph: {
        capture: (event: string, props?: Record<string, unknown>) => unknown;
        displaySurvey: (surveyId: string, options: Record<string, unknown>) => void;
        getSurveys: (callback: () => void) => void;
      }) => {
        value = ph;
        ph.capture = (event, props) => {
          window.__phCalls!.push({ event, props: props ?? {} });
          return accept ? { event } : undefined;
        };
        ph.getSurveys = (callback) => callback();
        ph.displaySurvey = (surveyId, options) => {
          window.__phCalls!.push({ event: 'displaySurvey', props: { surveyId, ...options } });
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

test('downloading a result, not uploading a file, opens the feedback popover', async ({ page }) => {
  await setUpSink(page, { accept: true });
  await gotoHydrated(page, '/merge-pdf/');
  const popovers = async () =>
    (await page.evaluate(() => window.__phCalls ?? [])).filter((c) => c.event === 'displaySurvey');

  await page.getByTestId('file-input').setInputFiles(['e2e/.fixtures/a.pdf', 'e2e/.fixtures/b.pdf']);
  await page.getByTestId('run-tool').click();
  await expect(page.getByTestId('download-result')).toBeVisible();
  await expect.poll(() => page.evaluate(() => !!window.posthog)).toBe(true);
  expect(await popovers()).toEqual([]);

  const download = page.waitForEvent('download');
  await page.getByTestId('download-result').click();
  await download;
  await expect.poll(popovers).toEqual([
    { event: 'displaySurvey', props: expect.objectContaining({ surveyId: 'e2e-feedback-survey', displayType: 'popover' }) },
  ]);
});

test('the footer links to feedback from the page the visitor is on', async ({ page }) => {
  await gotoHydrated(page, '/merge-pdf/');
  await expect(page.locator('footer').getByRole('link', { name: 'Feedback' })).toHaveAttribute(
    'href',
    '/feedback/?from=%2Fmerge-pdf%2F',
  );
});
