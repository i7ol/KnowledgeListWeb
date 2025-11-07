import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KienthucListComponent } from './kienthuc-list.component';

describe('KienthucListComponent', () => {
  let component: KienthucListComponent;
  let fixture: ComponentFixture<KienthucListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KienthucListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KienthucListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
