import { createAction, props } from '@ngrx/store';

import { Account } from '@/app/models/account.model';

export const fetchAccount = createAction(
  '[Account] Fetch Account',
  props<{ stockSymbol: string }>()
);

export const setUserId = createAction('[Account] Set UserId', props<{ userId: number }>());

export const setAccount = createAction('[Account] Set Account', props<{ account: Account }>());

export const validateOrder = createAction(
  '[Account] Validate Order',
  props<{ orderCount: number }>()
);

export const resetValidation = createAction('[Account] Reset Validation');

export const setValidation = createAction(
  '[Account] Set Validation',
  props<{ isValid: boolean }>()
);

export const sendOrder = createAction('[Account] Send Order', props<{ orderCount: number }>());

export const setOrderSuccessful = createAction(
  '[Account] Set Order Successful',
  props<{ account: Account }>()
);
