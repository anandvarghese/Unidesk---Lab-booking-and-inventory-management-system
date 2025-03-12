import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
import { UserDetails } from '../models/user.model';
import { User } from '@angular/fire/auth';
import { AlertController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone:false
})
export class ProfilePage implements OnInit {

  isLoading=true;
  user!:UserDetails;
  authUser!:User;

  constructor(private authService:AuthService,private userService:UserService,
    private alertCtrl:AlertController,
    private toastCtrl:ToastController) { }

async  ngOnInit() {
  const authUser=await this.authService.getUser();
  if(authUser){
    this.authUser=authUser;
    const user=await this.userService.getUser(this.authUser.uid);
    if(user){
      this.user=user;
    }
  }
  this.isLoading=false;
  }

  async changePassword() {
    try {
      await this.authService.forgotPassword(this.user.email);
      this.showToast("Password reset email sent!", "success");
    } catch (error) {
      this.showToast("Failed to send password reset email", "danger");
    }
  }

  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color
    });
    toast.present();
  }

  async logout(){
    const alert = await this.alertCtrl.create({
      header: 'Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Confirm',
          handler: () => this.authService.logout()
        }
      ]
    });

    await alert.present();

  }

}
