import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { DawesRollHeaderComponent } from './dawes-roll-header.component';

describe('DawesRollHeaderComponent', () => {
  let component: DawesRollHeaderComponent;
  let fixture: ComponentFixture<DawesRollHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DawesRollHeaderComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DawesRollHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
