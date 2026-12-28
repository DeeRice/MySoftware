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
 // public baseUrl ="https://localhost:7103/DawesRollViewer";  // development url
  public baseUrl ="https://mysoftware-production.up.railway.app/DawesRollViewer"; // production url
  public getAllIndiansURL ="GetAllIndians";
  public getAllGuionMillerIndiansURL ="GetAllGuionMillerIndians";
  public getAllCherokeeIndiansURL ="GetAllCherokeeIndians";
  public getAllChickasawIndiansURL ="GetAllChickasawIndians";
  public getAllChoctawIndiansURL ="GetAllChoctawIndians";
  public getAllCreekIndiansURL ="GetAllCreekIndians";
  public getAllSeminoleIndiansURL ="GetAllSeminoleIndians";
  public getAllCatawbaIndiansURL ="GetAllCatawbaIndians";
  public getCherokeeIndianByIDUrl ="GetCherokeeIndianByID";
  public getChoctawIndianByIDUrl ="GetChoctawIndianByID";
  public getChickasawIndianByIDUrl ="GetChickasawIndianByID";
  public getCreekIndianByIDUrl ="GetCreekIndianByID";
  public getSeminoleIndianByIDUrl ="GetSeminoleIndianByID";
  public getCatawbaIndianByIDUrl ="GetCatawbaIndianByID";
  public getIndianByIDUrl ="GetIndianByID";
  public getGuionMillerIndianByIDUrl ="GetGuionMillerIndianByID";
  public _httpClient?: HttpClient;
  constructor(private httpClient: HttpClient) { 
    this._httpClient = httpClient;
  }

    getGuionMillerIndianByID(indianID: number, errorMessage?: string) :  Observable<GuionMillerIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:GuionMillerIndian = new GuionMillerIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<GuionMillerIndian>(`${this.baseUrl}/${this.getGuionMillerIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<GuionMillerIndian>('getGuionMillerIndianByID', obj, errorMessage))
    ).pipe(
      map((response: GuionMillerIndian) => response)
    );
  }

  getIndianByID(indianID: number, errorMessage?: string) :  Observable<Indian> | undefined {
    let headers = new HttpHeaders();
    let obj:Indian = new Indian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<Indian>(`${this.baseUrl}/${this.getIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<Indian>('getCatawbaIndianByID', obj, errorMessage))
    ).pipe(
      map((response: Indian) => response)
    );
  }

  getCatawbaIndianByID(indianID: number, errorMessage?: string) :  Observable<CatawbaIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:CatawbaIndian = new CatawbaIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<CatawbaIndian>(`${this.baseUrl}/${this.getCherokeeIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<CatawbaIndian>('getCatawbaIndianByID', obj, errorMessage))
    ).pipe(
      map((response: CatawbaIndian) => response)
    );
  }


  getCherokeeIndianByID(indianID: number, errorMessage?: string) :  Observable<DawesRollIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:DawesRollIndian = new DawesRollIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian>(`${this.baseUrl}/${this.getCherokeeIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<DawesRollIndian>('getCherokeeIndianByID', obj, errorMessage))
    ).pipe(
      map((response: DawesRollIndian) => response)
    );
  }

  getChoctawIndianByID(indianID: number, errorMessage?: string) :  Observable<DawesRollIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:DawesRollIndian = new DawesRollIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian>(`${this.baseUrl}/${this.getChoctawIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<DawesRollIndian>('getChoctawIndianByID', obj, errorMessage))
    ).pipe(
      map((response: DawesRollIndian) => response)
    );
  }

  getChickasawIndianByID(indianID: number, errorMessage?: string) :  Observable<DawesRollIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:DawesRollIndian = new DawesRollIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian>(`${this.baseUrl}/${this.getChickasawIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<DawesRollIndian>('getChickasawIndianByID', obj, errorMessage))
    ).pipe(
      map((response: DawesRollIndian) => response)
    );
  }

  getCreekIndianByID(indianID: number, errorMessage?: string) :  Observable<DawesRollIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:DawesRollIndian = new DawesRollIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian>(`${this.baseUrl}/${this.getCreekIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<DawesRollIndian>('getCreekIndianByID', obj, errorMessage))
    ).pipe(
      map((response: DawesRollIndian) => response)
    );
  }

  getSeminoleIndianByID(indianID: number, errorMessage?: string) :  Observable<DawesRollIndian> | undefined {
    let headers = new HttpHeaders();
    let obj:DawesRollIndian = new DawesRollIndian();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian>(`${this.baseUrl}/${this.getSeminoleIndianByIDUrl}/${indianID}`, { headers: headers }).pipe(
      catchError(this.handleError<DawesRollIndian>('getSeminoleIndianByID', obj, errorMessage))
    ).pipe(
      map((response: DawesRollIndian) => response)
    );
  }

  getAllGuionMillerIndians(errorMessage?: string) : Observable<GuionMillerIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<GuionMillerIndian[]>(`${this.baseUrl}/${this.getAllGuionMillerIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<GuionMillerIndian[]>('getAllGuionMillerIndians', [], errorMessage))
    ).pipe(
      map((response: GuionMillerIndian[]) => response)
    );
  }

  getAllIndians(errorMessage?: string) : Observable<Indian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<Indian[]>(`${this.baseUrl}/${this.getAllIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<Indian[]>('getAllIndians', [], errorMessage))
    ).pipe(
      map((response: Indian[]) => response)
    );
  }

  getAllCherokeeIndians(errorMessage?: string) : Observable<DawesRollIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllCherokeeIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<DawesRollIndian[]>('getAllCherokeeIndians', [], errorMessage))
    ).pipe(
      map((response: DawesRollIndian[]) => response)
    );
  }

  getAllChickasawIndians(errorMessage?: string) : Observable<DawesRollIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllChickasawIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<DawesRollIndian[]>('getAllChickasawIndians', [], errorMessage))
    ).pipe(
      map((response: DawesRollIndian[]) => response)
    );
  }

  getAllChoctawIndians(errorMessage?: string) : Observable<DawesRollIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllChoctawIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<DawesRollIndian[]>('getAllChoctawIndians', [], errorMessage))
    ).pipe(
      map((response: DawesRollIndian[]) => response)
    );
  }

  getAllCreekIndians(errorMessage?: string) : Observable<DawesRollIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllCreekIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<DawesRollIndian[]>('getAllCreekIndians', [], errorMessage))
    ).pipe(
      map((response: DawesRollIndian[]) => response)
    );
  }

  getAllSeminoleIndians(errorMessage?: string) : Observable<DawesRollIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<DawesRollIndian[]>(`${this.baseUrl}/${this.getAllSeminoleIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<DawesRollIndian[]>('getAllSeminoleIndians', [], errorMessage))
    ).pipe(
      map((response: DawesRollIndian[]) => response)
    );
  }

    getAllCatawbaIndians(errorMessage?: string) : Observable<CatawbaIndian[]> | undefined {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8')
    .set('Accept', 'application/json');
    return this._httpClient?.get<CatawbaIndian[]>(`${this.baseUrl}/${this.getAllCherokeeIndiansURL}`, { headers: headers, responseType: 'json' }).pipe(
      catchError(this.handleError<CatawbaIndian[]>('getAllCatawbaIndians', [], errorMessage))
    ).pipe(
      map((response: CatawbaIndian[]) => response)
    );
  }

  private handleError<T>(operation = 'operation', result?: T, errorMessage?: string) {
    return (error: any): Observable<T>  => {
  
      // TODO: send the error to remote logging infrastructure
      errorMessage = error; // log to console instead
  
      // TODO: better job of transforming error for user consumption
      console.log(`${operation} failed: ${error.message}`);
  
      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }
}
