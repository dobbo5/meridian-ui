import { TestBed } from '@angular/core/testing';

import { provideMeridianUi } from '../../theme';
import { MrdButton } from './button';

describe('MrdButton', () => {
  it('emits when clicked, and not while loading', async () => {
    TestBed.configureTestingModule({ providers: [provideMeridianUi()] });
    const fixture = TestBed.createComponent(MrdButton);
    fixture.componentRef.setInput('label', 'Save');
    await fixture.whenStable();

    const clicks: MouseEvent[] = [];
    fixture.componentInstance.clicked.subscribe((event) => clicks.push(event));
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    expect(clicks).toHaveLength(1);

    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();
    button.click();
    expect(clicks).toHaveLength(1);
  });
});
