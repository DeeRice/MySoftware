import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HeaderComponent } from './header/header.component';
import { AllComponent } from './header/all-header/all/all.component';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DatePickerModule } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { CherokeeComponent } from './header/dawes-roll-header/cherokee/cherokee.component';
import { ChickasawComponent } from './header/dawes-roll-header/chickasaw/chickasaw.component';
import { ChoctawComponent } from './header/dawes-roll-header/choctaw/choctaw.component';
import { CreekComponent } from './header/dawes-roll-header/creek/creek.component';
import { SeminoleComponent } from './header/dawes-roll-header/seminole/seminole.component';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, HeaderComponent, AllComponent, RouterModule, NgOptimizedImage,
        AllComponent, CherokeeComponent, ChickasawComponent, ChoctawComponent, CreekComponent, SeminoleComponent, ButtonModule],
    providers: [NgbModal, /* AppService */ RouterModule, RouterOutlet, CommonModule, RouterLink,
        RouterLinkActive, FormsModule, BrowserAnimationsModule, TableModule, DatePickerModule, RouterModule, ButtonModule],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'dawesrollsviewer';
  public _httpClient?: HttpClient;
 // public _appSerive: AppService
  constructor(public modalService: NgbModal, //public appService: AppService,
  httpClient: HttpClient) {

    this._httpClient = this._httpClient;
    //this._appSerive = appService;
  }
}
