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

  notification = '';
  notificationType: 'success' | 'error' | '' = '';


  constructor(private itemService: Itemservice) {}

  // ADD ITEM → no message, just refresh
  addItem() {
  this.itemService.addItem(this.item).subscribe({
    next: () => {
      this.notification = '✅ Item added successfully!';
      this.notificationType = 'success';

      this.item = { name: '', description: '', price: 0 };

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    },
    error: (err) => {
      console.error('Add item error:', err);
      this.notification = '❌ Failed to add item';
      this.notificationType = 'error';

      setTimeout(() => {
        this.notification = '';
        this.notificationType = '';
      }, 3000);
    }
  });
}


  // GET ITEM → display result once
  getItem() {
  this.itemService.getItemById(this.itemId).subscribe({
    next: (res) => {
      this.result = res;
    },
    error: () => {
      this.result = { error: 'Item not found' };
    }
  });
}

}
