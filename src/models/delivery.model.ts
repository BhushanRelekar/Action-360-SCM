export interface Delivery {
  id: number;
  workOrderId: string;
  poId: string;
  vendorName: string;
  status: 'Dispatched' | 'Delivered' | 'Delayed' | 'Pending Receipt';
  dispatchDate?: string;
  expectedDeliveryDate: string;
  actualDeliveryDate?: string;
  delayReason?: string;
  deliveryProof?: string; // URL or file name
  confirmedBy?: string; // Employee Code
  rescheduledDate?: string;
  escalationTriggered: boolean;
  remarks?: string;
  items: { name: string; quantity: number }[];
  distribution?: { branch: string; quantity: number }[];
}