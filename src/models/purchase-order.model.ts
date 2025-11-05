export interface PurchaseOrder {
  id: number;
  poId: string;
  woIds: string[];
  vendorId: number;
  vendorName: string;
  creationDate: string;
  poAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Issued' | 'Revised' | 'Cancelled';
  approvalHierarchyLevel: number;
  statusInERP: string;
  deliveryProofUploaded: boolean;
  deliveryAcknowledgedBy?: string; // Employee Code
  invoiceId?: string;
  invoiceAmount?: number;
  invoiceDate?: string;
  invoiceApprovalStatus?: string;
  invoiceRejectionReason?: string;
  erpInvoiceValidationStatus?: 'Passed' | 'Failed';
  paymentStatus: 'Paid' | 'Rejected' | 'Pending' | 'In Process';
  paymentMode?: string;
  paymentReferenceNumber?: string;
  prNumber: string; // Purchase Requisition Number
  deliveryTATBreach: boolean;
  remarks?: string;
}