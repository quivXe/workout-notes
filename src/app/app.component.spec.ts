import { TestBed } from '@angular/core/testing';
import { App } from './app.component';
import { render } from '@testing-library/angular'

describe('App', () => {
  it('should create app', async () => {
    const { fixture } = await render(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
