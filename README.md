# SponsorEvidence

Evidence Atlas is a 24-route sports sponsorship verification website and fictional Placement Audit workbench. It uses React, Vite, Lenis, GSAP and ScrollTrigger. DM Serif Display and Manrope are served locally with their font licenses.

The homepage carries the Meridian Coast Cup case from a flat stadium plan to the two feed views, the signed clause, the workbench, the open coverage case and the example report. Each product has its own page. The paid evaluation, intake, pricing, use cases and supporting routes follow the approved IA.

## Preview and build

The local preview for this build is at [127.0.0.1:4175](http://127.0.0.1:4175/). The workbench is at [/demo/placement-audit](http://127.0.0.1:4175/demo/placement-audit).

The project can be installed with `npm ci`, run with `npm run dev`, and packaged with `npm run build`. The build emits its static client and a Sites-compatible Worker. Run `npm run test:sites` to verify Worker routing and asset handling. A static host needs to fall back to the client index on app routes.

## Production on Hostinger

[sponsorevidence.com](https://sponsorevidence.com/) is the live Hostinger site. Push a reviewed change to `main` in `PrajaktaAdlytica/sponsorevidence`. The [Publish Hostinger build workflow](.github/workflows/hostinger.yml) runs `npm ci`, `npm run build`, and the Sites tests, then publishes `dist/client` to `hostinger-production`. Hostinger’s Git integration deploys that branch. Keep the workflow’s Apache rewrite file so direct links resolve to the app.

After the workflow succeeds, check the live homepage, `/contact`, `/pricing`, and `/demo/placement-audit` over HTTPS. Verify the new content actually reached Hostinger. The workflow sets `VITE_PUBLIC_SITE_URL` for absolute social-sharing image URLs. Publish funding announcements only after approval of the deal details and publication date.

## Preview behavior

- The replay uses a fictional still and a simulated exposure window. The media is original concept artwork.
- Review decisions are stored in the current browser. The downloadable JSON distinguishes the two cases and labels the dataset as simulated.
- Pilot and contact forms produce downloadable local records. Sign-in is a concept flow.
- Interaction counts are stored in session storage without personal or case data.
- Production analytics, form delivery and an identity provider are pending. `hello@sponsorevidence.com` is displayed as inactive.

See [the design refresh and reference studies](design-refresh.md), [design and browser QA](design-qa.md), the [audit fixture](src/demo.json), the [site structure and copy](docs/SponsorEvidence-Website-IA-and-Copy.md), and the [Touchline brand kit](docs/branding/Touchline-brand-kit.zip).
