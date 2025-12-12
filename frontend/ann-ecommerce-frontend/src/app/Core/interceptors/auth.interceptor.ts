
import { HttpInterceptorFn } from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import { fetchAuthSession, getCurrentUser } from '@aws-amplify/auth';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isBackend = req.url.startsWith(environment.apiBaseUrl);

  if (!isBackend) {
    return next(req);
  }

  return from(getCurrentUser()).pipe(
    switchMap(() =>
      from(fetchAuthSession()).pipe(
        switchMap((session) => {
          const token = session.tokens?.idToken?.toString();

          const newReq = token
            ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
            : req;

          return next(newReq);
        })
      )
    )
  );
};
