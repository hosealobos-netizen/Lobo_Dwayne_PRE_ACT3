import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    fixture.componentRef.setInput('skills', ['Angular', 'TypeScript']);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the clicked skill', () => {
    let emitted = '';
    component.skillSelected.subscribe((s) => (emitted = s));
    component.selectSkill('Angular');
    expect(emitted).toBe('Angular');
  });
});