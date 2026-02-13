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

  constructor(private itemService: Itemservice) {}

  addItem() {
    console.log(this.item);
    this.itemService.addItem(this.item).subscribe(res => {
      this.result = res;
    });
  }

  getItem() {
  this.itemService.getItemById(this.itemId).subscribe({
    next: res => {
      this.result = res;
    },
    error: err => {
      console.error('API Error:', err);
      this.result = err.error;
    }
  });
}


}
