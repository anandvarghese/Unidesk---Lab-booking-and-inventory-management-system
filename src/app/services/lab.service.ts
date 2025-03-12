import { Injectable } from '@angular/core';
import { collection, collectionData, doc, docData, Firestore, getDoc, orderBy, query } from '@angular/fire/firestore';
import { Lab, labCollection } from '../models/lab.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LabService {

  private labCollection = collection(this.firestore, labCollection);

  constructor(private firestore: Firestore) { }

  getLabs() {
    const q = query(this.labCollection, orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<Lab[]>;
  }

  async getLabById(id: string) {
    const ref = doc(this.firestore, `${labCollection}/${id}`);
    const labSnap = await getDoc(ref);
    if (labSnap.exists()) {
      const lab: Lab = {
        id: labSnap.id,
        ...labSnap.data() as any
      }
      return lab;
    }
    return null;
  }

}
