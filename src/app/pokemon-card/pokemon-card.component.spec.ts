import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SimpleChange } from '@angular/core';

import { PokemonCardComponent } from './pokemon-card.component';

describe('PokemonCardComponent', () => {
  let component: PokemonCardComponent;
  let fixture: ComponentFixture<PokemonCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PokemonCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonCardComponent);
    component = fixture.componentInstance;
    component.pokemon = 'Pikachu';
    component.numero = 25;
    component.ngOnChanges({
      pokemon: new SimpleChange(undefined, 'Pikachu', true),
      numero: new SimpleChange(undefined, 25, true),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the pokemon name', () => {
    const b = fixture.debugElement.query(By.css('b'));
    expect(b.nativeElement.textContent).toContain('Pikachu');
  });

  it('should build image URL with leading zero', () => {
    expect(component.imgUrl).toContain('025.png');
  });
});
