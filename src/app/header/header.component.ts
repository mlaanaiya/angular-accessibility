import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ROUTE_TOKENS } from '../models/route-tokens';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
  ]
})
export class HeaderComponent {
  readonly ROUTE_TOKENS = ROUTE_TOKENS;
  isMenuOpen = false;

  readonly primaryLinks = [
    { label: 'Menu Galactique', href: '#menu', type: 'anchor' as const },
    { label: 'Exp?rience X', href: '#experience', type: 'anchor' as const },
    { label: 'Desserts & Drinks', href: '#sweet', type: 'anchor' as const },
    { label: 'Contact', route: ROUTE_TOKENS.contact, type: 'route' as const },
  ];

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
