import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaisesService {
  private http = inject(HttpClient);
  private apiUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,flags';

  getPaises(offset: number, limit: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?offset=${offset}&limit=${limit}`);
  }
  
  getPaisesDetail(idOrName: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${idOrName}`);
  }
}
