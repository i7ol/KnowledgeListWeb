import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateKienthucDialogComponent } from './update-kienthuc-dialog.component';

describe('UpdateKienthucDialogComponent', () => {
  let component: UpdateKienthucDialogComponent;
  let fixture: ComponentFixture<UpdateKienthucDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateKienthucDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateKienthucDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
