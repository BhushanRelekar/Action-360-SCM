import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard.component';
import { InventoryComponent } from './components/inventory.component';
import { VendorManagementComponent } from './components/vendor-management.component';
import { VendorPortalComponent } from './components/vendor-portal.component';
import { WorkOrderComponent } from './components/work-order.component';
import { BiddingComponent } from './components/bidding.component';
import { PoPaymentsComponent } from './components/po-payments.component';
import { DeliveryComponent } from './components/delivery.component';
import { MaterialRequirementComponent } from './components/material-requirement.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: 'material-requirement', component: MaterialRequirementComponent },
  { path: 'vendor-management', component: VendorManagementComponent },
  { path: 'vendor-portal', component: VendorPortalComponent },
  { path: 'work-order-creation', component: WorkOrderComponent },
  { path: 'bidding', component: BiddingComponent },
  { path: 'po-payments', component: PoPaymentsComponent },
  { path: 'delivery', component: DeliveryComponent },
  { path: '**', redirectTo: 'dashboard' } // Wildcard route for a 404 page
];