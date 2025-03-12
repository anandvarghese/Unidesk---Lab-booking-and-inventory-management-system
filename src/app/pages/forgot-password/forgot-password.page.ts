import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: false
})
export class ForgotPasswordPage implements OnInit {

  isLoading = false;
  forgotPasswordForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[a-z]{2}[0-9]{5}@essex\.ac\.uk$/)]),
  })

  constructor(private authService: AuthService, private toastCtrl: ToastController, private router: Router) { }

  ngOnInit() {
  }

  async onResetPassword() {
    if (this.forgotPasswordForm.valid) {
      const { email } = this.forgotPasswordForm.value;
      try {
        await this.authService.forgotPassword(email as string);
        this.isLoading = false;
        this.showToast('Password reset email sent!');
        this.router.navigate(['/login'])
      } catch (error) {
        this.isLoading = false;
        this.showToast('Failed to reset password');
      }
    }
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color: 'primary'
    });
    toast.present();
  }

}
