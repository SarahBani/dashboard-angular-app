import { createAction, props } from '@ngrx/store';

export const reset = createAction('[Common] Reset State');

export const setInfo = createAction('[Common] Set Info', props<{ info: string }>());

export const setError = createAction('[Common] Set Error', props<{ error: string }>());
