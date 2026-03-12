import { createReducer, on } from '@ngrx/store';
import * as actions from '../actions/account.actions';
import { Account } from '@/app/models/account.model';

export interface AccountState {
  userId: number | null;
  account: Account | null;
  isValidatingOrder: boolean;
  isOrderValid: boolean;
  isSendingOrder: boolean;
  isOrderSuccessful: boolean;
}

export const initialState: AccountState = {
  userId: null,
  account: null,
  isValidatingOrder: false,
  isOrderValid: false,
  isSendingOrder: false,
  isOrderSuccessful: false,
};

export const AccountReducer = createReducer(
  initialState,
  on(actions.setUserId, (state, { userId }) => ({
    ...state,
    userId,
  })),
  on(actions.setAccount, (state, { account }) => ({
    ...state,
    account,
  })),
  on(actions.resetValidation, (state) => ({
    ...state,
    isOrderValid: false,
    isOrderSuccessful: false,
  })),
  on(actions.validateOrder, (state) => ({
    ...state,
    isValidatingOrder: true,
  })),
  on(actions.setValidation, (state, { isValid }) => ({
    ...state,
    isOrderValid: isValid,
    isValidatingOrder: false,
  })),
  on(actions.sendOrder, (state) => ({
    ...state,
    isSendingOrder: true,
  })),
  on(actions.setOrderSuccessful, (state, { account }) => ({
    ...state,
    account: account,
    isOrderSuccessful: true,
    isSendingOrder: false,
  }))
);
