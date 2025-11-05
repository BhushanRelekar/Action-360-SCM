import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseOrder } from '../models/purchase-order.model';

@Component({
  selector: 'app-po-payments',
  templateUrl: './po-payments.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoPaymentsComponent {
  isModalOpen = signal(false);
  
  purchaseOrders = signal<PurchaseOrder[]>([
    { 
      id: 1, poId: 'PO-512', woIds: ['WO-1024'], vendorId: 1, vendorName: 'Global Tech Suppliers', creationDate: '2024-07-29', poAmount: 15200, 
      status: 'Issued', approvalHierarchyLevel: 3, statusInERP: 'Processed', deliveryProofUploaded: true, deliveryAcknowledgedBy: 'EMP-B01',
      invoiceId: 'INV-GTS-001', invoiceAmount: 15200, invoiceDate: '2024-08-16', invoiceApprovalStatus: 'Approved', erpInvoiceValidationStatus: 'Passed',
      paymentStatus: 'Paid', paymentMode: 'NEFT', paymentReferenceNumber: 'PAY-XYZ-9876', prNumber: 'PR-MUM-789', deliveryTATBreach: false 
    },
    { 
      id: 2, poId: 'PO-513', woIds: ['WO-1025'], vendorId: 4, vendorName: 'Premium Prints', creationDate: '2024-08-07', poAmount: 4500, 
      status: 'Approved', approvalHierarchyLevel: 2, statusInERP: 'Pending', deliveryProofUploaded: false,
      paymentStatus: 'Pending', prNumber: 'PR-DEL-790', deliveryTATBreach: false
    },
     { 
      id: 3, poId: 'PO-514', woIds: ['WO-1026'], vendorId: 1, vendorName: 'Global Tech Suppliers', creationDate: '2024-08-01', poAmount: 8000, 
      status: 'Issued', approvalHierarchyLevel: 3, statusInERP: 'Processed', deliveryProofUploaded: true, deliveryAcknowledgedBy: 'EMP-C01',
      invoiceId: 'INV-GTS-002', invoiceAmount: 8200, invoiceDate: '2024-08-20', invoiceApprovalStatus: 'Rejected', invoiceRejectionReason: 'Amount mismatch',
      paymentStatus: 'Rejected', prNumber: 'PR-BLR-791', deliveryTATBreach: true
    }
  ]);

  selectedPO = signal<PurchaseOrder | null>(null);

  openModal(po: PurchaseOrder) {
    this.selectedPO.set({ ...po });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  savePO() {
    const poToSave = this.selectedPO();
    if (poToSave) {
       this.purchaseOrders.update(pos => pos.map(p => p.id === poToSave.id ? poToSave : p));
    }
    this.closeModal();
  }
}
