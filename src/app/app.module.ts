import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AtelierListComponent } from './components/atelier-list/atelier-list.component';
import { AtelierFormComponent } from './components/atelier-form/atelier-form.component';
import { AtelierDetailComponent } from './components/atelier-detail/atelier-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    AtelierListComponent,
    AtelierFormComponent,
    AtelierDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }