import { Component, effect, inject, input } from '@angular/core';
import { Store } from '@ngrx/store';
import { AsyncPipe, DecimalPipe } from '@angular/common';

import * as AccountSelectors from '../store/selectors/account.selectors';
import * as AccountActions from '../store/actions/account.actions'; 

@Component({
  selector: 'app-account',
  imports: [AsyncPipe, DecimalPipe],
  templateUrl: './account.html',
  styleUrl: './account.scss',
})
export class Account {
  symbol = input.required<string>();
  private readonly store = inject(Store);

  // Observables from store
  readonly account$ = this.store.select(AccountSelectors.selectAccount);

  constructor() {
    effect(() => {
      this.store.dispatch(AccountActions.fetchAccount({ stockSymbol: this.symbol() }));
    });
  }
}
