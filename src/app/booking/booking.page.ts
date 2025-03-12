import { Component, OnInit } from '@angular/core';
import { Booking, BookingStatus, BookingType } from '../models/booking.model';
import { BookingService } from '../services/booking.service';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../services/auth.service';
import { take } from 'rxjs';
import { ComputerService } from '../services/computer.service';
import { InventoryService } from '../services/inventory.service';
import { LabService } from '../services/lab.service';
import { UserService } from '../services/user.service';
import { UserDetails } from '../models/user.model';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
  standalone: false
})
export class BookingPage implements OnInit {

  isLoading = true;
  activeSegment = 'labs';
  bookings: Booking[] = [];
  computerBookings: Booking[] = [];
  inventoryBookings: Booking[] = [];
  userId!: string | null;
  user!: UserDetails;

  constructor(private bookingService: BookingService, private authService: AuthService, private computerService: ComputerService,
    private inventoryService: InventoryService, private loadingCtrl: LoadingController, private labService: LabService, private userService: UserService,
    private alertCtrl: AlertController, private toastCtrl: ToastController) { }

  async ngOnInit() {
  }

  get bookingStatus() {
    return BookingStatus;
  }


  async ionViewWillEnter() {
    const user = await this.authService.getUser();
    if (user) {
      const userDetails = await this.userService.getUser(user?.uid);
      if (userDetails) {
        this.user = userDetails;
      }
    }
    if (user) {
      this.userId = user.uid;
      this.fetchBookings();

    }
  }


  onSegmentChanged() {
    if (this.activeSegment === 'labs') {
    } else {
    }
  }


  fetchBookings() {
    console.log('fetch', this.userId);
    if (this.userId) {
      this.bookingService.getAllBookings(this.userId)
        .pipe(take(1))
        .subscribe(async bookings => {
          this.bookings = bookings;
          for (const booking of this.bookings) {
            if (booking.computerId) {
              const computer = await this.fetchComputer(booking.computerId);

              if (computer) {
                const lab = await this.labService.getLabById(computer?.labId as string);
                if (lab) {
                  booking.lab = lab;
                }
                booking.computer = computer;
              }
            } else if (booking.inventoryId) {
              const inventory = await this.fetchInventory(booking.inventoryId);
              if (inventory) {
                const lab = await this.labService.getLabById(inventory?.labId as string);
                if (lab) {
                  booking.lab = lab;
                }
                booking.inventory = inventory;
              }
            }

          }
          this.inventoryBookings = this.bookings.filter(b => b.bookingType === BookingType.INVENTORY);
          this.computerBookings = this.bookings.filter(b => b.bookingType === BookingType.COMPUTER);
          this.isLoading = false;
        })
    }

  }

  async fetchComputer(id: string) {
    return await this.computerService.getComputerById(id);
  }

  async fetchInventory(id: string) {
    return await this.inventoryService.getInventoryById(id);
  }

  async confirmDelete(bookingId?: string) {
    if (bookingId) {
      const alert = await this.alertCtrl.create({
        header: 'Cancel Booking',
        message: 'Are you sure you want to cancel this booking?',
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel'
          },
          {
            text: 'Confirm',
            handler: () => this.deleteBooking(bookingId)
          }
        ]
      });

      await alert.present();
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


  async deleteBooking(id: string) {
    const loader = await this.loadingCtrl.create({ backdropDismiss: false });
    await loader.present();

    try {
      await this.bookingService.deleteBooking(id);
      await loader.dismiss();
      this.showToast('Booking deleted successfully', 'success');
      this.fetchBookings();
    } catch (error) {
      await loader.dismiss();
      this.showToast('Failed to delete booking', 'danger');
    }
  }

}
