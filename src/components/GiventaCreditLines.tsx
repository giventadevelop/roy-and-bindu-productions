import { PlatformCredit } from '@adwiise/site-features/platform-credit';

/**
 * Dual Giventa (parent) + Adwiise Agent (AI hosting) credit.
 * Kept as a thin wrapper so existing imports keep working.
 */
export type GiventaCreditVariant = 'rbDark' | 'footerGray' | 'fcUnited';

type Props = {
  variant?: GiventaCreditVariant;
  className?: string;
};

export default function GiventaCreditLines({ variant = 'rbDark', className = '' }: Props) {
  const onLight = false;
  void onLight;
  void variant;
  return (
    <PlatformCredit variant="onDark" align="start" className={className}>
      <p className="font-inter text-[11px] md:text-xs text-gray-500">
        <a
          href="mailto:sales@giventa.com"
          className="text-gray-400 underline-offset-2 transition-colors duration-200 hover:text-gray-200 hover:underline focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-gray-400"
        >
          sales@giventa.com
        </a>
      </p>
    </PlatformCredit>
  );
}
