import { useEffect, useRef, useState } from 'react';
import { content } from '@/content';
import { Logo } from './Logo';
import { SmartLink } from './SmartLink';

export function Header({ pastHero }: { pastHero: boolean }) {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`wrap${open || pastHero ? ' stuck' : ''}`}>
      <a className="brand" href="#home" aria-label="FABLO home">
        <Logo alt="" />
      </a>
      <nav className={`nav${open ? ' open' : ''}`} id="nav" onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}>
        {content.nav.map((link) => (
          <SmartLink key={link.label} link={link} />
        ))}
      </nav>
      <SmartLink link={content.headerCta} className="nav-cta" />
      <button
        ref={menuBtn}
        className="menu-btn"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
