import { ChangeDetectionStrategy, Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryItem } from '../models/inventory.model';

interface Engagement {
  date: string;
  quantity: number;
  reason: string;
  by: string;
}

interface ActivityLog {
  date: string;
  item: InventoryItem;
  quantity?: number;
  reason?: string;
  user: string;
  from?: string;
}

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InventoryComponent {
  activeTab = signal<'all' | 'inward' | 'outward' | 'scrapping'>('all');
  isModalOpen = signal(false);
  isStockModalOpen = signal(false);
  isScrapModalOpen = signal(false);
  isEngagementModalOpen = signal(false);

  modalTitle = signal('Add New Item');
  
  inventoryItems = signal<InventoryItem[]>([
    { id: 1, elementId: 'ELEM-001', elementCategory: 'Signage', elementType: 'Flex Board', elementName: 'Main Branch Signage', totalQuantityInZone: 100, totalQuantityInTerritory: 50, totalQuantityInArea: 30, quantityInBranch: 8, status: 'available', receivedDate: '2024-05-10', vendorId: 'VEND-A1', poId: 'PO-123', minimumThresholdQty: 5, agingThresholdLimit: 180, isScrapped: false, lastUpdatedBy: 'EMP-001', lastUpdatedTime: '2024-07-28 10:00' },
    { id: 2, elementId: 'ELEM-002', elementCategory: 'Marketing', elementType: 'Pamphlet', elementName: 'Summer Campaign Flyers', totalQuantityInZone: 5000, totalQuantityInTerritory: 2000, totalQuantityInArea: 1500, quantityInBranch: 300, status: 'available', receivedDate: '2024-05-15', vendorId: 'VEND-B2', poId: 'PO-124', minimumThresholdQty: 500, agingThresholdLimit: 90, isScrapped: false, expiryDate: '2024-12-31', lastUpdatedBy: 'EMP-002', lastUpdatedTime: '2024-07-27 14:30' },
    { id: 3, elementId: 'ELEM-003', elementCategory: 'Furniture', elementType: 'Chair', elementName: 'Customer Waiting Chair', totalQuantityInZone: 50, totalQuantityInTerritory: 20, totalQuantityInArea: 10, quantityInBranch: 5, status: 'in-transit', receivedDate: '2024-05-20', vendorId: 'VEND-C3', poId: 'PO-125', minimumThresholdQty: 2, agingThresholdLimit: 365, isScrapped: false, lastUpdatedBy: 'EMP-001', lastUpdatedTime: '2024-07-29 09:15' },
    { id: 4, elementId: 'ELEM-004', elementCategory: 'Signage', elementType: 'Old Flex Board', elementName: 'Old Branch Signage', totalQuantityInZone: 10, totalQuantityInTerritory: 10, totalQuantityInArea: 10, quantityInBranch: 0, status: 'available', receivedDate: '2023-01-10', vendorId: 'VEND-A1', poId: 'PO-101', minimumThresholdQty: 1, agingThresholdLimit: 180, isScrapped: true, scrapDate: '2024-07-25', scrapReason: 'Damaged by weather', lastUpdatedBy: 'EMP-001', lastUpdatedTime: '2024-07-25 11:00' }
  ]);
  
  // Mock logs for tabs
  inwardLog = signal<ActivityLog[]>([
    { date: '2024-07-28 10:00', item: this.inventoryItems().find(i=>i.id===1)!, quantity: 10, from: 'PO-123', user: 'EMP-001' },
    { date: '2024-07-27 14:30', item: this.inventoryItems().find(i=>i.id===2)!, quantity: 500, from: 'PO-124', user: 'EMP-002' }
  ]);
  outwardLog = signal<ActivityLog[]>([
      { date: '2024-07-29 11:00', item: this.inventoryItems().find(i=>i.id===2)!, quantity: 200, reason: 'Summer Campaign Launch', user: 'EMP-002' },
      { date: '2024-07-30 09:00', item: this.inventoryItems().find(i=>i.id===1)!, quantity: 2, reason: 'Minor replacement', user: 'EMP-001' }
  ]);
  scrapLog = signal<ActivityLog[]>([
    { date: '2024-07-25 11:00', item: this.inventoryItems().find(i=>i.id===4)!, reason: 'Damaged by weather', user: 'EMP-001' }
  ]);

  engagements = signal<{[itemId: number]: Engagement[]}>({
    2: [
      { date: '2024-07-20', quantity: 200, reason: 'Summer Campaign Launch', by: 'EMP-002' },
      { date: '2024-07-25', quantity: 150, reason: 'Local marketing drive', by: 'EMP-002' },
    ]
  });

  currentItem = signal<Partial<InventoryItem>>({});
  
  // State for Stock and Scrap modals
  selectedItemId = signal<number | null>(null);
  selectedItem = computed(() => {
    const id = this.selectedItemId();
    if (!id) return null;
    return this.inventoryItems().find(i => i.id === id) || null;
  });
  
  stockMovementType = signal<'Inward' | 'Outward'>('Inward');
  stockQuantity = signal(0);
  stockReason = signal('');

  scrapReason = signal('');
  scrapDate = signal(new Date().toISOString().split('T')[0]);
  
  // State for Engagement modal (triggered from 'All' tab)
  selectedItemForEngagement = signal<InventoryItem | null>(null);
  selectedItemEngagements = computed(() => {
    const item = this.selectedItemForEngagement();
    return item ? this.engagements()[item.id] || [] : [];
  });
  
  setTab(tab: 'all' | 'inward' | 'outward' | 'scrapping') {
    this.activeTab.set(tab);
  }

  // Add/Edit Item Modal logic
  openModal(item: InventoryItem | null = null) {
    if (item) {
      this.modalTitle.set('Edit Inventory Item');
      this.currentItem.set({ ...item });
    } else {
      this.modalTitle.set('Add New Item');
      this.currentItem.set({ 
        elementId: `ELEM-${String(this.inventoryItems().length + 1).padStart(3,'0')}`, 
        status: 'available', 
        receivedDate: new Date().toISOString().split('T')[0],
        isScrapped: false,
        quantityInBranch: 0,
        totalQuantityInArea: 0,
        totalQuantityInTerritory: 0,
        totalQuantityInZone: 0,
        minimumThresholdQty: 10,
        agingThresholdLimit: 365,
        lastUpdatedBy: 'EMP-CURRENT',
        lastUpdatedTime: new Date().toISOString()
      });
    }
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  saveItem() {
    const itemToSave = this.currentItem() as InventoryItem;
    if (itemToSave.id) { // Update existing
      this.inventoryItems.update(items => 
        items.map(i => i.id === itemToSave.id ? {...itemToSave, lastUpdatedTime: new Date().toLocaleString() } : i)
      );
    } else { // Add new
      itemToSave.id = Date.now(); // simple unique ID
      this.inventoryItems.update(items => [...items, {...itemToSave, lastUpdatedTime: new Date().toLocaleString() }]);
    }
    this.closeModal();
  }

  deleteItem(id: number) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.inventoryItems.update(items => items.filter(i => i.id !== id));
    }
  }

  // Stock Modal logic (triggered from log tabs)
  openStockModal(type: 'Inward' | 'Outward') {
    this.stockMovementType.set(type);
    this.selectedItemId.set(null);
    this.stockQuantity.set(0);
    this.stockReason.set('');
    this.isStockModalOpen.set(true);
  }

  closeStockModal() {
    this.isStockModalOpen.set(false);
  }

  saveStockMovement() {
    const item = this.selectedItem();
    if (!item) {
      alert('Please select an item.');
      return;
    };

    const qty = this.stockQuantity();
    const newQuantity = this.stockMovementType() === 'Inward' 
      ? item.quantityInBranch + qty 
      : item.quantityInBranch - qty;

    if (newQuantity < 0) {
      alert('Cannot have negative stock.');
      return;
    }

    const logEntry: ActivityLog = {
        date: new Date().toLocaleString(),
        item: item,
        quantity: qty,
        user: 'EMP-CURRENT'
    };

    if (this.stockMovementType() === 'Outward') {
      const newEngagement: Engagement = {
        date: new Date().toISOString().split('T')[0],
        quantity: qty,
        reason: this.stockReason(),
        by: 'EMP-CURRENT'
      };
      this.engagements.update(e => {
        const itemEngagements = e[item.id] || [];
        return {...e, [item.id]: [...itemEngagements, newEngagement]};
      });
      logEntry.reason = this.stockReason();
      this.outwardLog.update(log => [logEntry, ...log]);
    } else {
        logEntry.from = `Manual Entry`;
        this.inwardLog.update(log => [logEntry, ...log]);
    }

    this.inventoryItems.update(items => items.map(i => i.id === item.id ? {
      ...i, 
      quantityInBranch: newQuantity,
      lastUpdatedTime: new Date().toLocaleString(),
      lastUpdatedBy: 'EMP-CURRENT',
      lastUsedDate: this.stockMovementType() === 'Outward' ? new Date().toISOString().split('T')[0] : i.lastUsedDate,
      reasonForUsage: this.stockMovementType() === 'Outward' ? this.stockReason() : i.reasonForUsage
    } : i));
    
    this.closeStockModal();
  }

  // Scrap Modal logic (triggered from log tab)
  openScrapModal() {
    this.selectedItemId.set(null);
    this.scrapReason.set('');
    this.scrapDate.set(new Date().toISOString().split('T')[0]);
    this.isScrapModalOpen.set(true);
  }

  closeScrapModal() {
    this.isScrapModalOpen.set(false);
  }

  saveScrap() {
     const item = this.selectedItem();
     if (!item) {
      alert('Please select an item.');
      return;
    };

     const logEntry: ActivityLog = {
        date: new Date().toLocaleString(),
        item: item,
        reason: this.scrapReason(),
        user: 'EMP-CURRENT'
    };
    this.scrapLog.update(log => [logEntry, ...log]);

     this.inventoryItems.update(items => items.map(i => i.id === item.id ? {
      ...i, 
      isScrapped: true,
      scrapDate: this.scrapDate(),
      scrapReason: this.scrapReason(),
      quantityInBranch: 0,
      lastUpdatedTime: new Date().toLocaleString()
    } : i));
    this.closeScrapModal();
  }

  // Engagement Modal logic (triggered from 'All' tab)
  openEngagementModal(item: InventoryItem) {
    this.selectedItemForEngagement.set(item);
    this.isEngagementModalOpen.set(true);
  }

  closeEngagementModal() {
    this.isEngagementModalOpen.set(false);
  }
}
