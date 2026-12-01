import { Icon } from './icons';
import { businessLocation, formatBusinessDate } from './company';

const funding = {
  amount: 'USD 525,000',
  investor: 'GAMA VC',
  investorUrl: 'https://gamavc.com/',
  announcedOn: '2026-11-09',
};
const headline = `SponsorEvidence announces ${funding.amount} in funding from ${funding.investor}`;

function FundingDate() {
  return <time dateTime={funding.announcedOn} lang="pl">{formatBusinessDate(funding.announcedOn)}</time>;
}

export function NewsAnnouncement() {
  return <aside className="news-announcement" aria-label="Funding announcement">
    <a className="news-announcement-link" href="/news">
      <span className="micro">Funding announcement</span>
      <strong>{funding.amount} from {funding.investor}</strong>
      <span className="news-announcement-date"><FundingDate/> <Icon name="arrow" className="action-icon"/></span>
    </a>
  </aside>;
}

export function NewsPage() {
  return <section className="page-hero chapter sky">
    <article className="wrap news-article">
      <p className="eyebrow">Funding announcement</p>
      <h1>{headline}</h1>
      <p className="news-dateline">{businessLocation} · <FundingDate/></p>
      <p className="hero-desc">SponsorEvidence announced {funding.amount} in funding from <a className="news-investor" href={funding.investorUrl}>{funding.investor}</a>. The company is developing a way for sports rights holders and measurement teams to check whether the sponsor placements they agreed to appeared in the recordings they delivered.</p>
      <h2>From replay to review</h2>
      <p>The interactive preview follows a fictional match replay. The sponsor mark appears in the main broadcast, but the agreement calls for it on the official vertical feed. An analyst can compare both sources, read the signed requirement, and record a finding. The preview also shows how a case stays open when a recording ends before the required placement.</p>
      <p>SponsorEvidence is inviting reporting teams to discuss a scoped Placement Audit evaluation using approved artwork, permitted recordings, and their existing placement schedule.</p>
      <h2>About SponsorEvidence</h2>
      <p>SponsorEvidence is developing sponsorship delivery verification for sports rights holders, measurement agencies, and media delivery teams. Its Placement Audit preview brings source footage, agreement terms, and reviewer decisions into the same evidence record.</p>
      <div className="actions"><a className="btn primary" href="/demo/placement-audit">Explore the preview <Icon name="arrow" className="action-icon"/></a><a className="btn light" href="/contact">Contact SponsorEvidence</a></div>
    </article>
  </section>;
}
