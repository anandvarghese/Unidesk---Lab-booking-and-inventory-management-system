import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { take } from 'rxjs';
import { Booking, BookingStatus } from 'src/app/models/booking.model';
import { AuthService } from 'src/app/services/auth.service';
import { BookingService } from 'src/app/services/booking.service';
import { ComputerService } from 'src/app/services/computer.service';
import { InventoryService } from 'src/app/services/inventory.service';
import { LabService } from 'src/app/services/lab.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-manage-bookings',
  templateUrl: './manage-bookings.page.html',
  styleUrls: ['./manage-bookings.page.scss'],
  standalone: false
})
export class ManageBookingsPage implements OnInit {

  bookings: Booking[] = [];
  pendingBookings: Booking[] = [];
  confirmBookings: Booking[] = [];
  isLoading = true;
  activeSegment = 'pending';

  constructor(private bookingService: BookingService, private userService: UserService, private labService: LabService,
    private inventoryService: InventoryService, private computerService: ComputerService,
    private loadingCtrl: LoadingController, private router: Router,
    private toastCtrl: ToastController, private authService: AuthService, private alertCtrl: AlertController) { }

  get bookingStatus() {
    return BookingStatus;
  }

  async ngOnInit() {
  }

  async ionViewWillEnter() {
    const auth = await this.authService.getUser();
    if (auth) {
      const user = await this.userService.getUser(auth.uid);

      if (!user?.isAdmin) {
        this.router.navigate(['/home']);
      }
    }

    this.fetchBookings();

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

  async onConfirmBooking(bookingId?: string) {
    if (bookingId) {
      const alert = await this.alertCtrl.create({
        header: 'Confirm Booking',
        message: 'Are you sure you want to confirm this booking?',
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel'
          },
          {
            text: 'Confirm',
            handler: () => this.confirmBooking(bookingId)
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

  async confirmBooking(id: string) {
    const loader = await this.loadingCtrl.create({ backdropDismiss: false });
    await loader.present();
    try {
      await this.bookingService.confirmBooking(id);
      await loader.dismiss();
      this.showToast('Booking confirmed successfully', 'success');
      this.fetchBookings();
    } catch (error) {
      await loader.dismiss();
      this.showToast('Failed to delete booking', 'danger');
    }

  }

  async fetchComputer(id: string) {
    return await this.computerService.getComputerById(id);
  }

  async fetchInventory(id: string) {
    return await this.inventoryService.getInventoryById(id);
  }



  async deleteBooking(id: string) {
    const loader = await this.loadingCtrl.create({ backdropDismiss: false });
    await loader.present();
    try {
      await this.bookingService.deleteBooking(id);
      await loader.dismiss();
      this.showToast('Booking deleted successfully', 'success');
    } catch (error) {
      await loader.dismiss();
      this.showToast('Failed to delete booking', 'danger');
    }
  }


  fetchBookings() {
    this.bookingService.getAllUsersBookings().pipe(
      take(1)
    ).subscribe(async bookings => {
      this.bookings = bookings;
      console.log(bookings);
      if (this.bookings.length > 0) {
        this.confirmBookings = this.bookings.filter(b => b.bookingStatus === BookingStatus.CONFIRMED);
        this.pendingBookings = this.bookings.filter(b => b.bookingStatus === BookingStatus.PENDING);
        for (const booking of this.bookings) {
          const user = await this.userService.getUser(booking.userId);
          if (user) {
            booking.user = user;
          }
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
      }
      this.isLoading = false;
    })
  }


}
