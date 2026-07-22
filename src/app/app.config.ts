import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appRoutes } from './app.routes';
import { errorInterceptor } from '@common/interceptors/error.interceptor';
import { CalculationService } from '@core/services/calculation.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    CalculationService,
    provideHttpClient(withInterceptors([errorInterceptor])),
  ],
};
