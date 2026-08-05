# Pokédex

Aplicativo Pokédex desenvolvido com [Angular 15](https://angular.io/) e a [PokéAPI](https://pokeapi.co/). Navegue pelos 151 Pokémon originais com sprites, nomes e números da Pokédex.

## Funcionalidades

- Navegue pelos 151 Pokémon originais
- Sprites oficiais da Pokémon
- Estado de carregamento e tratamento de erros
- Layout responsivo de cards
- Formatação de nomes com *titlecase*

## Tecnologias

- **Angular** 15
- **RxJS** 7 — `firstValueFrom` para requisições HTTP assíncronas
- **PokéAPI** — API REST gratuita de Pokémon

## Desenvolvimento

```bash
npm install        # Instala as dependências
ng serve           # Inicia o servidor em http://localhost:4200
ng test            # Executa os testes unitários
ng build           # Compila para produção
```

## Implantado

Disponível em [GitHub Pages](https://jacksonjeanps.github.io/Angular-Pokedex/).

```bash
npm run deploy     # Compila e implanta no GitHub Pages (branch gh-pages)
```
