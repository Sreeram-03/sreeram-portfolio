import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeCursor } from './code-cursor';

describe('CodeCursor', () => {
  let component: CodeCursor;
  let fixture: ComponentFixture<CodeCursor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeCursor],
    }).compileComponents();

    fixture = TestBed.createComponent(CodeCursor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
