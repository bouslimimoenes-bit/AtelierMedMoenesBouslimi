import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AtelierService } from '../../services/atelier.service';

@Component({
  selector: 'app-atelier-form',
  templateUrl: './atelier-form.component.html',
  styleUrls: ['./atelier-form.component.css']
})
export class AtelierFormComponent implements OnInit {
  atelierForm: FormGroup;
  isEditMode: boolean = false;
  atelierId: string | null = null;  // ID de type string
  
  developpeur = 'Med Moenes Bouslimi';

  constructor(
    private fb: FormBuilder,
    private atelierService: AtelierService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.atelierForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.email]],
      nbrParticipant: ['', [Validators.required, Validators.min(16)]],
      statut: [true]
    });
  }

  ngOnInit(): void {
    // Récupérer l'ID depuis la route (toujours en string)
    this.atelierId = this.route.snapshot.paramMap.get('id');
    
    if (this.atelierId) {
      this.isEditMode = true;
      this.loadAtelier();
    }
  }

  loadAtelier(): void {
    if (this.atelierId) {
      this.atelierService.getAtelier(this.atelierId).subscribe({
        next: (atelier) => {
          if (atelier) {
            this.atelierForm.patchValue({
              nom: atelier.nom,
              emailFormateur: atelier.emailFormateur,
              nbrParticipant: atelier.nbrParticipant,
              statut: atelier.statut
            });
          }
        },
        error: (error) => {
          console.error('Erreur chargement', error);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.atelierForm.valid) {
      const atelier = this.atelierForm.value;
      
      if (this.isEditMode && this.atelierId) {
        // Mode édition avec ID string
        this.atelierService.updateAtelier(this.atelierId, atelier).subscribe({
          next: () => {
            this.router.navigate(['/ateliers']);
          },
          error: (error) => {
            console.error('Erreur mise à jour', error);
          }
        });
      } else {
        // Mode création
        this.atelierService.createAtelier(atelier).subscribe({
          next: () => {
            this.router.navigate(['/ateliers']);
          },
          error: (error) => {
            console.error('Erreur création', error);
          }
        });
      }
    }
  }

  // Getters
  get nom() { return this.atelierForm.get('nom'); }
  get email() { return this.atelierForm.get('emailFormateur'); }
  get nbr() { return this.atelierForm.get('nbrParticipant'); }
}