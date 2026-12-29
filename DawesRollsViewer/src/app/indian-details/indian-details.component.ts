import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { IndianDataService } from '../../service/indian-data-service';
import { AppService } from '../../service/app.service';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { Indian } from '../../model/indian';
import { ButtonModule } from 'primeng/button';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NgOptimizedImage } from '@angular/common';
import { DawesRollIndian } from '../../model/dawes-roll-indian';
import { CatawbaIndian } from '../../model/catawba-indian';
import { combineLatest, EMPTY, of, Observable } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

type Tribe = 'Cherokee' | 'Chickasaw' | 'Choctaw' | 'Creek' | 'Seminole';

@Component({
  selector: 'app-indian-details',
  standalone: true,
  imports: [
    TableModule,
    InputTextModule,
    CommonModule,
    ButtonModule,
    NgOptimizedImage
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './indian-details.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./indian-details.component.scss']
})
export class IndianDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly indianDataService = inject(IndianDataService);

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
        const tribeRelationship = queryParams.get('tribeRelationship')?.trim() ?? '';
        const id = idParam ? Number(idParam) : NaN;

        if (
          !Number.isFinite(id) ||
          id <= 0 ||
          !tribe ||
          !this.isTribe(tribe) ||
          !tribeRelationship
        ) {
          return of(null);
        }

        const request$ = this.tribeFetchers[tribe](id, tribeRelationship);
        if (!request$) {
          return of(null);
        }

        return request$.pipe(
          map((data) => this.parseResponse(data)),
          catchError((err) => {
            console.error('Failed to load Indian record:', err);
            return of(null);
          })
        );
      })
    );
  }

  private isTribe(value: string): value is Tribe {
    return value in this.tribeFetchers;
  }

  private parseResponse(
    data: DawesRollIndian | string | null | undefined
  ): DawesRollIndian | null {
    if (!data) {
      return null;
    }

    if (typeof data !== 'string') {
      return data;
    }

    try {
      return JSON.parse(data) as DawesRollIndian;
    } catch {
      return null;
    }
  }

  goBackToIndianGrid() {
    this.appService.setActiveIndex(0);
    this.router.navigateByUrl("/app-header/app-choctaw");
  }

  returnPercentage(bloodPercentage: string): string {
    if (bloodPercentage === "full") return "100%";
    return this.calculateBloodPercentage(bloodPercentage);
  }

  calculateBloodPercentage(bloodPercentage: string): string {
    const len = bloodPercentage.length;
    if (len === 3) return this.processThreeCharacterBloodPercentage(bloodPercentage);
    if (len === 4) return this.processFourCharacterBloodPercentage(bloodPercentage);
    return "";
  }

  processThreeCharacterBloodPercentage(bloodPercentage: string): string {
    const arr = bloodPercentage.split('');
    let result = parseInt(arr[0]) / parseInt(arr[2]);
    result *= 100;
    return Number.isNaN(result) ? "N/A" : `${result}%`;
  }

  processFourCharacterBloodPercentage(bloodPercentage: string): string {
    const arr = bloodPercentage.split('');
    const result = (parseInt(arr[0]) / parseInt(bloodPercentage.substring(2, 3))) * 100;
    return Number.isNaN(result) ? "N/A" : `${result}%`;
  }

  displayUrl(url?: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url || "");
  }

  displayImage(url?: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url || "");
  }
}