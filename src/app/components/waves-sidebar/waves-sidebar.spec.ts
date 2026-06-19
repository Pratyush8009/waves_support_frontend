import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WavesSidebar } from './waves-sidebar';

describe('WavesSidebar', () => {
  let component: WavesSidebar;
  let fixture: ComponentFixture<WavesSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WavesSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WavesSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
