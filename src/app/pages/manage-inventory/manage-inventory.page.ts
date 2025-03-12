import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { take } from 'rxjs';
import { Inventory, Lab } from 'src/app/models/lab.model';
import { AuthService } from 'src/app/services/auth.service';
import { InventoryService } from 'src/app/services/inventory.service';
import { LabService } from 'src/app/services/lab.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-manage-inventory',
  templateUrl: './manage-inventory.page.html',
  styleUrls: ['./manage-inventory.page.scss'],
  standalone: false
})
export class ManageInventoryPage implements OnInit {

  labs: Lab[] = [];
  isLoading = true;
  isAddingInventory = false;
  inventoryForm = new FormGroup({
    name: new FormControl('', [Validators.required, this.noWhitespaceValidator()]),
    description: new FormControl('', [Validators.required, this.noWhitespaceValidator()]),
    labId: new FormControl('', [Validators.required])

  })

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


  constructor(private inventoryService: InventoryService, private router: Router,
    private toastCtrl: ToastController, private authService: AuthService,
    private labService: LabService, private userService: UserService) { }

  async ngOnInit() {
  }

  fetchLabs() {
    this.labService.getLabs().pipe(take(1))
      .subscribe(labs => {
        this.labs = labs;
        this.isLoading = false;
        console.log(this.labs);
      })

  }

  async ionViewWillEnter() {
    const auth = await this.authService.getUser();
    if (auth) {
      const user = await this.userService.getUser(auth.uid);

      if (!user?.isAdmin) {
        this.router.navigate(['/home']);
      }
    }
    this.fetchLabs();
  }

  async addInventory() {
    this.isAddingInventory = true;
    let name = this.inventoryForm.value.name;
    let description = this.inventoryForm.value.description;
    let labId = this.inventoryForm.value.labId;

    if (name && description && labId) {
      name = name.trim();
      description = description.trim();
      const inventory: Inventory = {
        name,
        description,
        labId
      }
      try {
        await this.inventoryService.addInventory(inventory);
        this.isAddingInventory = false;
        this.inventoryForm.reset();
        this.showToast('Item added successfully', 'success');
      } catch (error) {
        this.isAddingInventory = false;
        this.showToast('Failed to add item', 'danger');
      }
    }
    this.isAddingInventory = false;


  }

  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 3000,
      color
    });
    toast.present();
  }


}
