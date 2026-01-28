import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent, SidebarConfig } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss',
})
export class DashboardLayoutComponent {
  sidebarCollapsed = false;

  sidebarConfig: SidebarConfig = {
    title: 'Dashboard',
    menuItems: [
      { label: 'Overview', icon: '📊', route: '/dashboard' },
      { label: 'Analytics', icon: '📈', route: '/dashboard/analytics' },
      {
        label: 'Reports',
        icon: '📋',
        children: [
          { label: 'Daily', icon: '📅', route: '/dashboard/reports/daily' },
          { label: 'Weekly', icon: '📆', route: '/dashboard/reports/weekly' },
          { label: 'Monthly', icon: '🗓️', route: '/dashboard/reports/monthly' },
        ],
      },
      { label: 'Notifications', icon: '🔔', route: '/dashboard/notifications' },
      { label: 'Calendar', icon: '📅', route: '/dashboard/calendar' },
    ],
    footerItems: [
      { label: 'Settings', icon: '⚙️', route: '/dashboard/settings' },
      { label: 'Help', icon: '❓', route: '/dashboard/help' },
    ],
  };

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
