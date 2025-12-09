import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';  // ✅ ADD THIS
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButton,IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: true,
imports: [
  IonContent,
  IonButton,
  CommonModule,
  FormsModule
]
})
export class WelcomePage implements OnInit {


  ngOnInit() {}

  constructor(private router: Router) {}

goToLogin() {
  this.router.navigate(['/login']);
}

}