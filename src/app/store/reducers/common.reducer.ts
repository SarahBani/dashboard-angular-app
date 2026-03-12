import { createReducer, on } from '@ngrx/store';

import * as actions from '../actions/common.actions';

export interface CommonState {
  info: string | null;
  error: string | null;
}

export const initialState: CommonState = {
  info: null,
  error: null,
};

export const commonReducer = createReducer(
  initialState,

  on(actions.reset, () => ({
    ...initialState,
  })),
  on(actions.setInfo, (state, { info }) => ({
    ...state,
    info,
  })),
  on(actions.setError, (state, { error }) => ({
    ...state,
    error,
  }))
);
