import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtelierDetailComponent } from './atelier-detail.component';

describe('AtelierDetailComponent', () => {
  let component: AtelierDetailComponent;
  let fixture: ComponentFixture<AtelierDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AtelierDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtelierDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
