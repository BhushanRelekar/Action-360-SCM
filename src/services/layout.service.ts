import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  isSidebarOpen = signal(false);
  isMobileView = signal(false);

  toggleSidebar() {
    this.isSidebarOpen.update(value => !value);
  }

  toggleMobileView() {
    this.isMobileView.update(value => !value);
  }
}
