import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AccountState } from '../reducers/account.reducer';

export const selectAccountState = createFeatureSelector<AccountState>('account');

export const selectUserId = createSelector(selectAccountState, (state) => state.userId);

export const selectAccount = createSelector(selectAccountState, (state) => state.account);

export const selectIsValidatingOrder = createSelector(
  selectAccountState,
  (state) => state.isValidatingOrder
);

export const selectIsOrderValid = createSelector(selectAccountState, (state) => state.isOrderValid);

export const selectIsSendingOrder = createSelector(
  selectAccountState,
  (state) => state.isSendingOrder
);

export const selectIsOrderSuccessful = createSelector(
  selectAccountState,
  (state) => state.isOrderSuccessful
);
