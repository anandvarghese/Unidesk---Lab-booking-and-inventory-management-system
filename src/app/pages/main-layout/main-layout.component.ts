import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  standalone: false
})
export class MainLayoutComponent implements OnInit {

  isAdmin = false;

  constructor(private menu: MenuController, private userService: UserService, private authService: AuthService,
    private router: Router) { }

  async ngOnInit(): Promise<void> {
    const auth = await this.authService.getUser();
    if (auth) {
      const user = await this.userService.getUser(auth.uid);
      if (user) {
        if (user.isAdmin) {
          this.isAdmin = true;
        }
      }

    }
  }

  closeMenu() {
    this.menu.close();
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
    this.menu.close();
  }

}
