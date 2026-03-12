import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StockState } from '../reducers/stock.reducer';

export const selectStockState = createFeatureSelector<StockState>('stock');

export const selectStock = createSelector(selectStockState, (state) => state.stock);
