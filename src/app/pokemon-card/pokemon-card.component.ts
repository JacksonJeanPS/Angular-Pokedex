import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrls: ['./pokemon-card.component.sass'],
})
export class PokemonCardComponent implements OnChanges {
  @Input()
  pokemon!: string;
  @Input()
  numero!: number;

  imgUrl = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['numero'] || changes['pokemon']) {
      this.imgUrl = this.buildImageUrl();
    }
  }

  private buildImageUrl(): string {
    const formatted = this.leadingZero(this.numero, 3);
    return `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${formatted}.png`;
  }

  leadingZero(str: string | number, size = 3): string {
    let s = String(str);

    while (s.length < (size || 2)) {
      s = '0' + s;
    }

    return s;
  }
}
