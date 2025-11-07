import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateKienthucDialogComponent } from './create-kienthuc-dialog.component';

describe('CreateKienthucDialogComponent', () => {
  let component: CreateKienthucDialogComponent;
  let fixture: ComponentFixture<CreateKienthucDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateKienthucDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateKienthucDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
