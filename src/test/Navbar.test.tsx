import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '@/App';

const EXPECTED_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

describe('Navbar navigation', () => {
  it('renders all primary section links with valid hash targets', () => {
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: /primary navigation/i });
    for (const { label, href } of EXPECTED_LINKS) {
      expect(within(primaryNav).getByRole('link', { name: label })).toHaveAttribute('href', href);
    }
  });

  it('toggles mobile navigation drawer and closes on Escape or link click', async () => {
    const user = userEvent.setup();
    render(<App />);

    // jsdom defaults to a 1024px viewport where the desktop media query hides .menuButton
    const openBtn = screen.getByRole('button', { name: /open navigation menu/i, hidden: true });
    expect(openBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(openBtn);
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i, hidden: true });
    expect(mobileNav).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /close navigation menu/i, hidden: true }),
    ).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /mobile navigation/i, hidden: true }),
      ).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /open navigation menu/i, hidden: true }));
    const reopenedNav = screen.getByRole('navigation', {
      name: /mobile navigation/i,
      hidden: true,
    });
    await user.click(within(reopenedNav).getByRole('link', { name: 'Projects', hidden: true }));
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: /mobile navigation/i, hidden: true }),
      ).not.toBeInTheDocument();
    });
  });
});
