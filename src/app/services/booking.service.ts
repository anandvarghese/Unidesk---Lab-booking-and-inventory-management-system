import { Injectable } from '@angular/core';
import { addDoc, collection, collectionData, deleteDoc, doc, docData, Firestore, orderBy, query, updateDoc, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Booking, bookingCollection, BookingStatus } from '../models/booking.model';
import { Lab, labCollection } from '../models/lab.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private bookingCollection = collection(this.firestore, bookingCollection);

  constructor(private firestore: Firestore) { }

  addBooking(booking: Booking) {
    return addDoc(this.bookingCollection, booking);
  }

  confirmBooking(id: string) {
    const ref = doc(this.firestore, `${bookingCollection}/${id}`);
    return updateDoc(ref, { bookingStatus: BookingStatus.CONFIRMED });
  }

  deleteBooking(id: string) {
    const ref = doc(this.firestore, `${bookingCollection}/${id}`);
    return deleteDoc(ref);
  }

  getAllBookings(uid: string) {
    const q = query(this.bookingCollection, where('userId', '==', uid),
      orderBy('startDate', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Booking[]>;
  }

  getAllUsersBookings() {
    const q = query(this.bookingCollection, orderBy('startDate', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Booking[]>;
  }


  getComputerBookings(id: string) {
    const q = query(this.bookingCollection, where('computerId', '==', id), orderBy('startDate', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Booking[]>;
  }

  getInventoryBookings(id: string) {
    const q = query(this.bookingCollection, where('inventoryId', '==', id), orderBy('startDate', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Booking[]>;
  }
}
