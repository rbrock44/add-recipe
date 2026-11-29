// Runtime config written by the deploy workflow into app-config.js, so the build stays the same for every environment
export interface AppConfig {
  pendingRecipeUrl: string;
  submitApiKey: string;
}

declare global {
  interface Window {
    __APP_CONFIG__?: Partial<AppConfig>;
  }
}

export const DEFAULT_PENDING_RECIPE_URL = 'https://home-page-api.ryan-brock.com/recipe/pending';

export function getAppConfig(): AppConfig {
  // window is missing while prerendering
  const config = typeof window === 'undefined' ? {} : window.__APP_CONFIG__ ?? {};
  return {
    pendingRecipeUrl: config.pendingRecipeUrl || DEFAULT_PENDING_RECIPE_URL,
    submitApiKey: config.submitApiKey ?? '',
  };
}
