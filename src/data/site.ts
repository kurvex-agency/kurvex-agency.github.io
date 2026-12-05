import type { Lang } from '../i18n/ui';

// Everything about the business that appears on the site lives here.
// Phone numbers, social links and the address can be changed in this one file.

export const site = {
  name: 'Kurvex',
  legalName: 'Kurvex Agency',
  city: 'Sulaymaniyah',
  region: 'Kurdistan',
  countryCode: 'IQ',
  /** Studio location for the map link and structured data. */
  geo: { lat: 35.5558, lng: 45.4351 },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sulaymaniyah',

  phones: [
    { display: '0772 105 3226', e164: '+9647721053226' },
    { display: '0750 315 8185', e164: '+9647503158185' },
  ],

  /** The number that receives the website brief. Digits only, with country code. */
  whatsapp: '9647721053226',

  social: [{ name: 'Instagram', handle: '@kurvex_agency', url: 'https://www.instagram.com/kurvex_agency/' }],
};

/** Site root with a trailing slash, so links work on GitHub project pages too. */
export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Build a link inside one language, e.g. href('ku', 'about/'). */
export const href = (lang: Lang, path = '') => `${home}${lang}/${path}`;

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
