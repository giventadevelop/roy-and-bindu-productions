import Image from 'next/image';
import { PUBLIC_RIBBON_IMAGE } from '@/lib/publicRibbonImage';
import { filmTw } from './filmDesignTokens';
import { filmPlayfair } from './filmFonts';

type RbPageBannerProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

/**
 * Page-title banner for R&B inner pages. Always uses the shared
 * PUBLIC_RIBBON_IMAGE (src/lib/publicRibbonImage.ts) under a dark scrim.
 */
export default function RbPageBanner({ title, subtitle, eyebrow = 'R&B Productions' }: RbPageBannerProps) {
  return (
    <section
      className={`relative isolate flex min-h-[220px] items-center overflow-hidden border-b ${filmTw.borderSubtle} sm:min-h-[260px] md:min-h-[300px]`}
      aria-label={title}
    >
      <figure className="absolute inset-0 -z-20 m-0 grayscale">
        <Image src={PUBLIC_RIBBON_IMAGE} alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </figure>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/65 to-[#161616]"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 text-center lg:px-8">
        <p className={`text-xs font-semibold uppercase tracking-[0.35em] ${filmTw.accent}`}>{eyebrow}</p>
        <h1
          className={`${filmPlayfair.className} mt-2 text-3xl font-normal tracking-tight text-white sm:text-4xl md:text-[2.75rem]`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80 sm:text-base">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
