import { Component, signal } from '@angular/core';

import { Account } from '../account/account';
import { StockChart } from '../stock-chart/stock-chart';
import { Order } from '../order/order';
import { Toast } from "../toast/toast";

@Component({
  selector: 'app-portfolio',
  imports: [Account, StockChart, Order, Toast],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  stockSymbol = signal('AAPL');
}
