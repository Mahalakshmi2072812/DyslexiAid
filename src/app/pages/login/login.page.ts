import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class LoginPage {
  constructor(private router: Router) {}

  loginUser() {
    // TODO: Add your login logic here
  this.router.navigate(['/tabs/profile'], { replaceUrl: true });
    
  }

  goToRegister() {
        this.router.navigate(['/register']);

  }
}
