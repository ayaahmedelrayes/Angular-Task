import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Status } from './status';

describe('Status component', () => {
  let component: Status;
  let fixture: ComponentFixture<Status>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Status]
    }).compileComponents();
    fixture = TestBed.createComponent(Status);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('should render initial status as 0 and not liked', () => {
    expect(component.status()).toBe(0);
    expect(component.isLiked()).toBe(false);
  });


  it('should increment status to 1 and mark liked when clicked once', () => {
    component.toggleLike();
    expect(component.isLiked()).toBe(true);
    expect(component.status()).toBe(1);
  });

  it('should decrement back to 0 and remove liked when clicked twice', () => {
    component.toggleLike();
    component.toggleLike();
    expect(component.isLiked()).toBe(false);
    expect(component.status()).toBe(0);
  });

});