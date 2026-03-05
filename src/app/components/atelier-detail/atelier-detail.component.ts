import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AtelierService } from '../../services/atelier.service';
import { Atelier } from '../../models/atelier.model';

@Component({
  selector: 'app-atelier-detail',
  templateUrl: './atelier-detail.component.html',
  styleUrls: ['./atelier-detail.component.css']
})
export class AtelierDetailComponent implements OnInit {
  atelier?: Atelier;
  loading = false;
  error = '';
  developpeur = 'Med Moenes Bouslimi';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private atelierService: AtelierService
  ) { }

  ngOnInit(): void {
    // Récupérer l'ID (toujours en string)
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.loadAtelier(id);
    } else {
      this.router.navigate(['/ateliers']);
    }
  }

  loadAtelier(id: string): void {
    this.loading = true;
    this.atelierService.getAtelier(id).subscribe({
      next: (data) => {
        if (data && data.success === false) {
          this.error = 'Atelier non trouvé';
        } else {
          this.atelier = data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur de chargement';
        this.loading = false;
        console.error(err);
      }
    });
  }

  deleteAtelier(): void {
    if (this.atelier && this.atelier.id) {
      if (confirm('Supprimer cet atelier ?')) {
        this.atelierService.deleteAtelier(this.atelier.id).subscribe({
          next: () => {
            this.router.navigate(['/ateliers']);
          },
          error: (err) => {
            console.error('Erreur suppression', err);
          }
        });
      }
    }
  }

  getStatutClass(statut: boolean): string {
    return statut ? 'bg-success' : 'bg-danger';
  }

  getStatutTexte(statut: boolean): string {
    return statut ? 'Actif' : 'Inactif';
  }
}