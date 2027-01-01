// Link preview settings for this website.
import { firm } from '../data/firm';

export const og = {
  siteUrl: firm.url,
  siteName: firm.name,
  locale: 'en_IN',
  trailingSlash: true, // live URLs are /about/, not /about
  defaultAlt: `${firm.name}: strategic litigation and advisory for a changing India, with a line drawing of a domed courthouse`,
  twitterSite: '', // '@handle', or leave empty
};
