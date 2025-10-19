import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Galeriacomponent } from './galeriacomponent';

describe('Galeriacomponent', () => {
  let component: Galeriacomponent;
  let fixture: ComponentFixture<Galeriacomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Galeriacomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Galeriacomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
