import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NavLink {
  label: string;
  path: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Exercises', path: '/exercises' },
  { label: 'Workout Blocks', path: '/workout-blocks' },
  { label: 'Sessions', path: '/sessions' },
];

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  protected navLinks: NavLink[] = NAV_LINKS;
}
