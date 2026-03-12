import { createReducer, on } from '@ngrx/store';
import * as actions from '../actions/stock.actions';
import { Stock } from '@/app/models/stock.model';

export interface StockState {
  stock: Stock | null;
}

export const initialState: StockState = {
  stock: null,
};

export const stockReducer = createReducer(
  initialState,

  // Load Account
  on(actions.setStock, (state, { stock }) => ({
    ...state,
    stock,
  }))
);
