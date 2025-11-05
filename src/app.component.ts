import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar.component';
import { HeaderComponent } from './components/header.component';
import { LayoutService } from './services/layout.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent]
})
export class AppComponent {
  layoutService = inject(LayoutService);
  isSidebarOpen = this.layoutService.isSidebarOpen;
  isMobileView = this.layoutService.isMobileView;

  closeSidebar(): void {
    this.layoutService.isSidebarOpen.set(false);
  }
}