import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detalheimagemcomponent } from './detalheimagemcomponent';

describe('Detalheimagemcomponent', () => {
  let component: Detalheimagemcomponent;
  let fixture: ComponentFixture<Detalheimagemcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detalheimagemcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detalheimagemcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
