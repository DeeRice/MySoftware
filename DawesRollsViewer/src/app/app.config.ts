import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withJsonpSupport, withXhr } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClient(withXhr(), withJsonpSupport()),
    provideAnimations(), providePrimeNG({
      theme: {
          preset: Aura
      },
      license: 'eyJpZCI6IjE3OTVmZWExLWNmYjEtNGI1NC05OTRkLWNiMDkzM2RkN2MxYSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTgzMDMyOTQsImV4cCI6MTgyOTgzOTI5NH0.C7M2KYLzWSoW4GKlIrx0lPXK-wuCB_0AAbQjaKgG0ghu-vAGt7J6Y48fOMrPNF9sZ7BnXu9BRPETcG9PZEgdDQ'
  })
  ]
};
