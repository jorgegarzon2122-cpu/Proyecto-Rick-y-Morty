import { Component, OnInit } from '@angular/core';
import { CharacterService, Character } from './services/character.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  characters: Character[] = [];
  loading = true;
  error = '';

  constructor(private characterService: CharacterService) {}

  ngOnInit() {
    this.getCharacters();
  }

  getCharacters() {
    this.loading = true;
    this.characterService.getCharacters().subscribe({
      next: (data) => {
        this.characters = data.results;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar personajes';
        this.loading = false;
      }
    });
  }
}
