import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuionMillerRollHeaderComponent } from './guion-miller-roll-header.component';
import { describe, it, expect, beforeEach } from 'vitest';

describe('GuionMillerRollHeaderComponent', () => {
  let component: GuionMillerRollHeaderComponent;
  let fixture: ComponentFixture<GuionMillerRollHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuionMillerRollHeaderComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(GuionMillerRollHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
