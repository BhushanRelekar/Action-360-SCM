export interface WorkOrderItem {
  name: string;
  quantity: number;
}

export interface WorkOrder {
  id: number;
  workOrderId: string;
  creationDate: string;
  requestedBy: string; // Employee Name
  deliveryLocation: string;
  deliveryDeadline: string;
  status: 'Pending Allocation' | 'Allocated' | 'Accepted by Vendor' | 'Rejected by Vendor' | 'In Progress' | 'Delivered';
  assignedVendorId: number | null;
  items: WorkOrderItem[];
  rmoComments?: string;
  poId?: string;
  comments?: string;
}