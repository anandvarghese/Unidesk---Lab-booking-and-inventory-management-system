import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { format, isSameDay, parseISO } from 'date-fns';
import { take } from 'rxjs';
import { Booking, BookingStatus, BookingType } from 'src/app/models/booking.model';
import { Computer, Lab } from 'src/app/models/lab.model';
import { BookingService } from 'src/app/services/booking.service';
import { ComputerService } from 'src/app/services/computer.service';

@Component({
  selector: 'app-book-computers',
  templateUrl: './book-computers.component.html',
  styleUrls: ['./book-computers.component.scss'],
  standalone: false
})
export class BookComputersComponent implements OnInit {

  @Input() lab!: Lab;
  @Input() userId!: string;
  computers: Computer[] = [];
  selectedComputer!: string;
  today: string = format(new Date(), 'yyyy-MM-dd');  // Get today's date in ISO format
  selectedDate = new Date().toISOString();
  startTime = '';
  endTime = '';
  minDate: string = this.today;
  maxDate: string = "2025-03-31";
  isComputersLoading = true;
  isComputerBookingsLoading = true;
  isAddingBooking = false;
  computerBookings: Booking[] = [];
  availableTimes: number[] = []; // Stores available times


  constructor(private router: Router, private bookingService: BookingService,
    private computerService: ComputerService,
    private toastCtrl: ToastController) {
  }

  ngOnInit() {
    this.getComputers();
  }

  getComputers() {
    this.computerService.getLabComputers(this.lab.id as string)
      .pipe(take(1))
      .subscribe(computers => {
        this.computers = computers;
        this.isComputersLoading = false;
      });
  }

  getComputerBookings() {
    this.availableTimes = [];
    this.isComputerBookingsLoading = true;
    this.startTime = '';
    this.endTime = '';
    this.bookingService.getComputerBookings(this.selectedComputer)
      .pipe(take(1))
      .subscribe(bookings => {
        this.computerBookings = bookings.filter(b => isSameDay(b.startDate.toDate(), parseISO(this.selectedDate)));
        if (this.computerBookings.length > 0) {
          this.getAvailableSlots();
        } else {
          this.populateAvailableHours();
        }
        this.isComputerBookingsLoading = false;

      });
  }


  onSelectDateChanged() {
    this.availableTimes = [];
    this.selectedComputer = '';
    this.isComputerBookingsLoading = true;
  }


  getAvailableSlots() {
    // Convert booked slots into an array of booked hours
    const bookedHours: number[] = [];
    this.computerBookings.forEach(booking => {
      const startHour = format(booking.startDate.toDate(), "HH:mm");
      const endHour = format(booking.endDate.toDate(), "HH:mm");
      let startHourNumber = parseInt(startHour.split(':')[0], 10);
      let endHourNumber = parseInt(endHour.split(':')[0], 10);
      for (let hour = startHourNumber; hour <= endHourNumber; hour++) {
        bookedHours.push(hour);
      }

      this.populateAvailableHours(bookedHours);
    });

  }

  populateAvailableHours(bookedHours: number[] = []) {
    // Generate available time slots
    let hour = 9;
    if (isSameDay(new Date(this.selectedDate), new Date())) {
      const nextHour = new Date().getHours() + 1;
      if (nextHour > 9 && nextHour < 19) {
        hour = nextHour;
      }
    }
    for (hour; hour <= 19; hour++) {
      if (!bookedHours.includes(hour)) {
        this.availableTimes.push(hour);
      }
    }

    // ✅ Auto-adjust startTime and endTime based on new available slots
    if (this.availableTimes.length > 2) {
      const startTime = this.availableTimes[0]; // Set first available time as default
      this.startTime = `${this.today}T${startTime.toString().padStart(2, '0')}:00`;
      this.updateEndTimeOptions();
    } else {
      this.availableTimes = [];
      this.startTime = "";
      this.endTime = "";
    }
  }

  updateEndTimeOptions() {
    if (!this.startTime) {
      return;
    }
    // Get the index of the selected start time
    const startTime = parseISO(this.startTime);
    const startIndex = this.availableTimes.indexOf(startTime.getHours());

    // Slice available times from the next hour after start time
    const endTimeOptions = this.availableTimes.slice(startIndex + 1);

    // ✅ Auto-fix endTime if it's invalid
    if (endTimeOptions.length > 0) {
      const endTime = endTimeOptions[0]; // Set first available end time
      this.endTime = `${this.today}T${endTime.toString().padStart(2, '0')}:00`;

    } else {
      this.endTime = "";
    }
  }

  updateStartTimeOptions() {
    if (!this.endTime) {
      return;
    }
    // Get the index of the selected start time
    const endTime = parseISO(this.endTime);
    const endIndex = this.availableTimes.indexOf(endTime.getHours());

    // If endTime is less than startTime, reset startTime to the first available slot
    if (this.startTime && endIndex !== -1) {
      const startTime = parseISO(this.startTime);
      const startIndex = this.availableTimes.indexOf(startTime.getHours());
      if (startIndex >= endIndex) {
        this.startTime = `${this.today}T${this.availableTimes[0].toString().padStart(2, '0')}:00`; // Reset startTime to first available slot
        if (endIndex === startIndex) {
          this.endTime = `${this.today}T${this.availableTimes[1].toString().padStart(2, '0')}:00`; // Reset startTime to first available slot
        }
      }
    }
  }

  async addBooking() {
    this.isAddingBooking = true;
    try {
      let startDate = `${this.selectedDate.split("T")[0]}T${this.startTime.split("T")[1]}`;
      let endDate = `${this.selectedDate.split("T")[0]}T${this.endTime.split("T")[1]}`;
      const booking: Booking = {
        computerId: this.selectedComputer,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        userId: this.userId,
        bookingStatus: BookingStatus.PENDING,
        bookingType: BookingType.COMPUTER
      }
      await this.bookingService.addBooking(booking);
      this.showToast('Booking successful', 'success');
      this.isAddingBooking = false;
      this.router.navigate(['/home'], { replaceUrl: true });
    }
    catch (error) {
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
