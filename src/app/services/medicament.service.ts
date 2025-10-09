import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Medicament } from '../models/medicament.model';

@Injectable({ providedIn: 'root' })
export class MedicamentService {
  private medicaments: Medicament[] = [
    { id: 1, nom: 'Paracétamol', fabricant: 'PharmaA', dose: '500 mg', prix: 2.5, description: 'Antidouleur' },
    { id: 2, nom: 'Ibuprofène', fabricant: 'PharmaB', dose: '200 mg', prix: 3.0, description: 'Anti-inflammatoire' }
  ];

  private subject = new BehaviorSubject<Medicament[]>(this.medicaments);

  getMedicaments() {
    return this.subject.asObservable();
  }

  getById(id: number) {
    return this.medicaments.find(m => m.id === id);
  }

  add(item: Omit<Medicament, 'id'>) {
    const newItem: Medicament = { id: Date.now(), ...item };
    this.medicaments.push(newItem);
    this.subject.next(this.medicaments);
  }

  update(id: number, updated: Medicament) {
    const idx = this.medicaments.findIndex(m => m.id === id);
    if (idx !== -1) {
      this.medicaments[idx] = { ...updated, id };
      this.subject.next(this.medicaments);
    }
  }

  delete(id: number) {
    this.medicaments = this.medicaments.filter(m => m.id !== id);
    this.subject.next(this.medicaments);
  }
}
