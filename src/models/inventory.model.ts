export interface InventoryItem {
  id: number;
  elementId: string;
  elementCategory: string;
  elementType: string;
  elementName: string;
  
  totalQuantityInZone: number;
  totalQuantityInTerritory: number;
  totalQuantityInArea: number;
  quantityInBranch: number; // This is the current remaining quantity in the branch
  
  status: 'available' | 'in-transit';
  deliveryReceivedBy?: string; // Employee code
  
  minimumThresholdQty: number;
  agingThresholdLimit: number; // in days
  
  receivedDate: string;
  issuedDate?: string;
  expiryDate?: string;
  
  isScrapped: boolean;
  scrapDate?: string;
  scrapReason?: string;
  
  vendorId: string;
  poId: string;
  
  lastUsedDate?: string;
  lastUpdatedBy: string; // Employee code
  lastUpdatedTime: string;
  
  reasonForUsage?: string; // For outward stock tracking
}
