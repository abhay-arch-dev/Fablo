import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SmartLink } from './SmartLink';

describe('SmartLink', () => {
  it('opens WhatsApp links in a new tab without leaking the referrer', () => {
    render(<SmartLink link={{ label: 'Order', whatsapp: 'Hi there' }} className="btn wa" />);
    const a = screen.getByRole('link', { name: /order/i });
    expect(a).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/\d+\?text=Hi%20there$/));
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', 'noopener noreferrer');
    expect(a).toHaveAccessibleName(/opens WhatsApp in a new tab/);
  });

  it('renders in-page links as plain anchors', () => {
    render(<SmartLink link={{ label: 'Our story', href: '#story' }} />);
    const a = screen.getByRole('link', { name: 'Our story' });
    expect(a).toHaveAttribute('href', '#story');
    expect(a).not.toHaveAttribute('target');
  });

  it('hides a trailing arrow from screen readers', () => {
    render(<SmartLink link={{ label: 'Discover ↘', href: '#snacks' }} />);
    expect(screen.getByRole('link')).toHaveAccessibleName('Discover');
  });
});
