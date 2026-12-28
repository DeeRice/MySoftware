import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuionMillerCherokeeComponent } from './guion-miller-cherokee.component';
import { describe, it, expect, beforeEach } from 'vitest';

describe('GuionMillerCherokeeComponent', () => {
  let component: GuionMillerCherokeeComponent;
  let fixture: ComponentFixture<GuionMillerCherokeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuionMillerCherokeeComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GuionMillerCherokeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
