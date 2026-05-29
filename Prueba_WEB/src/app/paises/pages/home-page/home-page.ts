import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaisesService } from '../../services/paises';

interface PaisesItem { name: string; url: string; }
interface PaisesList {
  count: number;
  next: string | null;
  previous: string | null;
  results: PaisesItem[];
}

@Component({
  selector: 'app-home-view',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-page.html',
})
export class HomePageComponent {
  private api = inject(PaisesService);

  paisesResource = rxResource<PaisesList, unknown>({
    stream: () => this.api.getPaises(0, 10000)
  });

  getPaisesId(url: string) {
    const p = url.split('/');
    return p[p.length - 2];
  }
}