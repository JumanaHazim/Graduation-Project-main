import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManualDesigner } from './manual-designer';

describe('ManualDesigner', () => {
  let component: ManualDesigner;
  let fixture: ComponentFixture<ManualDesigner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManualDesigner],
    }).compileComponents();

    fixture = TestBed.createComponent(ManualDesigner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
