import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AskAI } from './ask-ai';

describe('AskAI', () => {
  let component: AskAI;
  let fixture: ComponentFixture<AskAI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AskAI],
    }).compileComponents();

    fixture = TestBed.createComponent(AskAI);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
