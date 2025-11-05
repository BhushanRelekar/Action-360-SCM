import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkOrder } from '../models/work-order.model';
import { Vendor } from '../models/vendor.model';
import { WorkOrderService } from '../services/work-order.service';

@Component({
  selector: 'app-work-order',
  templateUrl: './work-order.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrderComponent {
  workOrderService = inject(WorkOrderService);

  isCreateModalOpen = signal(false);
  isAllocateModalOpen = signal(false);
  modalTitle = signal('Create New Work Order');
  
  workOrders = this.workOrderService.workOrders;
  
  availableVendors = computed(() => this.workOrderService.vendors().filter(v => !v.isBlacklisted).sort((a, b) => b.vendorScore - a.vendorScore));
  
  currentWorkOrder = signal<Partial<WorkOrder>>({});
  selectedWOForAllocation = signal<WorkOrder | null>(null);
  selectedVendorId = signal<number | null>(null);
  allocationComments = signal('');

  openCreateModal(wo: WorkOrder | null = null) {
    if (wo) {
      this.modalTitle.set('Edit Work Order');
      this.currentWorkOrder.set({ ...wo });
    } else {
      this.modalTitle.set('Create New Work Order');
      this.currentWorkOrder.set({
        workOrderId: `WO-${1024 + this.workOrders().length}`,
        creationDate: new Date().toISOString().split('T')[0],
        status: 'Pending Allocation',
        items: [{name: '', quantity: 0 }]
      });
    }
    this.isCreateModalOpen.set(true);
  }

  closeCreateModal() {
    this.isCreateModalOpen.set(false);
  }

  saveWorkOrder() {
    const woToSave = this.currentWorkOrder() as WorkOrder;
    if (woToSave.id) {
      this.workOrders.update(wos => wos.map(w => w.id === woToSave.id ? woToSave : w));
    } else {
      woToSave.id = Date.now();
      this.workOrders.update(wos => [...wos, woToSave]);
    }
    this.closeCreateModal();
  }

  openAllocateModal(wo: WorkOrder) {
    this.selectedWOForAllocation.set(wo);
    this.selectedVendorId.set(null);
    this.allocationComments.set('');
    this.isAllocateModalOpen.set(true);
  }

  closeAllocateModal() {
    this.isAllocateModalOpen.set(false);
  }

  allocateVendor() {
    const wo = this.selectedWOForAllocation();
    const vendorId = this.selectedVendorId();
    if (wo && vendorId) {
      this.workOrderService.assignVendorToWorkOrder(wo.workOrderId, vendorId, this.allocationComments());
      this.closeAllocateModal();
    } else {
        alert('Please select a vendor.');
    }
  }

  getVendorName(vendorId: number | null): string {
    return this.workOrderService.getVendorName(vendorId);
  }
}