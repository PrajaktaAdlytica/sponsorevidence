import { Icon } from './icons';

const title = 'SponsorEvidence shares its Placement Audit preview';

export function NewsAnnouncement() {
  return <aside className="news-announcement" aria-label="Latest announcement">
    <a className="wrap news-announcement-link" href="/news">
      <span className="micro">Company news</span>
      <span>{title}</span>
      <Icon name="arrow" className="action-icon"/>
    </a>
  </aside>;
}

export function NewsPage() {
  return <section className="page-hero chapter sky">
    <article className="wrap news-article">
      <p className="eyebrow">Company news · Brzesko County, Poland</p>
      <h1>{title}</h1>
      <p className="hero-desc">SponsorEvidence is developing a way for sports rights holders and measurement teams to check whether the sponsor placements they agreed to appeared in the recordings they delivered.</p>
      <h2>From replay to review</h2>
      <p>The interactive preview follows a fictional match replay. The sponsor mark appears in the main broadcast, but the agreement calls for it on the official vertical feed. An analyst can compare both sources, read the signed requirement, and record a finding. The preview also shows how a case stays open when a recording ends before the required placement.</p>
      <p>SponsorEvidence is inviting reporting teams to discuss a scoped Placement Audit evaluation using approved artwork, permitted recordings, and their existing placement schedule.</p>
      <h2>Funding update</h2>
      <p>Funding details will be shared once they are confirmed for publication.</p>
      <div className="actions"><a className="btn primary" href="/demo/placement-audit">Explore the preview <Icon name="arrow" className="action-icon"/></a></div>
    </article>
  </section>;
}
