import { AdBanner } from "./AdBanner";
import { DismissibleStickyBanner } from "./DismissibleStickyBanner";
export function PageTopAds() {
  return <section aria-label="advertisements" className="mx-auto my-6 max-w-7xl px-4">
    <DismissibleStickyBanner adKey={process.env.NEXT_PUBLIC_AD_MOBILE_320X50} />
    <div className="mx-auto flex max-w-full items-start justify-center gap-6">
      <AdBanner type="160x600" adKey={process.env.NEXT_PUBLIC_AD_SIDEBAR_160X600} className="hidden xl:flex" />
      <AdBanner type="728x90" adKey={process.env.NEXT_PUBLIC_AD_BANNER_728X90} className="hidden md:flex" />
      <AdBanner type="160x300" adKey={process.env.NEXT_PUBLIC_AD_SIDEBAR_160X300} className="hidden xl:flex" />
    </div>
    <AdBanner type="300x250" adKey={process.env.NEXT_PUBLIC_AD_BANNER_300X250} className="md:hidden" />
  </section>;
}
export function PageBottomAds() { return <AdBanner type="728x90" adKey={process.env.NEXT_PUBLIC_AD_BANNER_728X90} className="my-8 hidden md:flex" />; }
