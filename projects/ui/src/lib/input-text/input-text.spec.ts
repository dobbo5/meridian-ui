import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { provideMeridianUi } from '../../theme';
import { MrdInputText } from './input-text';

@Component({
  imports: [MrdInputText, ReactiveFormsModule],
  template: `<mrd-input-text label="Name" [formControl]="control" />`,
})
class Host {
  readonly control = new FormControl('Ada');
}

describe('MrdInputText', () => {
  it('works as a reactive form control', async () => {
    TestBed.configureTestingModule({ providers: [provideMeridianUi()] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(element.value).toBe('Ada');

    element.value = 'Grace';
    element.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.control.value).toBe('Grace');

    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(element.disabled).toBe(true);
  });
});
