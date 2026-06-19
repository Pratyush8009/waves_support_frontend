import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@Component({
  selector: 'app-waves-sidebar',
  imports: [
    RouterOutlet,
    NzIconModule,
    NzLayoutModule,
    NzMenuModule
  ],
  templateUrl: './waves-sidebar.html',
  styleUrl: './waves-sidebar.css',
})
export class WavesSidebar {
  isCollapsed = false;
  constructor(private router: Router) { }
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
