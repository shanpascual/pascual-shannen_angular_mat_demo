import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveMaterialComponent } from './reactive-material';

describe('ReactiveMaterialComponent', () => {
  let component: ReactiveMaterialComponent;
  let fixture: ComponentFixture<ReactiveMaterialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveMaterialComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveMaterialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have an invalid form when empty', () => {
    expect(component.form.valid).toBeFalsy();
  });
});