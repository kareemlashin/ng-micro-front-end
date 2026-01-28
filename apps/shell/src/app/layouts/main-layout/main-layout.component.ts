import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SidebarComponent, SidebarConfig, MenuItem } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements OnInit {
  sidebarCollapsed = false;
  currentModule = '';
  headerTitle = '';

  sidebarConfig: SidebarConfig = {
    title: 'Menu',
    menuItems: [],
    footerItems: [],
  };

  private menuConfigs: Record<string, { title: string; items: MenuItem[]; footer: MenuItem[] }> = {
    suber: {
      title: 'Super Admin',
      items: [
        { label: 'Dashboard', icon: '🏠', route: '/suber' },
        {
          label: 'Organizations',
          icon: '🏢',
          children: [
            { label: 'All Orgs', icon: '📋', route: '/suber/orgs' },
            { label: 'Add Org', icon: '➕', route: '/suber/orgs/add' },
            { label: 'Settings', icon: '⚙️', route: '/suber/orgs/settings' },
          ],
        },
        {
          label: 'Admins',
          icon: '👔',
          children: [
            { label: 'All Admins', icon: '📋', route: '/suber/admins' },
            { label: 'Add Admin', icon: '➕', route: '/suber/admins/add' },
            { label: 'Permissions', icon: '🔐', route: '/suber/admins/permissions' },
          ],
        },
        { label: 'Billing', icon: '💳', route: '/suber/billing' },
        { label: 'System Logs', icon: '📜', route: '/suber/logs' },
        { label: 'Analytics', icon: '📊', route: '/suber/analytics' },
      ],
      footer: [
        { label: 'Global Settings', icon: '⚙️', route: '/suber/settings' },
        { label: 'Logout', icon: '🚪', route: '/auth' },
      ],
    },
    guest: {
      title: 'Guest Portal',
      items: [
        { label: 'Home', icon: '🏠', route: '/guest' },
        { label: 'Browse', icon: '🔍', route: '/guest/browse' },
        { label: 'Categories', icon: '📂', route: '/guest/categories' },
        { label: 'Popular', icon: '⭐', route: '/guest/popular' },
        { label: 'Recent', icon: '🕒', route: '/guest/recent' },
        { label: 'Help', icon: '❓', route: '/guest/help' },
      ],
      footer: [
        { label: 'Login', icon: '🔑', route: '/auth' },
        { label: 'Register', icon: '📝', route: '/register' },
      ],
    },
    subAdmin: {
      title: 'Sub Admin',
      items: [
        { label: 'Dashboard', icon: '🏠', route: '/subAdmin' },
        {
          label: 'Users',
          icon: '👥',
          children: [
            { label: 'View Users', icon: '📋', route: '/subAdmin/users' },
            { label: 'Pending', icon: '⏳', route: '/subAdmin/users/pending' },
          ],
        },
        {
          label: 'Content',
          icon: '📝',
          children: [
            { label: 'Moderate', icon: '🔍', route: '/subAdmin/content/moderate' },
            { label: 'Reported', icon: '⚠️', route: '/subAdmin/content/reported' },
          ],
        },
        { label: 'Messages', icon: '💬', route: '/subAdmin/messages' },
        { label: 'Tasks', icon: '✅', route: '/subAdmin/tasks' },
        { label: 'Reports', icon: '📈', route: '/subAdmin/reports' },
      ],
      footer: [
        { label: 'My Profile', icon: '👤', route: '/subAdmin/profile' },
        { label: 'Logout', icon: '🚪', route: '/auth' },
      ],
    },
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateMenuFromRoute(this.router.url);

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateMenuFromRoute(event.urlAfterRedirects);
      });
  }

  private updateMenuFromRoute(url: string): void {
    const segments = url.split('/').filter(Boolean);
    const module = segments[0] || '';

    if (this.menuConfigs[module]) {
      this.currentModule = module;
      const config = this.menuConfigs[module];
      this.headerTitle = config.title;
      this.sidebarConfig = {
        title: config.title,
        menuItems: config.items,
        footerItems: config.footer,
      };
    }
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
