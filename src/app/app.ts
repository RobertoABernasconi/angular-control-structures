import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayerService } from './player.service';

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
  players = inject(PlayerService).players;

  isLoading: boolean = true;

  role: string = 'view';

  roleOptions: string[] = ['view', 'edit', 'delete'];

  protected readonly title = 'angular-control-structures';
}