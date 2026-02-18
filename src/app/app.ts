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
  result: any;

  message = '';
  messageType: 'success' | 'error' | '' = '';

  constructor(private itemService: Itemservice) {}

  addItem() {
    this.itemService.addItem(this.item).subscribe({
      next: (res) => {
        this.message = '✅ Item added successfully';
        this.messageType = 'success';
        this.result = res;

        // Reset form
        this.item = { name: '', description: '', price: 0 };

        // Auto refresh after 1.5 sec
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      },
      error: () => {
        this.message = '❌ Failed to add item';
        this.messageType = 'error';
      }
    });
  }

  getItem() {
    this.itemService.getItemById(this.itemId).subscribe({
      next: (res) => {
        this.message = '✅ Item fetched successfully';
        this.messageType = 'success';
        this.result = res;
      },
      error: () => {
        this.message = '❌ Item not found';
        this.messageType = 'error';
        this.result = null;
      }
    });
  }

}
