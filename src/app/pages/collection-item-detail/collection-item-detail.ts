import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-collection-item-detail',
  styleUrl: './collection-item-detail.scss',
  templateUrl: './collection-item-detail.html',
})
export class CollectionItemDetail {

  private readonly router  = inject(Router);
  id = input<string | null>(null);

}
