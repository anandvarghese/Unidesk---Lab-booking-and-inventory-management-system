import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LabDetailsPageRoutingModule } from './lab-details-routing.module';

import { LabDetailsPage } from './lab-details.page';
import { BookInventoryComponent } from './book-inventory/book-inventory.component';
import { BookComputersComponent } from './book-computers/book-computers.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LabDetailsPageRoutingModule
  ],
  declarations: [LabDetailsPage, BookInventoryComponent, BookComputersComponent]
})
export class LabDetailsPageModule { }
