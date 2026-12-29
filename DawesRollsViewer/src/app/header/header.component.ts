import { ChangeDetectorRef, Component, ChangeDetectionStrategy, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { IndianDataService } from '../../service/indian-data-service';
import { AppService } from '../../service/app.service';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { filter, Subscription } from 'rxjs';

const ROUTE_TO_TAB_INDEX: Record<string, number> = {
  all: 0,
  catawbaheader: 1,
  dawesheader: 2,
  guionmillerheader: 3
};

@Component({
  selector: 'app-header',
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
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  activeIndex = 0;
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

onTabChange(newValue: string | number) {
    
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

  public filterGlobal(searchInput: string, filterText: string) {
    var url = window.location.href; 
    switch (true) {
      case url.includes('/app-all'):
        this.appService.getFilterInputFromAllSearch(searchInput, filterText);
        break;
      case url.includes('/app-choctaw'):
        this.appService.getFilterInputFromChoctawSearch(searchInput, filterText);
        break;
      case url.includes('/app-chickasaw'):
        this.appService.getFilterInputFromChickasawSearch(searchInput, filterText);
        break;
      case url.includes('/app-cherokee'):
        this.appService.getFilterInputFromCherokeeSearch(searchInput, filterText);
        break;
      case url.includes('/app-creek'):
        this.appService.getFilterInputFromCreekSearch(searchInput, filterText);
        break;
      case url.includes('/app-seminole'):
        this.appService.getFilterInputFromSeminoleSearch(searchInput, filterText);
        break;
      case url.includes('/app-catawba'):
          this.appService.getFilterInputFromCatawbaSearch(searchInput, filterText);
          break;
      case url.includes('/app-guion-miller-cherokee'):
            this.appService.getFilterInputFromGuionMillerSearch(searchInput, filterText);
            break;
      default:
        break;
    }
  }
}