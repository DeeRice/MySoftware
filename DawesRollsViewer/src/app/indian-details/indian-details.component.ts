import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { IndianDataService } from '../../service/indian-data-service';
import { AppService } from '../../service/app.service';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DawesRollIndian } from '../../model/dawes-roll-indian';
import { combineLatest, of, Observable } from 'rxjs';
import { catchError, finalize, map, switchMap, tap } from 'rxjs/operators';

type Tribe = 'Cherokee' | 'Chickasaw' | 'Choctaw' | 'Creek' | 'Seminole';

@Component({
  selector: 'app-indian-details',
  standalone: true,
  imports: [
    TableModule,
    InputTextModule,
    CommonModule,
    ButtonModule,
    DialogModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './indian-details.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./indian-details.component.scss']
})
export class IndianDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly indianDataService = inject(IndianDataService);

  indianViewModel: DawesRollIndian = new DawesRollIndian();
  public isLoading = false;
  public hasError = false;

  private readonly tribeFetchers: Record<
    Tribe,
    (id: number, tribeRelationship: string) => Observable<DawesRollIndian> | undefined
  > = {
    Cherokee: (id, tribeRelationship) =>
      this.indianDataService.getCherokeeIndianByID(id, tribeRelationship),
    Chickasaw: (id, tribeRelationship) =>
      this.indianDataService.getChickasawIndianByID(id, tribeRelationship),
    Choctaw: (id, tribeRelationship) =>
      this.indianDataService.getChoctawIndianByID(id, tribeRelationship),
    Creek: (id, tribeRelationship) =>
      this.indianDataService.getCreekIndianByID(id, tribeRelationship),
    Seminole: (id, tribeRelationship) =>
      this.indianDataService.getSeminoleIndianByID(id, tribeRelationship),
  };

  indian$!: Observable<DawesRollIndian | null>;

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router,
    private appService: AppService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.indian$ = combineLatest([
      this.activatedRoute.paramMap,
      this.activatedRoute.queryParamMap,
    ]).pipe(
      switchMap(([params, queryParams]) => {
        const idParam = params.get('id');
        const tribe = queryParams.get('tribe') as Tribe | null;
        const tribeRelationship = queryParams.get('tribeRelationship') ?? '';
        const id = idParam ? Number(idParam) : NaN;

        this.hasError = false;

        if (
          !Number.isFinite(id) ||
          id <= 0 ||
          !tribe ||
          !this.isTribe(tribe) ||
          !tribeRelationship
        ) {
          this.isLoading = false;
          this.hasError = true;
          this.messageService.add({
            severity: 'warn',
            summary: 'Invalid Parameters',
            detail: 'Missing or invalid record ID, tribe, or relationship.'
          });
          return of(null);
        }

        const request$ = this.tribeFetchers[tribe](id, tribeRelationship);
        if (!request$) {
          this.isLoading = false;
          this.hasError = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Service Unavailable',
            detail: `Could not initialize request for ${tribe}.`
          });
          return of(null);
        }

        this.isLoading = true;

        return request$.pipe(
          map((data) => this.parseResponse(data)),
          tap((person) => {
            if (!person) {
              this.messageService.add({
                severity: 'warn',
                summary: 'Not Found',
                detail: 'No matching record was returned by the API.'
              });
            }
          }),
          catchError((err) => {
            console.error('Failed to load Indian record:', err);
            this.hasError = true;
            this.messageService.add({
              severity: 'error',
              summary: 'API Failed',
              detail: 'Unable to load record details. Please try again.'
            });
            return of(null);
          }),
          finalize(() => {
            this.isLoading = false;
          })
        );
      })
    );
  }

  private isTribe(value: string): value is Tribe {
    return value in this.tribeFetchers;
  }

  private parseResponse(
    data: Record<string, any> | string | null | undefined
  ): DawesRollIndian | null {
    if (!data) {
      return null;
    }

    let parsed: Record<string, any>;
    if (typeof data === 'string') {
      try {
        parsed = JSON.parse(data);
      } catch {
        return null;
      }
    } else {
      parsed = data;
    }

    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    const normalized = {
      ID: parsed['ID'] ?? parsed['id'] ?? '',
      Page: parsed['Page'] ?? parsed['page'] ?? '',
      Tribe: parsed['Tribe'] ?? parsed['tribe'] ?? '',
      LastName: parsed['LastName'] ?? parsed['lastName'] ?? '',
      FirstName: parsed['FirstName'] ?? parsed['firstName'] ?? '',
      MiddleName: parsed['MiddleName'] ?? parsed['middleName'] ?? '',
      Suffix: parsed['Suffix'] ?? parsed['suffix'] ?? '',
      Age: parsed['Age'] ?? parsed['age'] ?? '',
      Year: parsed['Year'] ?? parsed['year'] ?? '',
      Sex: parsed['Sex'] ?? parsed['sex'] ?? '',
      Blood: parsed['Blood'] ?? parsed['blood'] ?? '',
      Relationship: parsed['Relationship'] ?? parsed['relationship'] ?? '',
      RollNum: parsed['RollNum'] ?? parsed['rollNum'] ?? '',
      Source: parsed['Source'] ?? parsed['source'] ?? '',
      Decision: parsed['Decision'] ?? parsed['decision'] ?? '',
      CardLink: parsed['CardLink'] ?? parsed['cardLink'] ?? '',
      CardImageLink: parsed['CardImageLink'] ?? parsed['cardImageLink'] ?? '',
      DocketLink: parsed['DocketLink'] ?? parsed['docketLink'] ?? '',
      DocketImageLink: parsed['DocketImageLink'] ?? parsed['docketImageLink'] ?? '',
      TribeRelationship: parsed['TribeRelationship'] ?? parsed['tribeRelationship'] ?? ''
    } as DawesRollIndian;

    this.indianViewModel = normalized;
    return normalized;
  }

  goBackToIndianGrid() {
    this.appService.setActiveIndex(0);
    this.router.navigateByUrl('/app-header/app-choctaw');
  }

  returnPercentage(bloodPercentage?: string | null): string {
    if (!bloodPercentage) return '';
    if (bloodPercentage === 'full') return '100%';
    return this.calculateBloodPercentage(bloodPercentage);
  }

  calculateBloodPercentage(bloodPercentage: string): string {
    const len = bloodPercentage.length;
    if (len === 3) return this.processThreeCharacterBloodPercentage(bloodPercentage);
    if (len === 4) return this.processFourCharacterBloodPercentage(bloodPercentage);
    return '';
  }

  processThreeCharacterBloodPercentage(bloodPercentage: string): string {
    const arr = bloodPercentage.split('');
    let result = parseInt(arr[0], 10) / parseInt(arr[2], 10);
    result *= 100;
    return Number.isNaN(result) ? 'N/A' : `${result}%`;
  }

  processFourCharacterBloodPercentage(bloodPercentage: string): string {
    const result =
      (parseInt(bloodPercentage[0], 10) / parseInt(bloodPercentage.substring(2, 3), 10)) * 100;
    return Number.isNaN(result) ? 'N/A' : `${result}%`;
  }

  displayUrl(url?: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url || '');
  }

  displayImage(url?: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url || '');
  }
}