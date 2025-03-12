import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {

  isLoading = false;
  registerForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, this.noWhitespaceValidator()]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[a-z]{2}[0-9]{5}@essex\.ac\.uk$/)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required])
  }, { validators: this.passwordMatchValidator() });

  noWhitespaceValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value || '';
      console.log(value.trim().length);
      if (value.trim().length === 0) {
        return { whitespace: true };
      }
      return null;
    };
  }

  passwordMatchValidator(): ValidatorFn {
    return (formGroup: AbstractControl) => {
      const password = formGroup.get('password')?.value;
      const confirmPassword = formGroup.get('confirmPassword')?.value;
      return password === confirmPassword ? null : { passwordMismatch: true };
    };
  }

  constructor(private authService: AuthService, private userService: UserService, private router: Router, private toastCtrl: ToastController) { }

  ngOnInit() {
  }

  async onRegister() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const { fullName, email, password } = this.registerForm.value;
      try {
        const res = await this.authService.register(email as string, password as string);
        await this.userService.createUser(res.user.uid, fullName as string, email as string);
        this.isLoading = false;
        this.router.navigate(['/home']);
      } catch (error) {

        this.isLoading = false;
        this.showToast('Failed to register');
      }
    }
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
