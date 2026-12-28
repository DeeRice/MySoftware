import { Routes } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { AllHeaderComponent } from './header/all-header/all-header.component';
import { AllComponent } from './header/all-header/all/all.component';
import { CatawbaRollHeaderComponent } from './header/catawba-roll-header/catawba-roll-header.component';
import { CatawbaComponent } from './header/catawba-roll-header/catawba/catawba.component';
import { DawesRollHeaderComponent } from './header/dawes-roll-header/dawes-roll-header.component';
import { CherokeeComponent } from './header/dawes-roll-header/cherokee/cherokee.component';
import { ChickasawComponent } from './header/dawes-roll-header/chickasaw/chickasaw.component';
import { ChoctawComponent } from './header/dawes-roll-header/choctaw/choctaw.component';
import { CreekComponent } from './header/dawes-roll-header/creek/creek.component';
import { SeminoleComponent } from './header/dawes-roll-header/seminole/seminole.component';
import { GuionMillerRollHeaderComponent } from './header/guion-miller-roll-header/guion-miller-roll-header.component';
import { GuionMillerCherokeeComponent } from './header/guion-miller-roll-header/guion-miller-cherokee/guion-miller-cherokee.component';
import { IndianDetailsComponent } from './indian-details/indian-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'app-header', pathMatch: 'full' },
  {
    path: 'app-header',
    component: HeaderComponent,
    children: [
      { path: '', redirectTo: 'app-all-header', pathMatch: 'full' },
      {
        path: 'app-all-header',
        component: AllHeaderComponent,
        children: [
          { path: '', redirectTo: 'app-all', pathMatch: 'full' },
          { path: 'app-all', component: AllComponent },
        ],
      },
      {
        path: 'app-catawba-roll-header',
        component: CatawbaRollHeaderComponent,
        children: [
          { path: '', redirectTo: 'app-catawba', pathMatch: 'full' },
          { path: 'app-catawba', component: CatawbaComponent },
        ],
      },
      {
        path: 'app-dawes-roll-header',
        component: DawesRollHeaderComponent,
        children: [
          { path: '', redirectTo: 'app-cherokee', pathMatch: 'full' },
          { path: 'app-cherokee', component: CherokeeComponent },
          { path: 'app-chickasaw', component: ChickasawComponent },
          { path: 'app-choctaw', component: ChoctawComponent },
          { path: 'app-creek', component: CreekComponent },
          { path: 'app-seminole', component: SeminoleComponent },
        ],
      },
      {
        path: 'app-guion-miller-roll-header',
        component: GuionMillerRollHeaderComponent,
        children: [
          { path: '', redirectTo: 'app-guion-miller-cherokee', pathMatch: 'full' },
          { path: 'app-guion-miller-cherokee', component: GuionMillerCherokeeComponent },
        ],
      },
    ],
  },
  { path: 'app-indian-details', component: IndianDetailsComponent },
  { path: 'app-indian-details/:id', component: IndianDetailsComponent },
  { path: '**', redirectTo: 'app-header' },
];