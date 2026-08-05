# Pokédex

An Angular 15 Pokémon Pokédex app built with the [PokéAPI](https://pokeapi.co/). Browse the first 151 Pokémon with sprites, names, and Pokédex numbers.

## Features

- Browse all 151 original Pokémon
- Pokémon sprites from the official Pokémon assets
- Loading state and error handling
- Responsive card layout
- Title case formatting for Pokémon names

## Tech Stack

- **Angular** 15
- **RxJS** 7 — `firstValueFrom` for async HTTP requests
- **PokéAPI** — free Pokémon REST API

## Development

```bash
npm install          # Install dependencies
ng serve             # Start dev server at http://localhost:4200
ng test              # Run unit tests
ng build             # Build for production
```

## Deployment

Deployed to [GitHub Pages](https://jacksonjeanps.github.io/Angular-Pokedex/).

```bash
npm run deploy       # Build and deploy to GitHub Pages (gh-pages branch)
```
