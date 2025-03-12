import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Lab } from '../models/lab.model';
import { Observable, take, tap } from 'rxjs';
import { LabService } from '../services/lab.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  labs: Lab[] = [];
  isLoading = true;

  constructor(private authService: AuthService, private labService: LabService, private router: Router) { }

  ngOnInit() {
    this.labService.getLabs().pipe(take(1))
      .subscribe(labs => {
        this.labs = labs;
        this.isLoading = false;
      });
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }

  openLab(lab: Lab) {
    this.router.navigate(['/lab-details', lab.id]);
  }

}
