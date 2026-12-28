import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllHeaderComponent } from './all-header.component';
import { describe, it, expect, beforeEach } from 'vitest';

describe('AllHeaderComponent', () => {
  let component: AllHeaderComponent;
  let fixture: ComponentFixture<AllHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllHeaderComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AllHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
