import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Bid, VendorBid } from '../models/bid.model';
import { WorkOrderService } from '../services/work-order.service';

@Component({
  selector: 'app-bidding',
  templateUrl: './bidding.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BiddingComponent {
  workOrderService = inject(WorkOrderService);
  isCreateModalOpen = signal(false);
  isEvaluateModalOpen = signal(false);
  
  bids = signal<Bid[]>([
    { 
      id: 1, bidId: 'BID-001', woId: 'WO-1025', startDate: '2024-07-30', endDate: '2024-08-05', status: 'Awarded',
      vendorBids: [
        { vendorId: 1, vendorName: 'Global Tech Suppliers', quotedPrice: 4800, quotedTAT: 10, comments: 'Premium materials.', submissionDate: '2024-08-01' },
        { vendorId: 4, vendorName: 'Premium Prints', quotedPrice: 4500, quotedTAT: 12, comments: 'Best price guarantee.', submissionDate: '2024-08-02' },
        { vendorId: 2, vendorName: 'Office Essentials Ltd.', quotedPrice: 5200, quotedTAT: 9, comments: 'Fastest delivery.', submissionDate: '2024-08-01' }
      ],
      evaluationDate: '2024-08-06',
      remarksByHO: 'Premium Prints selected for cost-effectiveness.'
    },
    { 
      id: 2, bidId: 'BID-002', woId: 'WO-1028', startDate: '2024-08-01', endDate: '2024-08-10', status: 'Open',
      vendorBids: []
    }
  ]);

  currentBid = signal<Partial<Bid>>({});
  selectedBidForEvaluation = signal<Bid | null>(null);

  openCreateModal(bid: Bid | null = null) {
    if (bid) {
      this.currentBid.set({ ...bid });
    } else {
      this.currentBid.set({
        bidId: `BID-00${this.bids().length + 1}`,
        status: 'Open',
        startDate: new Date().toISOString().split('T')[0]
      });
    }
    this.isCreateModalOpen.set(true);
  }

  closeCreateModal() {
    this.isCreateModalOpen.set(false);
  }

  saveBid() {
    const bidToSave = this.currentBid() as Bid;
    if (bidToSave.id) {
      this.bids.update(bids => bids.map(b => b.id === bidToSave.id ? bidToSave : b));
    } else {
      bidToSave.id = Date.now();
      bidToSave.vendorBids = [];
      this.bids.update(bids => [...bids, bidToSave]);
    }
    this.closeCreateModal();
  }
  
  openEvaluateModal(bid: Bid) {
    this.selectedBidForEvaluation.set(bid);
    this.isEvaluateModalOpen.set(true);
  }
  
  closeEvaluateModal() {
    this.isEvaluateModalOpen.set(false);
  }

  selectWinningBid(vendorBid: VendorBid) {
    const bid = this.selectedBidForEvaluation();
    if (!bid) return;

    if(confirm(`Are you sure you want to select ${vendorBid.vendorName} for WO ${bid.woId}?`)) {
      // Call service to update the Work Order
      const remarks = `Awarded to ${vendorBid.vendorName} via bidding process. Price: $${vendorBid.quotedPrice}, TAT: ${vendorBid.quotedTAT} days.`;
      this.workOrderService.assignVendorToWorkOrder(bid.woId, vendorBid.vendorId, remarks);
      
      // Update bid status
      this.bids.update(bids => bids.map(b => b.id === bid.id ? {...b, status: 'Awarded', remarksByHO: `Selected ${vendorBid.vendorName}. ${vendorBid.comments}`} : b));

      alert(`${vendorBid.vendorName} has been awarded the work order.`);
      this.closeEvaluateModal();
    }
  }
}