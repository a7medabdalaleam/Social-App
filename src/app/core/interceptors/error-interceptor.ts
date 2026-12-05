import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const backendMessage = typeof err.error?.message === 'string' ? err.error.message : null;
      const message = backendMessage || 'Something went wrong!';

      toastr.error(message, 'Social App Error');

      return throwError(() => err);
    }),
  );
};
