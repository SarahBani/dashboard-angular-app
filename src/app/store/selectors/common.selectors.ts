import { createFeatureSelector, createSelector } from '@ngrx/store';

import { CommonState } from '../reducers/common.reducer';

export const selectCommonState = createFeatureSelector<CommonState>('common');

export const selectError = createSelector(selectCommonState, (state) => state.error);

export const selectInfo = createSelector(selectCommonState, (state) => state.info);
