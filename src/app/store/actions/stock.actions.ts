import { Stock } from '@/app/models/stock.model';
import { createAction, props } from '@ngrx/store';

// Load Stock
export const fetchStock = createAction('[Stock] Fetch Stock', props<{ symbol: string }>());

export const setStock = createAction('[Stock] Set Stock', props<{ stock: Stock }>());
