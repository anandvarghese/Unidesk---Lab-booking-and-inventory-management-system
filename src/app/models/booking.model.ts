import { Computer, Inventory, Lab } from "./lab.model";
import { UserDetails } from "./user.model";

export interface Booking {
  id?: string;
  computerId?: string;
  computer?: Computer;
  inventoryId?: string;
  inventory?: Inventory;
  lab?: Lab;
  startDate: any;
  endDate: any;
  bookingType: BookingType;
  userId: string;
  user?: UserDetails;
  bookingStatus: BookingStatus;
}

export enum BookingStatus {
  'PENDING' = 0,
  'CONFIRMED' = 1
}

export enum BookingType {
  'COMPUTER' = 0,
  'INVENTORY' = 1
}

export const bookingCollection = 'bookings';
