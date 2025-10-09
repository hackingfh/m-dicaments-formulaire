import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MedicamentService } from '../../services/medicament.service';
import { Medicament } from '../../models/medicament.model';

@Component({
  selector: 'app-medicaments-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './medicaments-list.component.html',
})
export class MedicamentsListComponent implements OnInit {
  medicaments$!: Observable<Medicament[]>;
  search = '';

  constructor(public service: MedicamentService, private router: Router) {}

  ngOnInit(): void {
    this.medicaments$ = this.service.getMedicaments();
  }

  // ✅ Fonction pour filtrer selon la recherche
  filterMedicaments(medicaments: Medicament[]): Medicament[] {
    if (!this.search.trim()) {
      return medicaments;
    }

    const searchLower = this.search.toLowerCase();

    // 🔍 Ici tu peux filtrer par nom, fabricant ou dose si tu veux
    return medicaments.filter(m =>
      m.nom.toLowerCase().includes(searchLower)
    );
  }

  onEdit(id: number) {
    console.log('Modifier ID:', id);
    this.router.navigate(['/medicaments/edit', id]);
  }

  onDelete(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce médicament ?')) {
      this.service.delete(id);
    }
  }
}
