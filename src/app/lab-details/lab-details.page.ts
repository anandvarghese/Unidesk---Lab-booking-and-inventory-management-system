import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Computer, Inventory, Lab } from '../models/lab.model';
import { LabService } from '../services/lab.service';
import { take } from 'rxjs';
import { InventoryService } from '../services/inventory.service';
import { Booking, BookingStatus, BookingType } from '../models/booking.model';
import { BookingService } from '../services/booking.service';
import { ComputerService } from '../services/computer.service';
import { AuthService } from '../services/auth.service';
import { addDays, addHours, format, isAfter, isBefore, isSameDay, parseISO, subDays } from 'date-fns';

@Component({
  selector: 'app-lab-details',
  templateUrl: './lab-details.page.html',
  styleUrls: ['./lab-details.page.scss'],
  standalone: false
})

export class LabDetailsPage implements OnInit, OnDestroy {
  lab!: Lab;

  isLoading = true;

  userId = '';

  labId = '';

  activeSegment = 'computers';

  constructor(private route: ActivatedRoute, private router: Router, private bookingService: BookingService,
    private authService: AuthService, private labService: LabService) {
  }

  async ngOnInit(): Promise<void> {
    // console.log(this.endHourValues);
    const user = await this.authService.getUser();
    if (user) {
      this.userId = user.uid;
    }
    const labId = this.route.snapshot.paramMap.get('id');
    if (labId) {
      this.labId = labId;
      this.getLabs();
    }
  }

  async getLabs() {
    const lab = await this.labService.getLabById(this.labId);
    if (lab) {
      this.lab = lab;
    }
    this.isLoading = false;
  }

  ngOnDestroy(): void {

  }
}
