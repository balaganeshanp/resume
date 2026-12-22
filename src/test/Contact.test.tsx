import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Contact } from '@/sections/Contact';

describe('Contact form validation and mailto fallback', () => {
  it('shows accessible validation errors when submitting empty fields', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole('button', { name: /prepare email draft/i }));

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a subject/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a message/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/^name$/i)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText(/^email$/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('validates email format and message length, clearing errors on input', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText(/^name$/i), 'Alex');
    await user.type(screen.getByLabelText(/^email$/i), 'not-an-email');
    await user.type(screen.getByLabelText(/^subject$/i), 'Hi');
    await user.type(screen.getByLabelText(/^message$/i), 'Too short');

    await user.click(screen.getByRole('button', { name: /prepare email draft/i }));

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/subject must be at least 3 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/message must be at least 10 characters/i)).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/^email$/i));
    await user.type(screen.getByLabelText(/^email$/i), 'alex@example.com');
    expect(screen.queryByText(/please enter a valid email address/i)).not.toBeInTheDocument();
  });

  it('generates a properly encoded mailto link when the form is valid', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText(/^name$/i), 'Priya Sharma');
    await user.type(screen.getByLabelText(/^email$/i), 'priya@example.com');
    await user.type(screen.getByLabelText(/^subject$/i), 'Full Stack Role Inquiry');
    await user.type(
      screen.getByLabelText(/^message$/i),
      'Hi, I would love to discuss an engineering opportunity with you.',
    );

    await user.click(screen.getByRole('button', { name: /prepare email draft/i }));

    const mailtoLink = screen.getByRole('link', { name: /open in email client/i });
    const href = mailtoLink.getAttribute('href') ?? '';
    expect(href).toContain('mailto:rambala1102@gmail.com?');
    expect(href).toContain('subject=Full%20Stack%20Role%20Inquiry');
    expect(href).toContain('Priya%20Sharma');
  });
});
