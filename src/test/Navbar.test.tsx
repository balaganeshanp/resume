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
    // Allow interacting with the responsive menu toggle in jsdom where the 1024px
    // desktop media query hides `.menuButton` and suppresses its computed accName.
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    render(<App />);

    const menuButton = document.querySelector<HTMLButtonElement>(
      'button[aria-controls="mobile-navigation"]',
    );
    expect(menuButton).not.toBeNull();
    expect(menuButton).toHaveAttribute('aria-label', 'Open navigation menu');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton!);
    expect(menuButton).toHaveAttribute('aria-label', 'Close navigation menu');
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    const mobileNav = document.getElementById('mobile-navigation');
    expect(mobileNav).toBeInTheDocument();
    expect(mobileNav).toHaveAttribute('aria-label', 'Mobile navigation');

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.getElementById('mobile-navigation')).not.toBeInTheDocument();
    });

    await user.click(menuButton!);
    const reopenedNav = document.getElementById('mobile-navigation');
    expect(reopenedNav).toBeInTheDocument();
    const projectsLink = reopenedNav!.querySelector<HTMLAnchorElement>('a[href="#projects"]');
    expect(projectsLink).not.toBeNull();
    await user.click(projectsLink!);
    await waitFor(() => {
      expect(document.getElementById('mobile-navigation')).not.toBeInTheDocument();
    });
  });
});
