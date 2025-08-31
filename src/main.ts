import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';  
import { routes } from './app/app.routes';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),  
    ...appConfig.providers
  ]
}).catch(err => console.error(err));
