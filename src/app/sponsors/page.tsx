import { SponsorsList } from '@adwiise/site-features/sponsors';
import SiteFeaturesUI from '@/components/site-features/SiteFeaturesUI';
import { sfBackend } from '@/lib/site-features/backend';
import '@adwiise/site-features/styles.css';
import '@/styles/site-features-theme.css';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

/** /sponsors: data, search and paging come from @adwiise/site-features/sponsors. */
export default function SponsorsPage() {
  return (
    <div className="min-h-screen bg-background" style={{ paddingTop: '100px' }}>
      <section className="py-16 bg-card sacred-shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-primary hover:text-accent reverent-transition mb-6"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-body">Back to Home</span>
            </Link>
            <h1 className="font-heading font-semibold text-4xl text-foreground mb-4">
              Our Sponsors
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              Meet the organizations that support our community initiatives
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SiteFeaturesUI><SponsorsList backend={sfBackend} /></SiteFeaturesUI>
        </div>
      </section>
    </div>
  );
}
