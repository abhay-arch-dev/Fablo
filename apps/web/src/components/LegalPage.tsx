import { fill, legal, legalPath } from '@/content/legal';
import type { LegalPageContent } from '@/types/legal';
import { Footer } from './Footer';
import { Logo } from './Logo';

export function LegalPage({ page }: { page: LegalPageContent }) {
  const { company, ui } = legal;
  const others = legal.pages.filter((p) => p.key !== page.key);

  return (
    <div className="legal-shell">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="stuck legal-header">
        <a className="brand" href="/" aria-label="FABLO home">
          <Logo alt="" />
        </a>
        <a className="legal-back" href="/">
          {ui.backHome}
        </a>
      </header>
      <main id="main" tabIndex={-1} className="legal">
        <article className="wrap legal-doc">
          <div className="eyebrow">{fill(ui.operatedBy)}</div>
          <h1>{page.title}</h1>
          <p className="legal-date">
            {ui.effectivePrefix} {legal.effectiveDate}
          </p>
          {page.intro.map((p) => (
            <p key={p}>{fill(p)}</p>
          ))}
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((block, i) =>
                typeof block === 'string' ? (
                  <p key={i}>{fill(block)}</p>
                ) : (
                  <ul key={i}>
                    {block.list.map((item) => (
                      <li key={item}>{fill(item)}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <section className="legal-contact">
            <h2>{ui.contactHeading}</h2>
            <p>
              <strong>
                {company.legalName} – {company.brand}
              </strong>
            </p>
            <p>
              {ui.emailLabel}: <a href={`mailto:${company.email}`}>{company.email}</a>
              <br />
              {ui.phoneLabel}: <a href={`tel:+91${company.phone}`}>{company.phone}</a>
            </p>
            <address>
              {ui.addressLabel}: {company.addressLines.join(' ')}
            </address>
            <h3>{company.grievanceOfficer.heading}</h3>
            <p>
              {company.grievanceOfficer.name}, {company.grievanceOfficer.designation}
              <br />
              {ui.emailLabel}: <a href={`mailto:${company.email}`}>{company.email}</a> · {ui.phoneLabel}:{' '}
              <a href={`tel:+91${company.phone}`}>{company.phone}</a>
            </p>
            <p>{company.grievanceOfficer.note}</p>
          </section>
          <nav className="legal-others" aria-label={ui.otherPolicies}>
            <h2>{ui.otherPolicies}</h2>
            {others.map((p) => (
              <a key={p.key} href={legalPath(p)}>
                {p.title}
              </a>
            ))}
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
