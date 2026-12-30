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
import { DawesRollIndian } from '../../../../model/dawes-roll-indian';
import { AppService } from '../../../../service/app.service';
import { IndianDataService } from '../../../../service/indian-data-service';
import { RouterLink, Router, RouterLinkActive } from '@angular/router';
import { ContextMenuModule } from 'primeng/contextmenu';
import { ExcelDataService } from '../../../../service/excel-data.service';
import { Observable, catchError, distinctUntilChanged, filter, finalize, map, of, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-chickasaw',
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
  templateUrl: './chickasaw.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./chickasaw.component.scss']
})
export class ChickasawComponent implements OnInit, AfterViewInit {
  public indian?: DawesRollIndian;
  public listofIndians$?: Observable<DawesRollIndian[]>;
  public isLoading = false;
  public hasError = false;
  public _appService?: AppService;
  public _indianDataService?: IndianDataService;
  public _confirmationService?: ConfirmationService;
  public messageHeader?: string;
  public _messageService?: MessageService;
  public _excelDataService?: ExcelDataService;
  lastTableLazyLoadEvent!: TableLazyLoadEvent;
  public _router: any;
  public _routerLink: any;
  public textInput = '';
  public filterInput = '';
  private destroyRef = inject(DestroyRef);
  private pendingFilter?: { input: string; selector: string };
  first = 0;
  rows = 5;
  public isStricken: Boolean = true;
  contextMenuItems: MenuItem[] | undefined;
  options?: ExportCSVOptions = {
    allValues: true
  };

  private _chickasawTable?: Table;
  @ViewChild('chickasaw')
  set chickasawTable(table: Table | undefined) {
    this._chickasawTable = table;
    if (table && this.pendingFilter) {
      this.applyGlobalFilter(this.pendingFilter.input, this.pendingFilter.selector);
      this.pendingFilter = undefined;
    }
  }
  get chickasawTable(): Table | undefined {
    return this._chickasawTable;
  }

  constructor(
    private router: Router,
    appService?: AppService,
    indianDataService?: IndianDataService,
    messageService?: MessageService,
    confirmationService?: ConfirmationService,
    excelDataService?: ExcelDataService
  ) {
    this._appService = appService;
    this._indianDataService = indianDataService;
    this._messageService = messageService;
    this._confirmationService = confirmationService;
    this._router = router;
    this._excelDataService = excelDataService;
  }

  ngAfterViewInit(): void {
    this._appService?.chickasawInputBehaviorSubject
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
    if (!this.chickasawTable) {
      this.pendingFilter = { input, selector };
      return;
    }

    if (input.trim().length === 0) {
      this.chickasawTable.clear();
    } else {
      this.chickasawTable.filterGlobal(input, selector);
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
    const numberOfCharacters = bloodPercentage?.length ?? 0;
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

  ngOnInit(): void {
    this.contextMenuItems = [
      {
        label: 'CopyToExcel',
        icon: 'pi pi-copy',
        command: () => {
          this.chickasawTable?.exportCSV(this.options);
        }
      }
    ];

    this.loadChickasawIndians();
  }

  public loadChickasawIndians(): void {
    this.isLoading = true;
    this.hasError = false;

    const source$ = this._indianDataService?.getAllChickasawIndians();
    if (!source$) {
      this.isLoading = false;
      this.hasError = true;
      this.listofIndians$ = of([]);
      this._messageService?.add({
        severity: 'error',
        summary: 'Service Unavailable',
        detail: 'Could not initialize the Chickasaw data request.'
      });
      return;
    }

    this.listofIndians$= source$.pipe(
      map((data: DawesRollIndian[] | string) => {
        if (Array.isArray(data)) return data as DawesRollIndian[];
        if (typeof data === 'string') return JSON.parse(data) as DawesRollIndian[];
        return [];
      }),
      tap((rows) => {
        if (rows.length === 0) {
          this._messageService?.add({
            severity: 'warn',
            summary: 'No Records',
            detail: 'The API returned 0 Chickasaw records.'
          });
        }
      }),
      catchError((err) => {
        console.error('Failed to load Chickasaw Indians:', err);
        this.hasError = true;
        this._messageService?.add({
          severity: 'error',
          summary: 'API Failed',
          detail: 'Unable to load Chickasaw records. Please try again.'
        });
        return of([]);
      }),
      finalize(() => {
        this.isLoading = false;
      })
    );
  }

  onMyPage(event: TablePageEvent) {
    this.first = event.first;
    this.rows = event.rows;
  }

  public async refreshDataGrid(event: TableLazyLoadEvent) {
    this.lastTableLazyLoadEvent = event;
    this.loadChickasawIndians();
  }

  confirm(messageToShow: string) {
    this._confirmationService?.confirm({
      header: this.messageHeader,
      message: messageToShow,
      accept: () => {}
    });
  }

  setMessageHeader(header: string) {
    switch (header) {
      case 'NotSet':
        this.messageHeader = '';
        break;
      case 'FollowUpWithEmail':
        this.messageHeader = 'Follow Up With Email Today!';
        break;
      case 'FollowUpWithPhoneCall':
        this.messageHeader = 'Follow Up With Phone Call Today!';
        break;
      case 'InterviewIsScheduled':
        this.messageHeader = 'You Have An Interview Today!';
        break;
      default:
        break;
    }
  }

  goToDetailPage(id: string, tribe: string, tribeRelationship: string) {
    this.router.navigate(['/app-indian-details', id], {
      queryParams: { tribeRelationship, tribe }
    });
  }
}