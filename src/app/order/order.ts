import { Component, computed, effect, inject, input, model, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

import * as AccountSelectors from '../store/selectors/account.selectors';
import * as StockSelectors from '../store/selectors/stock.selectors';
import * as AccountActions from '../store/actions/account.actions';
import * as CommonActions from '../store/actions/common.actions';

@Component({
  selector: 'app-order',
  imports: [AsyncPipe, DecimalPipe, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.scss',
})
export class Order implements OnDestroy {
  symbol = input.required<string>();
  private readonly store = inject(Store);
  orderCount = model(0);
  // Observables from store 
  readonly userId$ = this.store.select(AccountSelectors.selectUserId);
  readonly stock$ = this.store.select(StockSelectors.selectStock);
  readonly isValidatingOrder$ = this.store.select(AccountSelectors.selectIsValidatingOrder);
  readonly isOrderValid$ = this.store.select(AccountSelectors.selectIsOrderValid);
  readonly isSendingOrder$ = this.store.select(AccountSelectors.selectIsSendingOrder);
  readonly isOrderSuccessful$ = this.store.select(AccountSelectors.selectIsOrderSuccessful);

  readonly userId = toSignal(this.userId$);
  readonly stock = toSignal(this.stock$);
  readonly isValidatingOrder = toSignal(this.isValidatingOrder$);
  readonly isOrderValid = toSignal(this.isOrderValid$);
  readonly isSendingOrder = toSignal(this.isSendingOrder$);
  readonly isOrderSuccessful = toSignal(this.isOrderSuccessful$);

  orderPrice = computed(() => {
    const stock = this.stock();
    return stock ? this.orderCount() * stock.price : 0;
  });

  constructor() {
    effect(() => {
      if (this.isOrderSuccessful()) {
        this.orderCount.set(0);
      }
    });
  }

  validateCount(event: Event): void {
    this.store.dispatch(CommonActions.reset());
    if (this.isOrderValid()) {
      this.store.dispatch(AccountActions.resetValidation());
    }
    const input = event.target as HTMLInputElement;
    const value = input.value;
    // Allow only positive integers, max 10 digits
    let validValue = value.replace(/[^0-9]/g, '');
    if (validValue.length > 10) {
      validValue = validValue.slice(0, 10);
    }
    if (value !== validValue) {
      input.value = validValue;
    }
    this.orderCount.set(validValue ? parseInt(validValue, 10) : 0);
  }

  preventInvalidChars(event: KeyboardEvent): void {
    const invalidChars = ['e', 'E', '-', '+', '.'];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  }

  validateOrder(): void {
    if (this.orderCount()) {
      this.store.dispatch(AccountActions.validateOrder({ orderCount: this.orderCount() }));
    }
  }

  sendOrder(): void {
    if (this.orderCount()) {
      this.store.dispatch(AccountActions.resetValidation());
      this.store.dispatch(CommonActions.reset());
      this.store.dispatch(AccountActions.sendOrder({ orderCount: this.orderCount() }));
    }
  }

  ngOnDestroy(): void {
    this.store.dispatch(AccountActions.resetValidation());
    this.store.dispatch(CommonActions.reset());
  }
}
