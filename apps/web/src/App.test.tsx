import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { content } from './content';

describe('App', () => {
  it('renders every section, the skip link and the legal footer', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main');
    for (const id of ['home', 'snacks', 'story', 'why', 'connect']) expect(document.getElementById(id)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(content.hero.titleLine1);
    expect(screen.getByText(new RegExp(content.contact.fssaiLicence))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument();
  });

  it('links the email with an encoded subject', () => {
    render(<App />);
    const mail = screen.getAllByRole('link').find((a) => a.getAttribute('href')?.includes('subject='));
    expect(mail).toHaveAttribute('href', `mailto:${content.contact.email}?subject=${encodeURIComponent(content.contact.emailSubject)}`);
  });
});
