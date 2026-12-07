import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  imports: [],
  selector: 'app-collection-item-detail',
  styleUrl: './collection-item-detail.scss',
  templateUrl: './collection-item-detail.html',
})
export class CollectionItemDetail {

  private readonly router  = inject(Router);
  id = input<string | null>(null);

  next(){

    const currentId = this.id();

    if(currentId) {
      const nextId = parseInt(currentId)+1;
      this.router.navigate(["item", nextId]);
    }


  }



}
