import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialRequirement } from '../models/material-requirement.model';

@Component({
  selector: 'app-material-requirement',
  templateUrl: './material-requirement.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MaterialRequirementComponent {
  isRaiseModalOpen = signal(false);
  isApproveModalOpen = signal(false);
  modalTitle = signal('Raise New Material Requirement');

  requirements = signal<MaterialRequirement[]>([
    { id: 1, indentId: 'IND-MUM-001', branch: 'Mumbai-Andheri', requestedBy: 'Bishr Gogari', requestDate: '2024-07-28', status: 'WO Created', items: [{elementName: 'Flex Board', quantity: 50}], woId: 'WO-1024', rmoRemarks: 'Approved for urgent branch opening.' },
    { id: 2, indentId: 'IND-DEL-005', branch: 'Delhi-Connaught Place', requestedBy: 'Alice', requestDate: '2024-07-29', status: 'Pending RMO Approval', items: [{elementName: 'Pamphlets', quantity: 10000}], remarks: 'For upcoming summer campaign.' },
    { id: 3, indentId: 'IND-BLR-002', branch: 'Bangalore-Koramangala', requestedBy: 'Charlie', requestDate: '2024-07-30', status: 'Rejected', items: [{elementName: 'Waiting Chairs', quantity: 10}], rmoRemarks: 'Budget exceeded. Please revise and resubmit.' }
  ]);
  
  currentRequirement = signal<Partial<MaterialRequirement>>({});
  selectedRequirement = signal<MaterialRequirement | null>(null);

  openRaiseModal(req: MaterialRequirement | null = null) {
    if (req) {
        this.modalTitle.set('Edit Material Requirement');
        this.currentRequirement.set({...req});
    } else {
        this.modalTitle.set('Raise New Material Requirement');
        this.currentRequirement.set({
          indentId: `IND-USA-${String(this.requirements().length + 10).padStart(3, '0')}`,
          requestDate: new Date().toISOString().split('T')[0],
          status: 'Pending RMO Approval',
          items: [{elementName: '', quantity: 1}]
        });
    }
    this.isRaiseModalOpen.set(true);
  }

  closeRaiseModal() {
    this.isRaiseModalOpen.set(false);
  }

  saveRequirement() {
    const reqToSave = this.currentRequirement() as MaterialRequirement;
    if (reqToSave.id) { // Update
        this.requirements.update(reqs => reqs.map(r => r.id === reqToSave.id ? reqToSave : r));
    } else { // Create
        reqToSave.id = Date.now();
        this.requirements.update(reqs => [...reqs, reqToSave]);
    }
    this.closeRaiseModal();
  }

  openApproveModal(req: MaterialRequirement) {
    this.selectedRequirement.set({...req, rmoRemarks: ''});
    this.isApproveModalOpen.set(true);
  }

  closeApproveModal() {
    this.isApproveModalOpen.set(false);
  }

  approveRequirement(shouldReject = false) {
    const req = this.selectedRequirement();
    if (!req) return;

    const newStatus = shouldReject ? 'Rejected' : 'WO Created';
    const newWoId = shouldReject ? undefined : `WO-${1024 + this.requirements().length}`;

    this.requirements.update(reqs => reqs.map(i => i.id === req.id 
      ? { ...i, status: newStatus, woId: newWoId, rmoRemarks: req.rmoRemarks } 
      : i
    ));
    
    if(!shouldReject) {
        alert(`Requirement ${req.indentId} approved. Work Order ${newWoId} has been created.`);
    } else {
        alert(`Requirement ${req.indentId} has been rejected.`);
    }

    this.closeApproveModal();
  }
}