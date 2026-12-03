import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RequestDialog } from './request-dialog';

describe('RequestDialog', () => {
  let component: RequestDialog;
  let fixture: ComponentFixture<RequestDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(RequestDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
