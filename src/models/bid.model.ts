export interface VendorBid {
  vendorId: number;
  vendorName: string;
  quotedPrice: number;
  quotedTAT: number; // in days
  comments: string;
  submissionDate: string;
}

export interface Bid {
  id: number;
  bidId: string;
  woId: string;
  startDate: string;
  endDate: string;
  status: 'Open' | 'Closed' | 'Awarded';
  bidDocument?: string; // URL or file name
  vendorBids: VendorBid[];
  evaluationDate?: string;
  remarksByHO?: string;
}