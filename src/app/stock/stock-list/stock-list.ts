import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { StockItem } from '../stock-item/stock-item';
import { Stock } from '../../model/stock';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule,StockItem],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css'
})
export class StockList {
  stocks: Stock[] = [
    new Stock('HEHEHE','HE',85,90,'Binance')
  ];
  addStock(stock: Stock){
    this.stocks.push(stock);
    
  }

}
