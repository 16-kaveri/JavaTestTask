import { Component } from '@angular/core';
import { Itemservice } from './itemservice';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
   item = { name: '', description: '', price: 0 };
  itemId!: number;
  result: any = null;

  constructor(private itemService: Itemservice) {}

  // ADD ITEM → no message, just refresh
  addItem() {
    this.itemService.addItem(this.item).subscribe({
      next: () => {
        this.item = { name: '', description: '', price: 0 };
        window.location.reload();
      },
      error: (err) => {
        console.error('Add item error:', err);
      }
    });
  }

  // GET ITEM → display result once
  getItem() {
    this.itemService.getItemById(this.itemId).subscribe({
      next: (res) => {
        this.result = res;
      },
      error: (err) => {
        this.result = { error: 'Item not found' };
      }
    });
  }
}
