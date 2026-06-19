import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzInputModule } from 'ng-zorro-antd/input';

interface MenuItem {
  id: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-unit-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet,
    NzIconModule,
    NzLayoutModule,
    NzMenuModule,
    NzInputModule,
    RouterModule
  ],
  templateUrl: './unit-sidebar.html',
  styleUrl: './unit-sidebar.css',
})
export class UnitSidebar {
  isCollapsed = false;
  searchQuery = ''; 

  // Centralized dynamic menu options with uniform base unit pathing
  menuItems: MenuItem[] = [
    { id: "issue1", label: "Can't Create a Team inside a Unit", route: '/unit' },
    { id: "issue2", label: "Can't Create a Unit", route: '/unit' }
  ];

  constructor(private router: Router) { }

  navigateTo(route: string): void {
    if (route) {
      this.router.navigate([route]);
    }
  }

  // Computed filtering utility reacting to searchQuery changes
  get filteredMenuItems(): MenuItem[] {
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) {
      return this.menuItems;
    }
    return this.menuItems.filter(item =>
      item.label.toLowerCase().includes(query)
    );
  }
}