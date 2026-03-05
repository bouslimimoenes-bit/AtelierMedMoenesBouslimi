import { Component, OnInit } from '@angular/core';
import { AtelierService } from '../../services/atelier.service';
import { Atelier } from '../../models/atelier.model';

@Component({
  selector: 'app-atelier-list',
  templateUrl: './atelier-list.component.html',
  styleUrls: ['./atelier-list.component.css']
})
export class AtelierListComponent implements OnInit {
  ateliers: Atelier[] = [];
  loading = false;
  error = '';
  
  // Pour afficher ton nom (exigé dans le projet)
  developpeur = 'Med Moenes Bouslimi';

  constructor(private atelierService: AtelierService) { }

  ngOnInit(): void {
    this.loadAteliers();
  }

  loadAteliers(): void {
    this.loading = true;
    this.atelierService.getAteliers().subscribe({
      next: (data) => {
        this.ateliers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur de chargement: ' + err.message;
        this.loading = false;
        console.error(err);
      }
    });
  }

  // Supprimer un atelier (id de type string)
  deleteAtelier(id: string | undefined): void {
    if (!id) {
      console.error('ID non défini');
      return;
    }
    
    if (confirm('Supprimer cet atelier ?')) {
      this.atelierService.deleteAtelier(id).subscribe({
        next: () => {
          this.loadAteliers();
        },
        error: (err) => {
          console.error('Erreur suppression', err);
        }
      });
    }
  }

  getStatutClass(statut: boolean): string {
    return statut ? 'bg-success' : 'bg-danger';
  }

  getStatutTexte(statut: boolean): string {
    return statut ? 'Actif' : 'Inactif';
  }
}