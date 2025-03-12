import { Injectable } from '@angular/core';
import { Computer, computerCollection } from '../models/lab.model';
import { collection, collectionData, doc, docData, Firestore, getDoc, orderBy, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComputerService {

    private computerCollection = collection(this.firestore, computerCollection);


  constructor(private firestore:Firestore) { }

  getLabComputers(labId:string){
    const q=query(this.computerCollection,where('labId','==',labId),orderBy('name'));
    return collectionData(q,{idField:'id'}) as Observable<Computer[]>;
  }

 async getComputerById(id:string){
    const ref=doc(this.firestore,`${computerCollection}/${id}`);
   const computerSnap= await getDoc(ref);
   if(computerSnap.exists()){
    const computer:Computer={
      id:computerSnap.id,
      ...computerSnap.data() as any
    }
    return computer;
   }
   return null;
  }

}
