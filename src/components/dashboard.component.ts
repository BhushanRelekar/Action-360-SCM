import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  stats = [
    { title: 'Open Work Orders', value: 74, icon: 'fa-file-signature', color: 'blue' },
    { title: 'Pending Deliveries', value: 12, icon: 'fa-truck-fast', color: 'orange' },
    { title: 'Vendors Onboarded', value: 256, icon: 'fa-users-gear', color: 'green' },
    { title: 'Payments Processed', value: '$1.2M', icon: 'fa-credit-card', color: 'indigo' }
  ];
}
