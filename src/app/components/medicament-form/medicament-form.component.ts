import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { MedicamentService } from '../../services/medicament.service';
import { Medicament } from '../../models/medicament.model';

@Component({
  selector: 'app-medicament-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './medicament-form.component.html'
})
export class MedicamentFormComponent implements OnInit {
  editMode: boolean = false;
  form!: FormGroup;
  id: number | null = null;

  constructor(
    private fb: FormBuilder,
    private service: MedicamentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      fabricant: ['', Validators.required],
      dose: ['', Validators.required],
      prix: [null, [Validators.required, Validators.min(0)]],
      description: ['', Validators.required]
    });

    const paramId = this.route.snapshot.paramMap.get('id');
    this.id = paramId ? Number(paramId) : null;

    if (this.id) {
      const m = this.service.getById(this.id);
      if (m) {
        this.form.patchValue(m);
        this.editMode = true;
      }
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value as Medicament;

    if (this.id) {
      this.service.update(this.id, data);
    } else {
      this.service.add(data);
    }

    this.router.navigate(['/medicaments']);
  }
}
