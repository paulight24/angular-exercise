import { Component, OnInit } from '@angular/core';

// Part A starts here.
// Keep this NgModule-style (standalone: false, constructor injection).

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  standalone: false,
})
export class ProfileComponent implements OnInit {
  contactMethods = ['EMAIL', 'SMS', 'NONE'];

  constructor() {}

  ngOnInit(): void {}
}
