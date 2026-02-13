import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Itemservice {

  private apiUrl = 'http://localhost:8080/items';

  constructor(private http: HttpClient) {}

  addItem(item: any) {
    return this.http.post(this.apiUrl, item);
  }

  getItemById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
