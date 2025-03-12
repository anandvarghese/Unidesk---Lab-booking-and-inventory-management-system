import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManageBookingsPageRoutingModule } from './manage-bookings-routing.module';

import { ManageBookingsPage } from './manage-bookings.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManageBookingsPageRoutingModule
  ],
  declarations: [ManageBookingsPage]
})
export class ManageBookingsPageModule {}
