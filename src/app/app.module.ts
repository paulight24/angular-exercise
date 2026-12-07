import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [AppComponent, ProfileComponent],
  imports: [BrowserModule, ReactiveFormsModule, FormsModule, HttpClientModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
