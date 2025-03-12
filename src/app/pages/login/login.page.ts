import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  isLoading = false;
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[a-z]{2}[0-9]{5}@essex\.ac\.uk$/)]),
    password: new FormControl('', [Validators.required])
  })

  constructor(private authService: AuthService, private toastCtrl: ToastController, private router: Router) { }

  async onLogin() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { email, password } = this.loginForm.value;
      try {
        await this.authService.login(email as string, password as string);
        this.isLoading = false;
        this.router.navigate(['/home']);
      } catch (error) {
        this.isLoading = false;
        this.showToast('Failed to login');
      }
    }
  }

  ngOnInit() {
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color: 'danger'
    });
    toast.present();
  }

}
