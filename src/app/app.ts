import { Component, signal } from '@angular/core';
import { CreateStock } from "./stock/create-stock/create-stock";
import { StockList } from "./stock/stock-list/stock-list";

@Component({
  selector: 'app-root',
  imports: [CreateStock, StockList],
  
  standalone: true,
 
  templateUrl : './app.html',
  styleUrl : './app.css'

})
export class App {
  protected readonly title = signal('demo');
}
