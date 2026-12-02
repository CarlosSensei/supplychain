import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { TopbarComponent } from '../../shared/components/topbar/topbar.component';

@Component({
  selector: 'app-shell',

  standalone: true,

  imports: [
    RouterOutlet,
    SidebarComponent,
    TopbarComponent
  ],

  templateUrl: './app-shell.component.html',

  styleUrls: ['./app-shell.component.scss']
})
export class AppShellComponent {}