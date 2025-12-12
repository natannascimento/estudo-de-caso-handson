import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { Amplify } from 'aws-amplify';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/Core/interceptors/auth.interceptor';
import { environment } from './environments/environment';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: environment.amplify.userPoolId,
      userPoolClientId: environment.amplify.userPoolClientId,
      loginWith: {
        email: true
      }
    }
  }
});


bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
});

