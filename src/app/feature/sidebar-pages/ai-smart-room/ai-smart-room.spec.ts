import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AISmartRoom } from './ai-smart-room';

describe('AISmartRoom', () => {
  let component: AISmartRoom;
  let fixture: ComponentFixture<AISmartRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AISmartRoom],
    }).compileComponents();

    fixture = TestBed.createComponent(AISmartRoom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
