import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { DawesRollIndian } from '../model/dawes-roll-indian';
import { Indian } from '../model/indian';
import { CatawbaIndian } from '../model/catawba-indian';
import { GuionMillerIndian } from '../model/guion-miller-indian';

@Injectable({
  providedIn: 'root'
})
export class IndianDataService {
  isDebug = isDevMode();
  // public baseUrl ="";
  public baseUrl = 'https://localhost:7103/DawesRollViewer'; // development url
  // public baseUrl ="https://mysoftware-production.up.railway.app/DawesRollViewer"; // production url
  public getAllIndiansURL = 'GetAllIndians';
  public getAllGuionMillerIndiansURL = 'GetAllGuionMillerIndians';
  public getAllCherokeeIndiansURL = 'GetAllCherokeeIndians';
  public getAllChickasawIndiansURL = 'GetAllChickasawIndians';
  public getAllChoctawIndiansURL = 'GetAllChoctawIndians';
  public getAllCreekIndiansURL = 'GetAllCreekIndians';
  public getAllSeminoleIndiansURL = 'GetAllSeminoleIndians';
  public getAllCatawbaIndiansURL = 'GetAllCatawbaIndians';
  public getCherokeeIndianByIDUrl = 'GetCherokeeIndianByID';
  public getChoctawIndianByIDUrl = 'GetChoctawIndianByID';
  public getChickasawIndianByIDUrl = 'GetChickasawIndianByID';
  public getCreekIndianByIDUrl = 'GetCreekIndianByID';
  public getSeminoleIndianByIDUrl = 'GetSeminoleIndianByID';
  public getCatawbaIndianByIDUrl = 'GetCatawbaIndianByID';
  public getIndianByIDUrl = 'GetIndianByID';
  public getGuionMillerIndianByIDUrl = 'GetGuionMillerIndianByID';

  public _httpClient?: HttpClient;
  constructor(private httpClient: HttpClient) {
    this._httpClient = httpClient;
  }

  private getJsonHeaders(): HttpHeaders {
    return new HttpHeaders()
      .set('Content-Type', 'application/json; charset=utf-8')
      .set('Accept', 'application/json');
  }

  getGuionMillerIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<GuionMillerIndian> | undefined {
    const obj = new GuionMillerIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<GuionMillerIndian>(
        `${this.baseUrl}/${this.getGuionMillerIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<GuionMillerIndian>('getGuionMillerIndianByID', obj, errorMessage)),
        map((response: GuionMillerIndian) => response)
      );
  }

  getIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<Indian> | undefined {
    const obj = new Indian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<Indian>(
        `${this.baseUrl}/${this.getIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<Indian>('getIndianByID', obj, errorMessage)),
        map((response: Indian) => response)
      );
  }

  getCatawbaIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<CatawbaIndian> | undefined {
    const obj = new CatawbaIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<CatawbaIndian>(
        `${this.baseUrl}/${this.getCatawbaIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<CatawbaIndian>('getCatawbaIndianByID', obj, errorMessage)),
        map((response: CatawbaIndian) => response)
      );
  }

  getCherokeeIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<DawesRollIndian> | undefined {
    const obj = new DawesRollIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<DawesRollIndian>(
        `${this.baseUrl}/${this.getCherokeeIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<DawesRollIndian>('getCherokeeIndianByID', obj, errorMessage)),
        map((response: DawesRollIndian) => response)
      );
  }

  getChoctawIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<DawesRollIndian> | undefined {
    const obj = new DawesRollIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<DawesRollIndian>(
        `${this.baseUrl}/${this.getChoctawIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<DawesRollIndian>('getChoctawIndianByID', obj, errorMessage)),
        map((response: DawesRollIndian) => response)
      );
  }

  getChickasawIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<DawesRollIndian> | undefined {
    const obj = new DawesRollIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<DawesRollIndian>(
        `${this.baseUrl}/${this.getChickasawIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<DawesRollIndian>('getChickasawIndianByID', obj, errorMessage)),
        map((response: DawesRollIndian) => response)
      );
  }

  getCreekIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<DawesRollIndian> | undefined {
    const obj = new DawesRollIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<DawesRollIndian>(
        `${this.baseUrl}/${this.getCreekIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<DawesRollIndian>('getCreekIndianByID', obj, errorMessage)),
        map((response: DawesRollIndian) => response)
      );
  }

  getSeminoleIndianByID(
    indianID: number,
    tribeRelationship: string,
    errorMessage?: string
  ): Observable<DawesRollIndian> | undefined {
    const obj = new DawesRollIndian();
    const encodedRelationship = encodeURIComponent(tribeRelationship);
    return this._httpClient
      ?.get<DawesRollIndian>(
        `${this.baseUrl}/${this.getSeminoleIndianByIDUrl}/${indianID}/${encodedRelationship}`,
        { headers: this.getJsonHeaders() }
      )
      .pipe(
        catchError(this.handleError<DawesRollIndian>('getSeminoleIndianByID', obj, errorMessage)),
        map((response: DawesRollIndian) => response)
      );
  }

  getAllGuionMillerIndians(errorMessage?: string): Observable<GuionMillerIndian[]> | undefined {
    return this._httpClient
      ?.get<GuionMillerIndian[]>(`${this.baseUrl}/${this.getAllGuionMillerIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<GuionMillerIndian[]>('getAllGuionMillerIndians', [], errorMessage)),
        map((response: GuionMillerIndian[]) => response)
      );
  }

  getAllIndians(errorMessage?: string): Observable<Indian[]> | undefined {
    return this._httpClient
      ?.get<Indian[]>(`${this.baseUrl}/${this.getAllIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<Indian[]>('getAllIndians', [], errorMessage)),
        map((response: Indian[]) => response)
      );
  }

  getAllCherokeeIndians(errorMessage?: string): Observable<DawesRollIndian[]> | undefined {
    return this._httpClient
      ?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllCherokeeIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<DawesRollIndian[]>('getAllCherokeeIndians', [], errorMessage)),
        map((response: DawesRollIndian[]) => response)
      );
  }

  getAllChickasawIndians(errorMessage?: string): Observable<DawesRollIndian[]> | undefined {
    return this._httpClient
      ?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllChickasawIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<DawesRollIndian[]>('getAllChickasawIndians', [], errorMessage)),
        map((response: DawesRollIndian[]) => response)
      );
  }

  getAllChoctawIndians(errorMessage?: string): Observable<DawesRollIndian[]> | undefined {
    return this._httpClient
      ?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllChoctawIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<DawesRollIndian[]>('getAllChoctawIndians', [], errorMessage)),
        map((response: DawesRollIndian[]) => response)
      );
  }

  getAllCreekIndians(errorMessage?: string): Observable<DawesRollIndian[]> | undefined {
    return this._httpClient
      ?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllCreekIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<DawesRollIndian[]>('getAllCreekIndians', [], errorMessage)),
        map((response: DawesRollIndian[]) => response)
      );
  }

  getAllSeminoleIndians(errorMessage?: string): Observable<DawesRollIndian[]> | undefined {
    return this._httpClient
      ?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllSeminoleIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<DawesRollIndian[]>('getAllSeminoleIndians', [], errorMessage)),
        map((response: DawesRollIndian[]) => response)
      );
  }

  getAllCatawbaIndians(errorMessage?: string): Observable<CatawbaIndian[]> | undefined {
    return this._httpClient
      ?.get<CatawbaIndian[]>(`${this.baseUrl}/${this.getAllCatawbaIndiansURL}`, {
        headers: this.getJsonHeaders(),
        responseType: 'json'
      })
      .pipe(
        catchError(this.handleError<CatawbaIndian[]>('getAllCatawbaIndians', [], errorMessage)),
        map((response: CatawbaIndian[]) => response)
      );
  }

  private handleError<T>(operation = 'operation', result?: T, errorMessage?: string) {
    return (error: any): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      errorMessage = error; // log to console instead

      // TODO: better job of transforming error for user consumption
      console.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }
}