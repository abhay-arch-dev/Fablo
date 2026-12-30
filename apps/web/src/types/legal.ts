/** A paragraph, or a bulleted list. Strings may contain {tokens} filled from `company`. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
  heading: string;
  body: LegalBlock[];
}

export interface LegalPageContent {
  key: string;
  /** Served at /<slug>/ */
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  intro: string[];
  sections: LegalSection[];
}

export interface LegalContent {
  company: {
    brand: string;
    legalName: string;
    businessType: string;
    addressLines: string[];
    /** Same address split into fields, for schema.org structured data. */
    postalAddress: { street: string; city: string; region: string; postalCode: string; country: string };
    manufacturer: string;
    email: string;
    phone: string;
    website: string;
    dispatch: string;
    grievanceOfficer: { heading: string; name: string; designation: string; note: string };
  };
  ui: Record<
    | 'backHome'
    | 'effectivePrefix'
    | 'operatedBy'
    | 'contactHeading'
    | 'emailLabel'
    | 'phoneLabel'
    | 'addressLabel'
    | 'otherPolicies'
    | 'footerHeading'
    | 'registeredOffice'
    | 'manufacturedBy',
    string
  >;
  effectiveDate: string;
  pages: LegalPageContent[];
}
