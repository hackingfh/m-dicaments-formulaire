import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MedicamentsListComponent } from './components/medicaments-list/medicaments-list.component';
import { MedicamentFormComponent } from './components/medicament-form/medicament-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'medicaments', pathMatch: 'full' },
  { path: 'medicaments', component: MedicamentsListComponent },
  { path: 'medicaments/ajouter', component: MedicamentFormComponent },
  { path: 'medicaments/edit/:id', component: MedicamentFormComponent },
  { path: '**', redirectTo: 'medicaments' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
