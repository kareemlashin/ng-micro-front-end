import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent, SidebarConfig } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  sidebarCollapsed = false;

  sidebarConfig: SidebarConfig = {
    title: 'Admin Panel',
    menuItems: [
      { label: 'Dashboard', icon: '🏠', route: '/admin' },
      {
        label: 'Users',
        icon: '👥',
        children: [
          { label: 'All Users', icon: '📋', route: '/admin/users' },
          { label: 'Add User', icon: '➕', route: '/admin/users/add' },
          { label: 'Roles', icon: '🔐', route: '/admin/users/roles' },
        ],
      },
      {
        label: 'Content',
        icon: '📝',
        children: [
          { label: 'Pages', icon: '📄', route: '/admin/content/pages' },
          { label: 'Posts', icon: '📰', route: '/admin/content/posts' },
          { label: 'Media', icon: '🖼️', route: '/admin/content/media' },
        ],
      },
      {
        label: 'System',
        icon: '⚙️',
        children: [
          { label: 'Settings', icon: '🔧', route: '/admin/system/settings' },
          { label: 'Logs', icon: '📜', route: '/admin/system/logs' },
          { label: 'Backup', icon: '💾', route: '/admin/system/backup' },
        ],
      },
      { label: 'Analytics', icon: '📊', route: '/admin/analytics' },
      { label: 'Reports', icon: '📈', route: '/admin/reports' },
    ],
    footerItems: [
      { label: 'Profile', icon: '👤', route: '/admin/profile' },
      { label: 'Logout', icon: '🚪', route: '/auth' },
    ],
  };

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
