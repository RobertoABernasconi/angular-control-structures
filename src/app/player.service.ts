import { Service } from '@angular/core';

export interface Player {
  id: number;
  name: string;
  position: string;
}

@Service()
export class PlayerService {
  players: Player[] = [
    { id: 1, name: 'Alex', position: 'Forward' },
    { id: 2, name: 'Ben', position: 'Midfielder' },
    { id: 3, name: 'Chris', position: 'Defender' },
    { id: 4, name: 'Dana', position: 'Goalkeeper' },
    { id: 5, name: 'Eli', position: 'Forward' },
  ];
}