import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonRadioGroup, IonItem, IonLabel, IonRadio } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-screening-form',
  templateUrl: './screening-form.page.html',
  styleUrls: ['./screening-form.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonRadioGroup, IonItem, IonLabel, IonRadio, CommonModule, FormsModule]
})
export class ScreeningFormPage {
  router: Router;

  // List of questions
  questions = [
    'Did your child cry immediately after birth?',
    'Could your child hold his/her head up at 2 months?',
    'Did your child turn onto his/her stomach at 4–6 months?',
    'Did your child crawl at 7–9 months?',
    'Was your child able to sit without support by 8–9 months?',
    'Was your child able to hold onto something and walk around 11–12 months?',
    'Is your child able to make eye contact?',
    'Was he/she able to start saying single words between 10–12 months?',
    'Does your child throw tantrums?',
    'Does your child respond to his/her name?',
    'Is he/she able to sleep for at least 6 hours?',
    'Is he/she showing repetitive behaviors?',
    'Does he/she enjoy playing with toys?',
    'Does he/she engage in pretend play?',
    'Does he/she understand the emotions of others?'
  ];

  answers: { [key: string]: string } = {};

  constructor(router: Router) {
    this.router = router;
  }

  submitForm() {
    console.log('Answers:', this.answers);
    // After submitting, navigate to Results tab
    this.router.navigate(['/tabs/results'], { replaceUrl: false });
  }
}
