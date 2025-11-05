import { Injectable, signal } from '@angular/core';
import { WorkOrder } from '../models/work-order.model';
import { Vendor } from '../models/vendor.model';

@Injectable({
  providedIn: 'root'
})
export class WorkOrderService {

  workOrders = signal<WorkOrder[]>([
    { id: 1, workOrderId: 'WO-1024', creationDate: '2024-07-28', requestedBy: 'Bishr Gogari (BM)', deliveryLocation: 'Mumbai Base', deliveryDeadline: '2024-08-15', status: 'Allocated', assignedVendorId: 1, items: [{name: 'Flex Board', quantity: 50}], rmoComments: 'Selected based on score and past performance.', poId: 'PO-512', comments: 'Urgent requirement for new branch.' },
    { id: 2, workOrderId: 'WO-1025', creationDate: '2024-07-29', requestedBy: 'Alice (BM)', deliveryLocation: 'Delhi Base', deliveryDeadline: '2024-08-20', status: 'Allocated', assignedVendorId: 4, items: [{name: 'Pamphlets', quantity: 10000}], rmoComments: 'Awarded to Premium Prints via bidding process. Price: $4500, TAT: 12 days.' },
    { id: 3, workOrderId: 'WO-1026', creationDate: '2024-07-30', requestedBy: 'Charlie (BM)', deliveryLocation: 'Bangalore Base', deliveryDeadline: '2024-08-18', status: 'Accepted by Vendor', assignedVendorId: 1, items: [{name: 'Waiting Chairs', quantity: 10}], poId: 'PO-514'},
    { id: 4, workOrderId: 'WO-1028', creationDate: '2024-08-01', requestedBy: 'RMO Office', deliveryLocation: 'Chennai Base', deliveryDeadline: '2024-09-01', status: 'Pending Allocation', assignedVendorId: null, items: [{name: 'Standees', quantity: 100}]}
  ]);

  vendors = signal<Vendor[]>([
    { id: 1, vendorId: 'VEND-A1', companyName: 'Global Tech Suppliers', vendorScore: 95, status: 'Verified' } as Vendor,
    { id: 2, vendorId: 'VEND-B2', companyName: 'Office Essentials Ltd.', vendorScore: 88, status: 'Verified' } as Vendor,
    { id: 4, vendorId: 'VEND-D4', companyName: 'Premium Prints', vendorScore: 92, status: 'Verified' } as Vendor,
    { id: 3, vendorId: 'VEND-C3', companyName: 'Quick Print Services', vendorScore: 45, status: 'Verified', isBlacklisted: true } as Vendor,
  ]);
  
  assignVendorToWorkOrder(woId: string, vendorId: number, comments: string) {
    this.workOrders.update(wos => wos.map(wo => 
      wo.workOrderId === woId 
      ? { ...wo, assignedVendorId: vendorId, status: 'Allocated', rmoComments: comments }
      : wo
    ));
  }

  getVendorName(vendorId: number | null): string {
    if (!vendorId) return 'N/A';
    return this.vendors().find(v => v.id === vendorId)?.companyName || 'Unknown Vendor';
  }
}
