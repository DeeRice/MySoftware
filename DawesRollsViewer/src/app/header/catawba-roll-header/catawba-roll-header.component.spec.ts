import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatawbaRollHeaderComponent } from './catawba-roll-header.component';
import { describe, it, expect, beforeEach } from 'vitest';

describe('CatawbaRollHeaderComponent', () => {
  let component: CatawbaRollHeaderComponent;
  let fixture: ComponentFixture<CatawbaRollHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatawbaRollHeaderComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CatawbaRollHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
