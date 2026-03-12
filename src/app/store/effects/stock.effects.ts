import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, withLatestFrom } from 'rxjs/operators';
import { Store } from '@ngrx/store';

import { StockService } from '@/app/services/stock.service';
import * as actions from '../actions/stock.actions';
import * as commonActions from '../actions/common.actions';
import { ERROR_FETCH_STOCK } from '@/app/shared/constants';

@Injectable()
export class StockEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(StockService);
  private readonly store = inject(Store);

  fetchStock$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.fetchStock),
      switchMap(({ symbol }) =>
        this.service.getStock(symbol).pipe(
          map((stock) => actions.setStock({ stock })),
          catchError((error) => {
            console.error('Error fetching stock data:', error);
            return of(commonActions.setError({ error: ERROR_FETCH_STOCK }));
          })
        )
      )
    )
  );
}
