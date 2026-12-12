import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CabinetDetail } from './cabinet-detail';

describe('CabinetDetail', () => {
  let component: CabinetDetail;
  let fixture: ComponentFixture<CabinetDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CabinetDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(CabinetDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
