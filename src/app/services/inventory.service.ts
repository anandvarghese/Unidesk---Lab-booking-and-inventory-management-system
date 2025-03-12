import { Injectable } from '@angular/core';
import { Inventory, inventoryCollection } from '../models/lab.model';
import { addDoc, collection, collectionData, doc, Firestore, getDoc, orderBy, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private inventoryCollection = collection(this.firestore, inventoryCollection);

  constructor(private firestore: Firestore) { }

  getLabInventory(id: string) {
    const q = query(this.inventoryCollection, where('labId', '==', id), orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<Inventory[]>;
  }

  addInventory(inventory: Inventory) {
    return addDoc(this.inventoryCollection, inventory);
  }

  async getInventoryById(id: string) {
    const ref = doc(this.firestore, `${inventoryCollection}/${id}`);
    const inventorySnap = await getDoc(ref);
    if (inventorySnap.exists()) {
      const inventory: Inventory = {
        id: inventorySnap.id,
        ...inventorySnap.data() as any
      }
      return inventory;
    }
    return null;
  }


}
