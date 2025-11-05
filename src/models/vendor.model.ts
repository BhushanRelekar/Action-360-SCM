export interface Vendor {
  id: number;
  vendorId: string;
  companyName: string;
  contactPerson: string;
  email: string;
  mobileNumber: string;
  panNumber: string;
  gstNumber: string;
  // In a real app, these would be file objects or URLs
  panDocument?: string;
  gstCertificate?: string;
  cancelledCheque?: string;
  msmeDeclaration?: string;
  agreementDocument?: string;
  agreementStatus: 'Accepted' | 'Not Accepted' | 'Pending';
  empanelmentExpiryDate: string;
  fcuStatus: string;
  isBlacklisted: boolean;
  remarks: string;
  deliveryDelayCount: number;
  vendorScore: number;
  assignedWOCount: number;
  acceptedWOCount: number;
  status: 'Verification Pending' | 'Verified' | 'Rejected';
  lastUpdatedBy?: string; // Employee Code
  lastUpdatedDate?: string;
  lastActivityDate?: string; // In Vendor Portal
}