export interface MaterialRequirementItem {
  elementName: string;
  quantity: number;
}

export interface MaterialRequirement {
  id: number;
  indentId: string;
  branch: string; // e.g., 'Mumbai-Andheri'
  requestedBy: string; // Branch Manager's name
  requestDate: string;
  status: 'Pending RMO Approval' | 'Approved' | 'Rejected' | 'WO Created';
  items: MaterialRequirementItem[];
  remarks?: string; // BM's remarks
  rmoRemarks?: string; // RMO's remarks on approval/rejection
  woId?: string; // Linked Work Order ID
}