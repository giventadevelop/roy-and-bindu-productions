import type { ReactNode } from 'react';
import Link from 'next/link';
import CircleHome6Header from '@/components/circle-home-6/CircleHome6Header';
import RbPageBanner from '@/components/circle-home-6/RbPageBanner';
import { filmTw } from '@/components/circle-home-6/filmDesignTokens';
import { filmNunito, filmPlayfair } from '@/components/circle-home-6/filmFonts';
import GiventaCreditLines from '@/components/GiventaCreditLines';

/**
 * Wraps the ticket, checkout, registration and donation pages under /events/[id]/*
 * in the film site's own chrome (same header, ribbon banner and footer as /contact).
 * `.mh-flow-page` maps the page's generic markup onto the home tokens
 * (see src/styles/public-flow.css). ConditionalLayout skips the generic header here.
 */
export default function EventFlowShell({ title, kicker, children }: { title: string; kicker?: string; children: ReactNode }) {
  return (
    <div
      className={`mh-flow-page min-h-screen bg-[#161616] text-white ${filmNunito.className} ${filmNunito.variable} ${filmPlayfair.variable}`}
    >
      <CircleHome6Header />
      <main>
        <RbPageBanner title={title} eyebrow={kicker ?? 'R&B Productions events'} />
        {children}
      </main>
      <footer className={`${filmTw.footer} py-10`}>
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <Link
            href="/"
            className={`inline-flex items-center justify-center rounded-lg border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.06] ${filmTw.accentHover}`}
          >
            ← Back to home
          </Link>
          <p className={`mt-6 text-sm ${filmTw.muted}`}>
            Copyright © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-[#e2e8f0]">R&amp;B Productions</span> — All Rights Reserved
          </p>
          <div className={`mx-auto mt-6 max-w-7xl border-t ${filmTw.borderSubtle} px-4 pt-6 text-center text-xs leading-relaxed ${filmTw.muted} lg:px-8`}>
            <GiventaCreditLines variant="rbDark" />
          </div>
        </div>
      </footer>
    </div>
  );
}
