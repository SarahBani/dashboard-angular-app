import { Component, inject, effect, computed } from '@angular/core';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';

import * as CommonSelectors from '../store/selectors/common.selectors';
import * as CommonActions from '../store/actions/common.actions';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  private readonly store = inject(Store);
  readonly error$ = this.store.select(CommonSelectors.selectError);
  readonly info$ = this.store.select(CommonSelectors.selectInfo);
  readonly error = toSignal(this.error$);
  readonly info = toSignal(this.info$);

  isShowing = computed(() => this.error() || this.info());

  dismiss(): void {
    this.store.dispatch(CommonActions.reset());
  }
}
