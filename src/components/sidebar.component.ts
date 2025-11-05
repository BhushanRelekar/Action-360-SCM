import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../services/layout.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent {
  layoutService = inject(LayoutService);
  isSidebarOpen = this.layoutService.isSidebarOpen;
  
  navItems = [
    { path: '/dashboard', icon: 'fa-solid fa-table-columns', name: 'Dashboard' },
    { path: '/inventory', icon: 'fa-solid fa-boxes-stacked', name: 'Inventory' },
    { path: '/material-requirement', icon: 'fa-solid fa-file-import', name: 'Material Req.' },
    { path: '/vendor-management', icon: 'fa-solid fa-users-gear', name: 'Vendor Management' },
    { path: '/vendor-portal', icon: 'fa-solid fa-briefcase', name: 'Vendor Portal' },
    { path: '/work-order-creation', icon: 'fa-solid fa-file-signature', name: 'WO Creation' },
    { path: '/bidding', icon: 'fa-solid fa-gavel', name: 'Bidding' },
    { path: '/po-payments', icon: 'fa-solid fa-credit-card', name: 'PO & Payments' },
    { path: '/delivery', icon: 'fa-solid fa-truck-fast', name: 'Delivery' }
  ];

  closeSidebar() {
    if (window.innerWidth < 768 || this.layoutService.isMobileView()) {
      this.layoutService.isSidebarOpen.set(false);
    }
  }
}