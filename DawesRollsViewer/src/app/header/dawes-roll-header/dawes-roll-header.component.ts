import { ChangeDetectorRef, Component, ChangeDetectionStrategy, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { IndianDataService } from '../../../service/indian-data-service';
import { AppService } from '../../../service/app.service';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { filter, Subscription } from 'rxjs';

const ROUTE_TO_TAB_INDEX: Record<string, number> = {
  choctaw: 0,
  chickasaw: 1,
  cherokee: 2,
  creek: 3,
  seminole: 4,
}

@Component({
  selector: 'app-dawes-roll-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    TabsModule,
    TableModule,
    RouterOutlet
  ],
    providers: [
    MessageService,
    ConfirmationService,
    NgbModal
  ],
  templateUrl: './dawes-roll-header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./dawes-roll-header.component.scss'],
})
export class DawesRollHeaderComponent implements OnInit, OnDestroy {
  public activeIndex = 0;
    isHidden = false;
    public searchInput = '';
    private routerSub?: Subscription;
  
    constructor(
      private activatedRoute: ActivatedRoute,
      public appService: AppService,
      private messageService: MessageService,
      private router: Router,
      private indianDataService: IndianDataService,
      private cd: ChangeDetectorRef
    ) {}
  
    ngOnInit() {
      this.syncTabWithUrl(this.router.url);
  
      this.routerSub = this.router.events
        .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
        .subscribe((event) => {
          this.syncTabWithUrl(event.urlAfterRedirects);
        });
    }
  
    ngOnDestroy() {
      this.routerSub?.unsubscribe();
    }
  
    navigate(route: string, index: number) {
      this.activeIndex = index;
      this.appService.activeIndex.next(index);
      this.router.navigate(['./', route], {
        relativeTo: this.activatedRoute
      });
    }
  
    private syncTabWithUrl(url: string) {
      const cleanPath = url.split('?')[0].split('#')[0].toLowerCase();
      const matchedKey = Object.keys(ROUTE_TO_TAB_INDEX).find((key) =>
        cleanPath.endsWith(`/${key}`) || cleanPath === key
      );
  
      if (matchedKey !== undefined) {
        const index = ROUTE_TO_TAB_INDEX[matchedKey];
        this.activeIndex = index;
        this.appService.activeIndex.next(index);
        this.cd.markForCheck();
      }
    }
  
    public filterGlobal(searchInput: string, filterText: string, tabIndex: number) {
      var url = window.location.href; 
      switch (true) {
        case url.includes('/products'):
          this.appService.getFilterInputFromChoctawSearch(searchInput, filterText);
          break;
        case url.includes('/products'):
          this.appService.getFilterInputFromChickasawSearch(searchInput, filterText);
          break;
        case url.includes('/products'):
          this.appService.getFilterInputFromCherokeeSearch(searchInput, filterText);
          break;
        case url.includes('/products'):
          this.appService.getFilterInputFromCreekSearch(searchInput, filterText);
          break;
        case url.includes('/products'):
          this.appService.getFilterInputFromSeminoleSearch(searchInput, filterText);
          break;
        default:
          break;
      }
    }
}


