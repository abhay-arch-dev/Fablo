import { content } from '@/content';
import { legal, legalPath } from '@/content/legal';
import { Logo } from './Logo';
import { SmartLink } from './SmartLink';

export function Footer() {
  const { footer, contact } = content;
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a className="brand" href="/" aria-label="FABLO home">
            <Logo alt="" />
          </a>
          <p>
            © {year} {footer.copyright}
          </p>
          <p>
            FSSAI Lic. No. {contact.fssaiLicence} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <address>
            {legal.ui.registeredOffice} {legal.company.legalName}, {legal.company.addressLines.join(' ')}
            <br />
            {legal.ui.manufacturedBy} {legal.company.manufacturer}
          </address>
        </div>
        <div className="foot-cols">
          <div className="foot-links">
            {footer.links.map((link) => (
              <SmartLink key={link.label} link={link} />
            ))}
          </div>
          <nav className="foot-links foot-legal" aria-label={legal.ui.footerHeading}>
            {legal.pages.map((page) => (
              <a key={page.key} href={legalPath(page)}>
                {page.navLabel}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
