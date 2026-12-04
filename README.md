# Website

This website is built using [Docusaurus 2](https://v2.docusaurus.io/), a modern static website generator.

## Build status
[![Netlify Status](https://api.netlify.com/api/v1/badges/7d952783-debe-4cca-bdd5-1a468f32baed/deploy-status)](https://app.netlify.com/sites/pensive-darwin-90a9ff/deploys)

## Installation

```console
yarn install
```

## Local Development

```console
yarn start
```

This command starts a local development server and open up a browser window. Most changes are reflected live without having to restart the server.

## Build

```console
yarn install
yarn run build
```

The build disables Node's experimental web storage when supported, avoiding
server-rendering warnings. This does not affect storage in visitors' browsers.
It also disables Docusaurus's optional update notification, which otherwise
requires Yarn to be installed even when building with npm.

## Update

Update package.json with new versions

```console
yarn install
yarn run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

```console
GIT_USER=<Your GitHub username> USE_SSH=true yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
