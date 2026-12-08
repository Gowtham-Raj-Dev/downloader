// AdMaven banner codes for downloader.codelove.in (account 907803).
// Banner placements only: no popunder, floater, redirect or push. Those open new tabs or cover the page.
// Paste each banner zone's script src (from the AdMaven dashboard) into its slot.
// An empty slot renders nothing on the live site; on localhost (or with ?ads=preview) it shows a dashed
// placeholder so the placement can be checked.
// Never use the models.codelove.in codes here, and never put AdMaven on codelove.in (AdSense review).

export type AdSlotName = 'top' | 'middle' | 'results' | 'bottom';

export type AdSlot = { src: string; label: string; width: number; height: number; mobileHeight: number };

export const ADMAVEN_BANNERS: Record<AdSlotName, AdSlot> = {
  // Under the paste box / tool hero, before the guide. Never between the input and its Download button.
  top: { src: '', label: 'Top banner', width: 728, height: 90, mobileHeight: 100 },
  // Between content sections on the home page.
  middle: { src: '', label: 'Middle banner', width: 728, height: 90, mobileHeight: 250 },
  // Under the fetched videos/images, after the user has their downloads.
  results: { src: '', label: 'Results banner', width: 728, height: 90, mobileHeight: 100 },
  // Above the footer, on every page.
  bottom: { src: '', label: 'Bottom banner', width: 728, height: 90, mobileHeight: 100 },
};
