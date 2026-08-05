import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Pokemon, PokemonListResponse } from '../types/pokemon.type';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  pokemons: Pokemon[] = [];
  isLoading = true;
  hasError = false;
  errorMessage = '';

  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private httpClient: HttpClient) {
    this.carregarPokemons();
  }

  async carregarPokemons(): Promise<void> {
    this.isLoading = true;
    this.hasError = false;

    try {
      const response = await firstValueFrom(
        this.httpClient.get<PokemonListResponse>(`${this.apiUrl}?limit=151`)
      );
      this.pokemons = response.results;
    } catch (error) {
      this.hasError = true;
      this.errorMessage = 'Failed to load Pokemon. Please try again later.';
      this.pokemons = [];
    } finally {
      this.isLoading = false;
    }
  }
}
