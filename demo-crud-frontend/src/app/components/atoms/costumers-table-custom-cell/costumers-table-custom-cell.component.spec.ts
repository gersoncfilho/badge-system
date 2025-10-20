import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostumersTableCustomCellComponent } from './costumers-table-custom-cell.component';

describe('CostumersTableCustomCellComponent', () => {
  let component: CostumersTableCustomCellComponent;
  let fixture: ComponentFixture<CostumersTableCustomCellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CostumersTableCustomCellComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CostumersTableCustomCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
