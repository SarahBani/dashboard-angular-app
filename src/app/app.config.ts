import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { AccountReducer } from './store/reducers/account.reducer';
import { stockReducer } from './store/reducers/stock.reducer';
import { commonReducer } from './store/reducers/common.reducer';
import { AccountEffects } from './store/effects/account.effects';
import { StockEffects } from './store/effects/stock.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      account: AccountReducer,
      stock: stockReducer,
      common: commonReducer
    }),
    provideEffects([AccountEffects, StockEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};
