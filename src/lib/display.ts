// Shared display helpers for public pages.

// The five safeguards, shared across the homepage, /the-act/ and /legislators/.
export const safeguards = [
  {title: 'Explain repayment risk', detail: 'Write down a sovereign credit review before committing retirement money.'},
  {title: 'Compare alternatives', detail: 'Show how comparable, legally eligible investments stack up on risk, yield, and liquidity.'},
  {title: 'Spell out exit limits', detail: 'State plainly whether the bond can be sold or transferred early, and what holding to maturity means.'},
  {title: 'State the financial case', detail: 'Explain in writing why the purchase serves pension members’ financial interests and fits the portfolio.'},
  {title: 'Post the record', detail: 'Publish the analysis and decision within 30 calendar days of committing, noting whether the trade settled or was canceled.'},
];

const shortMonths = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];

// Metadata date style used in labels, tables and lists: "Sept. 7, 2026".
export const metaDate = (iso: string | null | undefined) => {
  if (!iso || !/^\d{4}-\d{2}-\d{2}/.test(iso)) return iso || '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${shortMonths[m - 1]} ${d}, ${y}`;
};

// Glossary anchors for financial bases shown in tables.
export const basisTerms: Record<string, {label: string; href: string}> = {
  par: {label: 'Par value', href: '/glossary/#par'},
  funding: {label: 'Manager funding', href: '/glossary/#manager-funding'},
};

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');
