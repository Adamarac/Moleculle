export const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT ?? '';
export const ADSENSE_SLOT_MAIN = import.meta.env.VITE_ADSENSE_SLOT_MAIN ?? '';
export const adsEnabled = ADSENSE_CLIENT.startsWith('ca-pub-');
