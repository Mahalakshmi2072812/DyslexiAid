import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonItem, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonItem, IonContent, IonHeader, IonTitle,
    IonToolbar, IonButton, IonInput,
    CommonModule, FormsModule
  ]
})
export class RegisterPage {

  constructor(private router: Router) {}

  register() {
  this.router.navigate(['/tabs/profile'], { replaceUrl: true });
  }
}
