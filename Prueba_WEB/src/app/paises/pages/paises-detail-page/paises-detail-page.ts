import { Component, inject, input } from '@angular/core';
import { PaisesService } from '../../services/paises';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-paises-detail-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './paises-detail-page.html'
})
export class PaisesDetailPage {
  name = input.required<string>(); 
  private paisesService = inject(PaisesService);
  paisesResource = rxResource<any, any>({
    request: () => ({ name: this.name() }),
    loader: ({ request }: any) => {
      return this.paisesService.getPaisesDetail(request.name);
    }
  } as any);
}
