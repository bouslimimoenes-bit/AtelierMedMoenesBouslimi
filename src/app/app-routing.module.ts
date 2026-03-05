import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AtelierListComponent } from './components/atelier-list/atelier-list.component';
import { AtelierFormComponent } from './components/atelier-form/atelier-form.component';
import { AtelierDetailComponent } from './components/atelier-detail/atelier-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/ateliers', pathMatch: 'full' },
  { path: 'ateliers', component: AtelierListComponent },
  { path: 'ateliers/add', component: AtelierFormComponent },
  { path: 'ateliers/edit/:id', component: AtelierFormComponent }, 
  { path: 'ateliers/:id', component: AtelierDetailComponent }     
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }