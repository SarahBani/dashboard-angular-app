import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RestService } from './rest.service';
import { Stock } from '../models/stock.model';

@Injectable({
  providedIn: 'root',
})
export class StockService extends RestService {
  protected endpoint: string = `${this.rootApiUrl}/stock`;

  constructor(httpClient: HttpClient) {
    super(httpClient);
  }

  getStock(symbol: string): Observable<Stock> {
    return super.httpGet<Stock>(`${this.endpoint}/${symbol}`);
  }
}
