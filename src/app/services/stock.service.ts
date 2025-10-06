import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Stock } from '../model/stock';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  // initial sample data
  private initial: Stock[] = [
    new Stock(1, 'HEHEHE', 'HE', 90, 85, 'Binance'),
    new Stock(2, 'Alpha', 'ALP', 120, 115, 'NYSE'),
    new Stock(3, 'Beta', 'BET', 45, 50, 'NASDAQ')
  ];

  private stocksSub = new BehaviorSubject<Stock[]>([...this.initial]);
  stocks$ = this.stocksSub.asObservable();

  private nextId = this.initial.length + 1;

  getStocks(): Observable<Stock[]> {
    return this.stocks$;
  }

  addStock(stock: Partial<Stock>) {
    const current = this.stocksSub.value;
    const newStock = new Stock(
      this.nextId++,
      stock.name || 'NoName',
      stock.code || 'XX',
      stock.price ?? 0,
      stock.previousPrice ?? 0,
      stock.exchange || 'Unknown',
    );
    this.stocksSub.next([...current, newStock]);
  }

  updateStock(id: number, patch: Partial<Stock>) {
    const updated = this.stocksSub.value.map(s =>
      s.id === id ? Object.assign(new Stock(s.id, s.name, s.code, s.price, s.previousPrice, s.exchange, s.favorite), s, patch) : s
    );
    this.stocksSub.next(updated);
  }

  deleteStock(id: number) {
    const filtered = this.stocksSub.value.filter(s => s.id !== id);
    this.stocksSub.next(filtered);
  }

  findById(id: number): Stock | undefined {
    return this.stocksSub.value.find(s => s.id === id);
  }

  search(term: string): Stock[] {
    const t = term.trim().toLowerCase();
    if (!t) return this.stocksSub.value;
    return this.stocksSub.value.filter(s =>
      s.name.toLowerCase().includes(t) || s.code.toLowerCase().includes(t)
    );
  }
}
