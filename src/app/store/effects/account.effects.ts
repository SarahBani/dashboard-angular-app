import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, withLatestFrom } from 'rxjs/operators';
import { Store } from '@ngrx/store';

import { AccountService } from '@/app/services/account.service';
import * as actions from '../actions/account.actions';
import * as commonActions from '../actions/common.actions';
import * as selectors from '../selectors/account.selectors';
import * as StockSelectors from '../selectors/stock.selectors';
import { Order } from '@/app/models/order.model';
import {
  ERROR_FETCH_ACCOUNT,
  ERROR_SEND_ORDER,
  ERROR_VALIDATE_ORDER,
  INFO_SUCCESS_ORDER,
  INFO_VALID_ORDER,
} from '@/app/shared/constants';

@Injectable()
export class AccountEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(AccountService);
  private readonly store = inject(Store);

  fetchAccount$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.fetchAccount),
      withLatestFrom(this.store.select(selectors.selectUserId)),
      switchMap(([action, userId]) => {
        if (!userId) {
          return of(commonActions.setError({ error: 'No UserId available' }));
        }
        return this.service.fetchAccount(userId, action.stockSymbol).pipe(
          map((account) => actions.setAccount({ account: account })),
          catchError((error) => {
            console.error('Error fetching account:', error);
            return of(commonActions.setError({ error: ERROR_FETCH_ACCOUNT }));
          })
        );
      })
    )
  );

  validateOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.validateOrder),
      withLatestFrom(
        this.store.select(selectors.selectUserId),
        this.store.select(selectors.selectAccount),
        this.store.select(StockSelectors.selectStock)
      ),
      switchMap(([action, userId, account, stock]) => {
        if (!userId) {
          return of(commonActions.setError({ error: 'No userId available' }));
        }
        if (!account) {
          return of(commonActions.setError({ error: 'No account available' }));
        }
        if (!stock) {
          return of(commonActions.setError({ error: 'No stock selected' }));
        }
        const order: Order = {
          userId: userId,
          stockSymbol: stock.symbol,
          sharePrice: stock.price,
          orderCount: action.orderCount,
        };
        return this.service.validateOrder(order).pipe(
          map((validation) => {
            if (!validation.isValid) {
              this.store.dispatch(commonActions.setError({ error: validation.errors.join('\n') }));
            } else {
              this.store.dispatch(commonActions.setInfo({ info: INFO_VALID_ORDER }));
            }
            return actions.setValidation({ isValid: validation.isValid });
          }),
          catchError((error) => {
            console.error('Error validating order:', error);
            return of(commonActions.setError({ error: ERROR_VALIDATE_ORDER }));
          })
        );
      })
    )
  );

  sendOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.sendOrder),
      withLatestFrom(
        this.store.select(selectors.selectUserId),
        this.store.select(selectors.selectAccount),
        this.store.select(StockSelectors.selectStock)
      ),
      switchMap(([action, userId, account, stock]) => {
        if (!userId) {
          return of(commonActions.setError({ error: 'No userId available' }));
        }
        if (!account) {
          return of(commonActions.setError({ error: 'No account available' }));
        }
        if (!stock) {
          return of(commonActions.setError({ error: 'No stock selected' }));
        }
        const order: Order = {
          userId: userId,
          stockSymbol: stock.symbol,
          sharePrice: stock.price,
          orderCount: action.orderCount,
        };
        return this.service.sendOrder(order).pipe(
          map((account) => {
            this.store.dispatch(commonActions.setInfo({ info: INFO_SUCCESS_ORDER }));
            return actions.setOrderSuccessful({ account: account });
          }),
          catchError((error) => {
            console.error('Error sending order:', error);
            return of(commonActions.setError({ error: ERROR_SEND_ORDER }));
          })
        );
      })
    )
  );
}
