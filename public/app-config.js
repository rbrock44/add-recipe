// Local default. The deploy workflow overwrites this file with the real submit key.
// Without a key, submissions are rejected (401), so local saves fail unless you fill one in here.
window.__APP_CONFIG__ = {
  pendingRecipeUrl: 'https://home-page-api.ryan-brock.com/recipe/pending',
  submitApiKey: ''
};
