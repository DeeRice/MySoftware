import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatawbaComponent } from './catawba.component';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Catawba', () => {
  let component: CatawbaComponent;
  let fixture: ComponentFixture<CatawbaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatawbaComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CatawbaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
