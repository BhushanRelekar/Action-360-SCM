import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkOrder } from '../models/work-order.model';
import { PurchaseOrder } from '../models/purchase-order.model';

type PortalTab = 'onboarding' | 'work-orders' | 'delivery' | 'payments' | 'registration';

@Component({
  selector: 'app-vendor-portal',
  templateUrl: './vendor-portal.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VendorPortalComponent {
  // Simulating a logged-in state. 'registration' for new vendors, 'onboarding' for existing.
  vendorState = signal<'new' | 'loggedIn'>('loggedIn'); 
  activeTab = signal<PortalTab>('onboarding');

  // Mock data for a logged-in vendor
  vendorOnboarding = signal({
    empanelmentId: 'EMP-VEND-A1',
    initiatedBy: 'John Doe (Vendor)',
    onboardingDate: '2024-01-15',
    empanelmentStatus: 'Approved',
    approvalDate: '2024-01-20',
    vendorCategory: 'Electronics Supplier',
    serviceableRegions: 'Mumbai, Delhi, Bangalore',
    documentsVerified: true,
    comments: 'All documents are in order.',
    agreementAccepted: true,
    agreementDocument: 'Agreement_GTS.pdf'
  });

  vendorWorkOrders = signal<WorkOrder[]>([
     { id: 1, workOrderId: 'WO-1024', creationDate: '2024-07-28', requestedBy: 'Bishr Gogari (BM) - 9876543210', deliveryLocation: 'Mumbai Base', deliveryDeadline: '2024-08-15', status: 'Accepted by Vendor', assignedVendorId: 1, items: [{name: 'Flex Board', quantity: 50}], poId: 'PO-512', comments: 'Urgent requirement for new branch.' },
     { id: 4, workOrderId: 'WO-1027', creationDate: '2024-08-01', requestedBy: 'RMO Team - 9123456789', deliveryLocation: 'Delhi Base', deliveryDeadline: '2024-08-25', status: 'Allocated', assignedVendorId: 1, items: [{name: 'LED Screens', quantity: 10}], poId: 'PO-513', comments: 'Standard restock.' }
  ]);
  
  vendorPOs = signal<Partial<PurchaseOrder>[]>([
    { poId: 'PO-512', poDate: '2024-07-29', poAmount: 15200, status: 'Issued', woIds: ['WO-1024'], invoiceId: 'INV-GTS-001', invoiceAmount: 15200, invoiceDate: '2024-08-16', paymentStatus: 'Paid', paymentMode: 'NEFT', paymentReferenceNumber: 'PAY-XYZ-9876', remarks: 'Payment processed via NEFT.', deliveryTATBreach: false },
    { poId: 'PO-513', poDate: '2024-08-02', poAmount: 45000, status: 'Issued', woIds: ['WO-1027'], invoiceId: 'INV-GTS-003', invoiceAmount: 45000, invoiceDate: '2024-08-26', paymentStatus: 'Pending', remarks: 'Awaiting invoice submission.', deliveryTATBreach: false },
    { poId: 'PO-515', poDate: '2024-06-10', poAmount: 5500, status: 'Cancelled', woIds: ['WO-1011'], paymentStatus: 'Rejected', remarks: 'Duplicate order, cancelled by RMO.', deliveryTATBreach: true }
  ]);
  
  // Model for the registration form
  registrationData = signal({
    companyName: '', referredBy: '', contactPerson: '', email: '', mobileNumber: '', cin: '', address: '', businessCategory: '', regions: '', pan: '', gst: '', bankName: '', ifsc: '', upi: '', deliveryProvided: 'No'
  });

  // Model for delivery update form
  deliveryUpdateData = signal({
    workOrderId: '', currentStatus: 'Dispatched', dispatchDate: new Date().toISOString().split('T')[0], expectedDeliveryDate: '', delayReason: '', remarks: '', deliveryConfirmedBy: '', rescheduledDate: '', escalationTriggered: false
  });

  setTab(tab: PortalTab) {
    this.activeTab.set(tab);
  }

  submitRegistration() {
    alert('Registration submitted! Verification is pending.');
    this.vendorState.set('loggedIn'); // Simulate successful registration and login
    this.activeTab.set('onboarding');
  }

  updateWOStatus(woId: number, status: 'Accepted by Vendor' | 'Rejected by Vendor') {
    this.vendorWorkOrders.update(wos => wos.map(wo => wo.id === woId ? {...wo, status} : wo));
  }

  submitDeliveryUpdate() {
    alert(`Delivery update for ${this.deliveryUpdateData().workOrderId} submitted.`);
    // In a real app, you'd update the corresponding delivery record.
  }

  uploadInvoice(poId: string) {
    alert(`Invoice upload functionality for ${poId} would be here.`);
  }
}
