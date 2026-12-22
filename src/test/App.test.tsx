import { render, screen, within } from '@testing-library/react';
import { App } from '@/App';

describe('Portfolio App', () => {
  it('renders the hero heading, role, and verified profile links', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /balaganeshan p/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Full Stack Software Developer \| \.NET \| React \| Angular \| AI Applications/i),
    ).toBeInTheDocument();

    const resumeLink = screen.getByRole('link', { name: /download resume/i });
    expect(resumeLink).toHaveAttribute('href', `${import.meta.env.BASE_URL}resume.pdf`);
    expect(resumeLink).toHaveAttribute('download', 'Balaganeshan-P-Resume.pdf');

    const profileLinks = screen.getByLabelText(/profile links/i);
    expect(within(profileLinks).getByRole('link', { name: /^github$/i })).toHaveAttribute(
      'href',
      'https://github.com/balaganeshanp',
    );
    expect(within(profileLinks).getByRole('link', { name: /^linkedin$/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/balaganeshanp',
    );
    expect(
      within(profileLinks).getByRole('link', { name: /balaganeshanp\.github\.io/i }),
    ).toHaveAttribute('href', 'https://balaganeshanp.github.io');
  });

  it('renders all required portfolio sections without design-system token cards', () => {
    render(<App />);

    expect(screen.queryByText(/Milestone 3/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/active color tokens/i)).not.toBeInTheDocument();

    for (const id of ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }

    expect(screen.getByRole('heading', { name: /technical skills/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /professional experience/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /selected product work/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /education & achievement/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /get in touch/i })).toBeInTheDocument();
  });

  it('renders experience, product cards, education, achievement, and footer', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /syncfusion pvt\. ltd\./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /chella software pvt\. ltd\./i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /c-dac/i })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: /boldchat/i }).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByRole('heading', { name: /boldagent/i }).length).toBeGreaterThanOrEqual(2);

    expect(
      screen.getByRole('heading', { name: /government college of engineering, srirangam/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('7.91')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /top performer – syncfusion/i })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /back to top/i })).toBeInTheDocument();
  });
});
