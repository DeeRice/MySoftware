import {
  AfterViewInit,
  DestroyRef,
  inject,
  OnInit,
  Component,
  ViewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import { ExportCSVOptions, Table, TableLazyLoadEvent, TableModule, TablePageEvent } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmationService, MessageService, MenuItem } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { Indian } from '../../../../model/indian';
import { AppService } from '../../../../service/app.service';
import { IndianDataService } from '../../../../service/indian-data-service';
import { RouterLink, Router, RouterLinkActive } from '@angular/router';
import { ContextMenuModule } from 'primeng/contextmenu';
import { ExcelDataService } from '../../../../service/excel-data.service';
import {
  Observable,
  catchError,
  distinctUntilChanged,
  filter,
  finalize,
  map,
  of,
  shareReplay,
  tap
} from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-all',
  standalone: true,
  imports: [
    TableModule,
    InputTextModule,
    CommonModule,
    ContextMenuModule,
    RouterLink,
    RouterLinkActive,
    DialogModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  providers: [IndianDataService, MessageService, ConfirmationService, ExcelDataService],
  templateUrl: './all.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./all.component.scss']
})
export class AllComponent implements OnInit, AfterViewInit {
  public indian?: Indian;
  public listofIndians$?: Observable<Indian[]>;
  public isLoading = false;
  public hasError = false;
  public _appService?: AppService;
  public _indianDataService?: IndianDataService;
  public _confirmationService?: ConfirmationService;
  public messageHeader?: string;
  public _messageService?: MessageService;
  lastTableLazyLoadEvent!: TableLazyLoadEvent;
  public _router: any;
  public _routerLink: any;
  public textInput = '';
  public filterInput = '';
  first = 0;
  rows = 5;
  public isStricken: Boolean = true;
  contextMenuItems: MenuItem[] | undefined;
  options?: ExportCSVOptions = {
    allValues: true
  };
  private destroyRef = inject(DestroyRef);
  private pendingFilter?: { input: string; selector: string };

  private _allTable?: Table;
  @ViewChild('all')
  set allTable(table: Table | undefined) {
    this._allTable = table;
    if (table && this.pendingFilter) {
      this.applyGlobalFilter(this.pendingFilter.input, this.pendingFilter.selector);
      this.pendingFilter = undefined;
    }
  }
  get allTable(): Table | undefined {
    return this._allTable;
  }

  constructor(
    private router: Router,
    appService?: AppService,
    indianDataService?: IndianDataService,
    messageService?: MessageService,
    confirmationService?: ConfirmationService
  ) {
    this._appService = appService;
    this._indianDataService = indianDataService;
    this._messageService = messageService;
    this._confirmationService = confirmationService;
    this._router = router;
  }

  ngAfterViewInit(): void {
    this._appService?.allInputBehaviorSubject
      .pipe(
        filter((x): x is object[] => Array.isArray(x) && x.length >= 2),
        distinctUntilChanged((prev, curr) => prev[0] === curr[0] && prev[1] === curr[1]),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((x) => {
        const input = (x[0] as unknown as string) ?? '';
        const selector = (x[1] as unknown as string) ?? 'contains';
        this.applyGlobalFilter(input, selector);
      });
  }

  private applyGlobalFilter(input: string, selector: string): void {
    if (!this.allTable) {
      this.pendingFilter = { input, selector };
      return;
    }

    const trimmed = input.trim();
    const matchMode = selector && selector !== 'all' ? selector : 'contains';

    if (trimmed.length === 0) {
      this.allTable.filterGlobal('', matchMode);
    } else {
      this.allTable.filterGlobal(trimmed, matchMode);
    }
  }

  getRowClass(lastName: string) {
    if (lastName === 'Stricken from roll') {
      return 'redtext';
    } else {
      return '';
    }
  }

  pageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  returnPercentage(bloodPercentage: string): string {
    if (bloodPercentage == 'full') {
      return '100%';
    } else {
      return this.calculateBloodPercentage(bloodPercentage);
    }
  }

  calculateBloodPercentage(bloodPercentage: string): string {
    const numberOfCharacters = bloodPercentage.length;
    switch (numberOfCharacters) {
      case 3:
        return this.processThreeCharacterBloodPercentage(bloodPercentage);
      case 4:
        return this.processFourCharacterBloodPercentage(bloodPercentage);
      default:
        return '';
    }
  }

  processThreeCharacterBloodPercentage(bloodPercentage: string): string {
    const bloodpercentAsCharacterArray = bloodPercentage.split('');
    let result = parseInt(bloodpercentAsCharacterArray[0]) / parseInt(bloodpercentAsCharacterArray[2]);
    result = result * 100;
    if (Number.isNaN(result)) {
      return 'N/A';
    } else {
      return `${result.toString()}%`;
    }
  }

  processFourCharacterBloodPercentage(bloodPercentage: string): string {
    const bloodpercentAsCharacterArray = bloodPercentage.split('');
    const argOne = parseInt(bloodpercentAsCharacterArray[0]);
    const argTwo = parseInt(bloodPercentage.substring(2, 3).toString());
    const result = argOne / argTwo;
    const pct = result * 100;
    if (Number.isNaN(pct)) {
      return 'N/A';
    } else {
      return `${pct.toString()}%`;
    }
  }

  private normalizeIndians(data: Indian[] | string | null | undefined): Indian[] {
    if (Array.isArray(data)) return data;
    if (typeof data === 'string') return JSON.parse(data) as Indian[];
    return [];
  }

  ngOnInit(): void {
    this.contextMenuItems = [
      {
        label: 'CopyToExcel',
        icon: 'pi pi-copy',
        command: () => {
          this.allTable?.exportCSV(this.options);
        }
      }
    ];

    this.loadAllIndians();
  }

  public loadAllIndians(): void {
    this.isLoading = true;
    this.hasError = false;

    const source$ = this._indianDataService?.getAllIndians();
    if (!source$) {
      this.isLoading = false;
      this.hasError = true;
      this.listofIndians$ = of([]);
      this._messageService?.add({
        severity: 'error',
        summary: 'Service Unavailable',
        detail: 'Could not initialize the All records request.'
      });
      return;
    }

    this.listofIndians$ = source$.pipe(
      map((data) => this.normalizeIndians(data as Indian[] | string)),
      tap((rows) => {
        if (rows.length === 0) {
          this._messageService?.add({
            severity: 'warn',
            summary: 'No Records',
            detail: 'The API returned 0 records.'
          });
        }
      }),
      catchError((err) => {
        console.error('Failed to load All Indians:', err);
        this.hasError = true;
        this._messageService?.add({
          severity: 'error',
          summary: 'API Failed',
          detail: 'Unable to load records. Please try again.'
        });
        return of([]);
      }),
      finalize(() => {
        this.isLoading = false;
      }),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }

  onMyPage(event: TablePageEvent) {
    this.first = event.first;
    this.rows = event.rows;
  }

  public async refreshDataGrid(event: TableLazyLoadEvent) {
    this.lastTableLazyLoadEvent = event;
    this.loadAllIndians();
  }
 
  goToDetailPage(id: string, tribe: string, tribeRelationship: string) {
    this.router.navigate(['/app-indian-details', id], {
      queryParams: { tribeRelationship, tribe }
    });
  }
}