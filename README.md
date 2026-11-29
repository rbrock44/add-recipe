# Add Recipe

> This website helps take a recipe and turn it into JSON format for my main [family recipe website](https://family-recipes.ryan-brock.com/). <br/>
> [Live - Add Recipe](https://add-recipe.ryan-brock.com/)

![preview](/screenshot/main.png)

---

## Table of Contents

- [What's My Purpose?](#whats-my-purpose)
- [How to Use](#how-to-use)
- [Technologies](#technologies)
- [Getting Started (Local Setup)](#getting-started-local-setup)
  - [Run Locally](#run-locally)
  - [Test](#test)
  - [GitHub Actions](#github-actions)
  - [Build](#build)
  - [Deploy](#deploy)
- [How to Contribute](#how-to-contribute)

---

## What's My Purpose?

This is a prerendered single-page Angular frontend created to assist in taking a recipe and turn it into JSON format for my main [family recipe website](https://family-recipes.ryan-brock.com/). After clicking 'Save Recipe', the payload is sent straight to the [home-page-api](https://github.com/rbrock44/home-page-api) pending recipe endpoint. It waits there until it is approved on [home-page](https://home-page.ryan-brock.com/recipes), then family-recipes publishes it. <br/>

---

## How to Use

Fill this form out and click `Save Recipe` to submit your recipe for review on the [family recipe website](https://family-recipes.ryan-brock.com/).

- Recipe Name
- Author
- Category 
    - Select Category from dropdown
- Ingredients
    - `Add Ingredient` - Use to add as many ingredients as needed
    - Each ingredient needs an amount and name (description)
        - use decimals (EX: 1/2 = 0.5)
- Instructions
- Yield (Optional)
    - Amount
    - Description

Screenshot:

---

## Technologies

- Framework: `Angular 22`
- Language: `TypeScript 6`
- UI: `Angular Material 22`
- Testing: `Karma 6`
- Runtime: `Node 24`
- Deployment: `GitHub Pages`

---

## Getting Started (Local Setup)

- Install [Node](https://nodejs.org/en) 24 (pinned in `.nvmrc`)
- Clone the [repo](https://github.com/rbrock44/add-recipe)

### Run Locally

```
npm install
npm start
```

Opens at `http://localhost:4200`. Saving needs a submit key: put it in `submitApiKey` in `public/app-config.js` (don't commit it), or saves come back 401.

### Test

```
npm test
```

Unit tests run with Karma.

### GitHub Actions

- `deploy.yml`
    - Trigger: push to `master`
    - Steps: installs dependencies, runs unit tests (`ng test --watch=false --browsers=ChromeHeadless`), builds with `npm run deploy`, writes `app-config.js` with the submit key, adds the `CNAME`, publishes `dist/add-recipe/browser` to GitHub Pages
    - Required secrets:
        - `RECIPE_SUBMIT_API_KEY`: written into `app-config.js` at build time and sent as `X-API-Key`. It can only submit recipes, so it is safe in public JS. The build fails without it

### Build

```
npm run build
```

Output goes to `dist/add-recipe/`.

### Deploy

Pushing to `master` deploys through GitHub Actions. `npm run prod` builds and publishes from your machine with `gh-pages`, but CI is the normal path.

---

## How to Contribute

Found a typo or a small, obvious fix? Open a PR directly.
Want to change behavior or add something bigger? Open an issue first so we can talk it through before you put in the work.
