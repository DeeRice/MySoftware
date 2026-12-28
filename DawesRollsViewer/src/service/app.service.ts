import { Injectable } from '@angular/core';
import { IndianTableHeaderInformation } from '../model/indian-table-header-information';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  public allInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public cherokeeInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public chickasawInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public choctawInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public creekInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public seminoleInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public catawbaInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public guionMillerInputBehaviorSubject:BehaviorSubject<object[]> = new BehaviorSubject<object[]>([]);
  public refreshTables:BehaviorSubject<string> = new BehaviorSubject<string>("");
  public activeIndex:BehaviorSubject<number> = new BehaviorSubject<number>(0);
  
  public indianTableHeaderInformation?: IndianTableHeaderInformation[] = [
    { titleName: "ID", formName: "ID" },
    { titleName: "Tribe", formName: "Tribe" },
    { titleName: "Page", formName: "Page" },
    { titleName: "Last Name", formName: "LastName" },
    { titleName: "First Name", formName: "FirstName" },
    { titleName: "Middle Name", formName: "MiddleName" },
    { titleName: "Suffix", formName: "Suffix" },
    { titleName: "Age", formName: "Age" },
    { titleName: "Year", formName: "Year" },
    { titleName: "Sex", formName: "Sex" },
    { titleName: "Blood", formName: "Blood" },
    { titleName: "Relationship", formName: "Relationship" },
    { titleName: "Roll Num", formName: "RollNum" },
    { titleName: "Source", formName: "Source" }];
  constructor() { 

  }

  public getFilterInputFromAllSearch(searchInput:string, filter: string) {
    this.allInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }
  public getFilterInputFromCherokeeSearch(searchInput:string, filter: string) {
    this.cherokeeInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  public getFilterInputFromChickasawSearch(searchInput:string, filter: string) {
    this.chickasawInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  public getFilterInputFromChoctawSearch(searchInput:string, filter: string) {
  this.choctawInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]); 
  }

  public getFilterInputFromCreekSearch(searchInput:string, filter: string) {
    this.creekInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  public getFilterInputFromSeminoleSearch(searchInput:string, filter: string) {
    this.seminoleInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  public getFilterInputFromGuionMillerSearch(searchInput:string, filter: string)
  {
    this.guionMillerInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  public getFilterInputFromCatawbaSearch(searchInput:string, filter: string)
  {
    this.catawbaInputBehaviorSubject.next([searchInput as unknown as object, filter as unknown as object]);
  }

  refreshHeaderTable(refresh: string) {
    this.refreshTables.next(refresh);
  }
  
  setActiveIndex(index: number){
    this.activeIndex.next(index);
  }
}


