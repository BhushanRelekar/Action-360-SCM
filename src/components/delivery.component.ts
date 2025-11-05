import { ChangeDetectionStrategy, Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Delivery } from '../models/delivery.model';

interface DistributionItem {
    branch: string;
    quantity: number;
}

@Component({
  selector: 'app-delivery',
  templateUrl: './delivery.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeliveryComponent {
  isModalOpen = signal(false);
  isDistributionModalOpen = signal(false);
  
  deliveries = signal<Delivery[]>([
    { id: 1, workOrderId: 'WO-1024', poId: 'PO-512', vendorName: 'Global Tech Suppliers', status: 'Delivered', dispatchDate: '2024-08-10', expectedDeliveryDate: '2024-08-15', actualDeliveryDate: '2024-08-14', confirmedBy: 'EMP-B01', deliveryProof: 'pod_1024.pdf', escalationTriggered: false, remarks: 'Received in good condition.', items: [{ name: 'Flex Board', quantity: 50 }], distribution: [{branch: 'Mumbai-Andheri', quantity: 30}, {branch: 'Mumbai-Thane', quantity: 20}] },
    { id: 2, workOrderId: 'WO-1025', poId: 'PO-513', vendorName: 'Premium Prints', status: 'Dispatched', dispatchDate: '2024-08-18', expectedDeliveryDate: '2024-08-22', escalationTriggered: false, items: [{ name: 'Pamphlets', quantity: 10000 }] },
    { id: 3, workOrderId: 'WO-1026', poId: 'PO-514', vendorName: 'Global Tech Suppliers', status: 'Delayed', dispatchDate: '2024-08-15', expectedDeliveryDate: '2024-08-18', delayReason: 'Logistics issue at hub', escalationTriggered: true, rescheduledDate: '2024-08-20', items: [{ name: 'Waiting Chairs', quantity: 10 }] }
  ]);
  
  selectedDelivery = signal<Delivery | null>(null);
  selectedDeliveryForDistribution = signal<Delivery | null>(null);
  
  // For distribution modal
  mockBranches = ['Mumbai-Andheri', 'Mumbai-Thane', 'Delhi-CP', 'Bangalore-Koramangala'];
  distributionData = signal<DistributionItem[]>([]);
  newDistribution = signal({ branch: '', quantity: 0 });

  remainingQuantity = computed(() => {
    const delivery = this.selectedDeliveryForDistribution();
    if (!delivery) return 0;
    const totalQty = delivery.items.reduce((sum, item) => sum + item.quantity, 0);
    const distributedQty = this.distributionData().reduce((sum, dist) => sum + dist.quantity, 0);
    return totalQty - distributedQty;
  });

  openModal(delivery: Delivery) {
    this.selectedDelivery.set({ ...delivery });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveDelivery() {
    const deliveryToSave = this.selectedDelivery();
    if (deliveryToSave) {
       this.deliveries.update(deliveries => deliveries.map(d => d.id === deliveryToSave.id ? deliveryToSave : d));
    }
    this.closeModal();
  }

  openDistributionModal(delivery: Delivery) {
    this.selectedDeliveryForDistribution.set(delivery);
    this.distributionData.set(delivery.distribution ? [...delivery.distribution] : []);
    this.newDistribution.set({ branch: this.mockBranches[0], quantity: 0 });
    this.isDistributionModalOpen.set(true);
  }

  closeDistributionModal() {
    this.isDistributionModalOpen.set(false);
  }

  addDistribution() {
    const newDist = this.newDistribution();
    if (newDist.quantity <= 0) {
      alert('Please enter a quantity greater than 0.');
      return;
    }
    if (newDist.quantity > this.remainingQuantity()) {
      alert('Cannot distribute more than the remaining quantity.');
      return;
    }
    this.distributionData.update(d => [...d, newDist]);
    this.newDistribution.set({ branch: this.mockBranches[0], quantity: 0 });
  }

  removeDistribution(index: number) {
    this.distributionData.update(d => d.filter((_, i) => i !== index));
  }

  saveDistribution() {
    const delivery = this.selectedDeliveryForDistribution();
    if (!delivery) return;

    if(this.remainingQuantity() > 0) {
        if(!confirm('There is still remaining quantity. Are you sure you want to save this partial distribution?')) {
            return;
        }
    }

    this.deliveries.update(deliveries => deliveries.map(d => 
      d.id === delivery.id ? { ...d, distribution: this.distributionData() } : d
    ));
    this.closeDistributionModal();
  }
}