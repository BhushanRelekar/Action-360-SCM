import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../services/layout.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  layoutService = inject(LayoutService);
  isMobileView = this.layoutService.isMobileView;
  isProfileMenuOpen = false;

  toggleSidebar() {
    this.layoutService.toggleSidebar();
  }
  
  toggleMobileView() {
    this.layoutService.toggleMobileView();
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }
}
