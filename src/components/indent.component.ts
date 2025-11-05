import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Indent } from '../models/indent.model';

@Component({
  selector: 'app-indent',
  templateUrl: './indent.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IndentComponent {
  isRaiseModalOpen = signal(false);
  isApproveModalOpen = signal(false);

  indents = signal<Indent[]>([
    { id: 1, indentId: 'IND-MUM-001', branch: 'Mumbai-Andheri', requestedBy: 'Bishr Gogari', requestDate: '2024-07-28', status: 'WO Created', items: [{elementName: 'Flex Board', quantity: 50}], woId: 'WO-1024', rmoRemarks: 'Approved for urgent branch opening.' },
    { id: 2, indentId: 'IND-DEL-005', branch: 'Delhi-Connaught Place', requestedBy: 'Alice', requestDate: '2024-07-29', status: 'Pending RMO Approval', items: [{elementName: 'Pamphlets', quantity: 10000}], remarks: 'For upcoming summer campaign.' },
    { id: 3, indentId: 'IND-BLR-002', branch: 'Bangalore-Koramangala', requestedBy: 'Charlie', requestDate: '2024-07-30', status: 'Rejected', items: [{elementName: 'Waiting Chairs', quantity: 10}], rmoRemarks: 'Budget exceeded. Please revise and resubmit.' }
  ]);
  
  currentIndent = signal<Partial<Indent>>({});
  selectedIndent = signal<Indent | null>(null);

  openRaiseModal() {
    this.currentIndent.set({
      indentId: `IND-USA-${String(this.indents().length + 10).padStart(3, '0')}`,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'Pending RMO Approval',
      items: [{elementName: '', quantity: 1}]
    });
    this.isRaiseModalOpen.set(true);
  }

  closeRaiseModal() {
    this.isRaiseModalOpen.set(false);
  }

  saveIndent() {
    const indentToSave = this.currentIndent() as Indent;
    indentToSave.id = Date.now();
    this.indents.update(indents => [...indents, indentToSave]);
    this.closeRaiseModal();
  }

  openApproveModal(indent: Indent) {
    this.selectedIndent.set({...indent, rmoRemarks: ''});
    this.isApproveModalOpen.set(true);
  }

  closeApproveModal() {
    this.isApproveModalOpen.set(false);
  }

  approveIndent(shouldReject = false) {
    const indent = this.selectedIndent();
    if (!indent) return;

    const newStatus = shouldReject ? 'Rejected' : 'WO Created';
    const newWoId = shouldReject ? undefined : `WO-${1024 + this.indents().length}`;

    this.indents.update(indents => indents.map(i => i.id === indent.id 
      ? { ...i, status: newStatus, woId: newWoId, rmoRemarks: indent.rmoRemarks } 
      : i
    ));
    
    if(!shouldReject) {
        alert(`Indent ${indent.indentId} approved. Work Order ${newWoId} has been created.`);
    } else {
        alert(`Indent ${indent.indentId} has been rejected.`);
    }

    this.closeApproveModal();
  }
}
