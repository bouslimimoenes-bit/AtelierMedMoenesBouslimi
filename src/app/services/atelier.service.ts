import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Atelier } from '../models/atelier.model';

@Injectable({
  providedIn: 'root'
})
export class AtelierService {
  

  private apiUrl = 'http://localhost:3000/ateliers';

  constructor(private http: HttpClient) { }


  getAteliers(): Observable<Atelier[]> {
    return this.http.get<Atelier[]>(this.apiUrl);
  }

  getAtelier(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  createAtelier(atelier: Atelier): Observable<any> {
    return this.http.post<any>(this.apiUrl, atelier);
  }


  updateAtelier(id: string, atelier: Atelier): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, atelier);
  }

  deleteAtelier(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }


  getAteliersByStatut(statut: boolean): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/statut/${statut}`);
  }
}