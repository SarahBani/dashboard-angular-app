import { Injectable } from '@angular/core';
import { RestService } from './rest.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account } from '../models/account.model';
import { Order } from '../models/order.model';
import { Validation } from '../models/validation.model';

@Injectable({ providedIn: 'root' })
export class AccountService extends RestService {
  protected endpoint: string = `${this.rootApiUrl}/account`;

  constructor(httpClient: HttpClient) {
    super(httpClient);
  }

  public fetchAccount(id: number, stockSymbol: string): Observable<Account> {
    return super.httpGet<Account>(`${this.endpoint}?userId=${id}&stockSymbol=${stockSymbol}`);
  }

  public validateOrder(order: Order): Observable<Validation> {
    return super.httpPost<Validation>(`${this.endpoint}/validate`, order);
  }

  public sendOrder(order: Order): Observable<Account> {
    return super.httpPost<Account>(`${this.endpoint}/order/`, order);
  }
}
