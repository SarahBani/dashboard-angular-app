import { Component, inject, input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AsyncPipe, DecimalPipe } from '@angular/common';

import * as StockSelectors from '../store/selectors/stock.selectors';
import * as StockActions from '../store/actions/stock.actions';

@Component({
  selector: 'app-stock-chart',
  imports: [AsyncPipe, DecimalPipe],
  templateUrl: './stock-chart.html',
  styleUrl: './stock-chart.scss',
})
export class StockChart implements OnInit {
  symbol = input.required<string>();
  private readonly store = inject(Store);

  // Observables from store
  readonly stock$ = this.store.select(StockSelectors.selectStock);

  ngOnInit(): void {
    this.store.dispatch(StockActions.fetchStock({ symbol: this.symbol() }));
  }
}
