import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LabDetailsPage } from './lab-details.page';

const routes: Routes = [
  {
    path: '',
    component: LabDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LabDetailsPageRoutingModule {}
