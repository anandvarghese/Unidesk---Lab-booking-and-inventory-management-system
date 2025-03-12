import { Injectable } from '@angular/core';
import { collection, doc, Firestore, getDoc, setDoc } from '@angular/fire/firestore';
import { userCollection, UserDetails } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  usersCollection=collection(this.firestore,userCollection);

  constructor(private firestore: Firestore) { }

  async createUser(uid: string, fullName: string, email: string) {
    const user: UserDetails = {
      fullName,
      email
    }
    const userRef = doc(this.firestore, `${userCollection}/${uid}`);
    await setDoc(userRef, user);
  }

 async getUser(uid:string){
    const ref=doc(this.firestore,`${userCollection}/${uid}`);
    const userSnap=await getDoc(ref);
    if(userSnap.exists()){
      const userDetails:UserDetails={
        id:uid,
        ...userSnap.data() as any
      }
      return userDetails;
    }
    return null;
  }

}
