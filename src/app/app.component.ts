import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<main class="page"><h1>Account settings</h1><app-profile></app-profile></main>`,
  standalone: false,
})
export class AppComponent {}
