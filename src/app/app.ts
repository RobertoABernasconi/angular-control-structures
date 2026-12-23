import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

export interface Player {
  id: number;
  name: string;
  position: string;
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  players: Player[] = [
    { id: 1, name: 'Alex', position: 'Forward' },
    { id: 2, name: 'Ben', position: 'Midfielder' },
    { id: 3, name: 'Chris', position: 'Defender' },
    { id: 4, name: 'Dana', position: 'Goalkeeper' },
    { id: 5, name: 'Eli', position: 'Forward' },
  ];

  isLoading: boolean = true;

  role: string = 'view';

  roleOptions: string[] = ['view', 'edit', 'delete'];

  protected readonly title = signal('angular-control-structures');
}