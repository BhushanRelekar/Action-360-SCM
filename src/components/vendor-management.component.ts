import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vendor } from '../models/vendor.model';

@Component({
  selector: 'app-vendor-management',
  templateUrl: './vendor-management.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VendorManagementComponent {
  isModalOpen = signal(false);
  modalTitle = signal('Add New Vendor');

  vendors = signal<Vendor[]>([
    { id: 1, vendorId: 'VEND-A1', companyName: 'Global Tech Suppliers', contactPerson: 'John Doe', email: 'john@gts.com', mobileNumber: '123-456-7890', panNumber: 'ABCDE1234F', gstNumber: '22ABCDE1234F1Z5', agreementStatus: 'Accepted', empanelmentExpiryDate: '2025-12-31', fcuStatus: 'Verified', isBlacklisted: false, remarks: 'Reliable partner for electronics.', deliveryDelayCount: 2, vendorScore: 95, assignedWOCount: 15, acceptedWOCount: 14, status: 'Verified', lastUpdatedBy: 'EMP-001', lastUpdatedDate: '2024-07-25', lastActivityDate: '2024-07-28' },
    { id: 2, vendorId: 'VEND-B2', companyName: 'Office Essentials Ltd.', contactPerson: 'Jane Smith', email: 'jane@oe.com', mobileNumber: '987-654-3210', panNumber: 'FGHIJ5678K', gstNumber: '29FGHIJ5678K1Z2', agreementStatus: 'Pending', empanelmentExpiryDate: '2026-06-30', fcuStatus: 'Pending', isBlacklisted: false, remarks: 'New vendor, first order pending.', deliveryDelayCount: 0, vendorScore: 88, assignedWOCount: 2, acceptedWOCount: 1, status: 'Verification Pending', lastUpdatedBy: 'EMP-002', lastUpdatedDate: '2024-07-20' },
    { id: 3, vendorId: 'VEND-C3', companyName: 'Quick Print Services', contactPerson: 'Mike Ross', email: 'mike@qps.com', mobileNumber: '555-123-4567', panNumber: 'KLMNO9012P', gstNumber: '27KLMNO9012P1Z9', agreementStatus: 'Not Accepted', isBlacklisted: true, remarks: 'Multiple delivery delays, blacklisted.', deliveryDelayCount: 12, vendorScore: 45, assignedWOCount: 25, acceptedWOCount: 10, status: 'Verified', lastUpdatedBy: 'EMP-001', lastUpdatedDate: '2024-06-15' }
  ]);

  currentVendor = signal<Partial<Vendor>>({});

  openModal(vendor: Vendor | null = null) {
    const today = new Date().toISOString().split('T')[0];
    if (vendor) {
      this.modalTitle.set('Edit Vendor');
      this.currentVendor.set({ 
        ...vendor,
        lastUpdatedBy: 'EMP-003', // Assume current user
        lastUpdatedDate: today
      });
    } else {
      this.modalTitle.set('Add New Vendor');
      this.currentVendor.set({
        vendorId: `VEND-${String(this.vendors().length + 1).padStart(2,'0')}`,
        status: 'Verification Pending',
        agreementStatus: 'Pending',
        isBlacklisted: false,
        deliveryDelayCount: 0,
        vendorScore: 70,
        assignedWOCount: 0,
        acceptedWOCount: 0,
        empanelmentExpiryDate: new Date().toISOString().split('T')[0],
        lastUpdatedBy: 'EMP-003',
        lastUpdatedDate: today
      });
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveVendor() {
    const vendorToSave = this.currentVendor() as Vendor;
    if (vendorToSave.id) {
      this.vendors.update(vendors =>
        vendors.map(v => v.id === vendorToSave.id ? vendorToSave : v)
      );
    } else {
      vendorToSave.id = Date.now();
      this.vendors.update(vendors => [...vendors, vendorToSave]);
    }
    this.closeModal();
  }

  deleteVendor(id: number) {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.vendors.update(vendors => vendors.filter(v => v.id !== id));
    }
  }

  // A mock handler for file inputs
  onFileChange(event: Event, field: keyof Vendor) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const fileName = input.files[0].name;
      this.currentVendor.update(vendor => ({...vendor, [field]: fileName }));
    }
  }
}