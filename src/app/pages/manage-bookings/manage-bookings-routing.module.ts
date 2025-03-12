import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManageBookingsPage } from './manage-bookings.page';

const routes: Routes = [
  {
    path: '',
    component: ManageBookingsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageBookingsPageRoutingModule {}
