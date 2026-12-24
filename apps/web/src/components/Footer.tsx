import { content } from '@/content';
import { Logo } from './Logo';
import { SmartLink } from './SmartLink';

export function Footer() {
  const { footer, contact } = content;
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap foot">
        <div>
          <a className="brand" href="#home" aria-label="FABLO home">
            <Logo alt="" />
          </a>
          <p>
            © {year} {footer.copyright}
          </p>
          <p>
            FSSAI Lic. No. {contact.fssaiLicence} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
        <div className="foot-links">
          {footer.links.map((link) => (
            <SmartLink key={link.label} link={link} />
          ))}
        </div>
      </div>
    </footer>
  );
}
