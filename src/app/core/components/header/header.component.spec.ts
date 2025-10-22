import { HeaderComponent, NAV_LINKS } from './header.component';
import { render, screen } from '@testing-library/angular';

describe('Header', () => {
  it('should create header', async () => {
    const { fixture } = await render(HeaderComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render nav', async () => {
    await render(HeaderComponent);
    for (const link of NAV_LINKS) {
      expect(screen.getAllByText(link.label)).toHaveSize(2); // both drawer and upper nav.
    }
  })
});
