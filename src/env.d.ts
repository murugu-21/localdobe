/// <reference types="astro/client" />
/// <reference types="vite-plugin-pwa/client" />
/// <reference types="vite-plugin-pwa/info" />

interface ImportMetaEnv {
  /** PostHog browser analytics configuration. */
  readonly PUBLIC_POSTHOG_PROJECT_TOKEN?: string;
  readonly PUBLIC_POSTHOG_HOST?: string;
  /** The PostHog API survey and its open-text question that /feedback/ answers. */
  readonly PUBLIC_POSTHOG_FEEDBACK_SURVEY_ID?: string;
  readonly PUBLIC_POSTHOG_FEEDBACK_QUESTION_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  posthog?: {
    capture: (event: string, properties?: Record<string, unknown>) => void;
  };
}
