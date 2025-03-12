import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { format, addDays, isAfter, isBefore, isSameDay, parseISO } from 'date-fns';
import { min, take } from 'rxjs';
import { Booking, BookingStatus, BookingType } from 'src/app/models/booking.model';
import { Inventory, Lab } from 'src/app/models/lab.model';
import { BookingService } from 'src/app/services/booking.service';
import { InventoryService } from 'src/app/services/inventory.service';

@Component({
  selector: 'app-book-inventory',
  templateUrl: './book-inventory.component.html',
  styleUrls: ['./book-inventory.component.scss'],
  standalone: false
})
export class BookInventoryComponent implements OnInit {
  inventory: Inventory[] = [];
  today: string = format(new Date(), 'yyyy-MM-dd');  // Get today's date in ISO format
  minDate: string = this.today;
  maxDate: string = "2025-03-31";
  startDate = '';
  endDate = '';

  bookedInventoryDates: string[] = [];
  isInventoryLoading = true;
  disabledDates: string[] = [];
  inventoryBookingsLoading = false;

  inventoryBookings: Booking[] = [];

  isAddingBooking = false;

  inventoryId = '';

  @Input() lab!: Lab;
  @Input() userId!: string;

  constructor(private inventoryService: InventoryService,
    private toastCtrl: ToastController, private router: Router, private bookingService: BookingService) { }

  ngOnInit() {
    this.getInventory();
  }

  getInventory() {
    this.inventoryService.getLabInventory(this.lab.id as string)
      .pipe(take(1))
      .subscribe(inventory => {
        this.inventory = inventory;
        this.isInventoryLoading = false;
      });
  }

  getInventoryBookings() {
    this.inventoryBookingsLoading = true;
    this.bookingService.getInventoryBookings(this.inventoryId)
      .pipe(take(1))
      .subscribe(bookings => {
        this.inventoryBookings = bookings;
        console.log(this.inventoryBookings);
        if (this.inventoryBookings.length > 0) {
          this.getAvailableDatesForInventory();
        }
        this.inventoryBookingsLoading = false;
      });
  }

  onSelectInventoryItem(item: Inventory) {
    if (this.inventoryId) {
      this.inventoryId = '';
    } else {
      this.inventoryId = item.id as string;
      this.getInventoryBookings();
    }
  }

  getAvailableDatesForInventory() {
    for (const booking of this.inventoryBookings) {
      let currentDate = parseISO(booking.startDate.toDate().toISOString());
      const endDate = parseISO(booking.endDate.toDate().toISOString());

      while (isBefore(currentDate, addDays(endDate, 1))) {
        this.disabledDates.push(format(currentDate, "yyyy-MM-dd"));
        currentDate = addDays(currentDate, 1); // Move to next day
      }
    }
  }


  // Function to disable specific dates
  disableInventoryDates = (dateString: string) => {
    const formattedDate = format(new Date(dateString), 'yyyy-MM-dd') // Extract YYYY-MM-DD
    return !this.disabledDates.includes(formattedDate); // Return false to disable
  };


  updateEndDate() {
    console.log(this.startDate);
    console.log(addDays(new Date(this.startDate), 1));
    const minEnd = format(addDays(new Date(this.startDate), 1), "yyyy-MM-dd"); // Min booking of 2 days
    if (isBefore(new Date(minEnd), new Date(this.maxDate))) { // if start changes then end date should have min booking for 2d
      this.endDate = minEnd; // Ensure it does not exceed max range
    }
  }

  updateStartDate() {
    const minEnd = format(addDays(new Date(this.startDate), 1), "yyyy-MM-dd");
    const maxEnd = format(addDays(new Date(this.startDate), 4), "yyyy-MM-dd");

    // If End Date is now before Start Date, adjust it automatically
    if (isBefore(new Date(this.endDate), new Date(this.startDate)) || isSameDay(new Date(this.endDate), new Date(this.startDate))) {
      this.endDate = minEnd;
    }

    // Ensure End Date remains within valid range
    if (isAfter(new Date(this.endDate), new Date(maxEnd))) {
      this.endDate = maxEnd;
    }
  }

  async addBooking() {
    this.isAddingBooking = true;
    try {
      const booking: Booking = {
        inventoryId: this.inventoryId,
        startDate: new Date(this.startDate),
        endDate: new Date(this.endDate),
        userId: this.userId,
        bookingStatus: BookingStatus.PENDING,
        bookingType: BookingType.INVENTORY
      }
      console.log(booking); try {
        await this.bookingService.addBooking(booking);
        this.isAddingBooking = false;
        this.showToast('Booking successful', 'success');
        this.router.navigate(['/home'], { replaceUrl: true });
      } catch (error) {
        this.isAddingBooking = false;
        this.showToast('Failed to book inventory', 'error');
      }


    } catch (error) {
      this.showToast('Failed to book computer', 'danger');
      this.isAddingBooking = false;
    }
  }

  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color
    });
    toast.present();
  }


}
