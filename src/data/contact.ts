import type { ContactLinkItem } from '../types/contact';

export const contactCopy = {
  beforeLine1: 'Scroll down',
  beforeLine2: 'to say hello',
  headline: "Have an Idea?",
  headlineAccent: "Let's Connect",
  supporting:
    'Have an idea, a project, or just want to connect? Feel free to reach out.',
};

export const contactLinks: ContactLinkItem[] = [
  {
    id: 'contact-github',
    platform: 'github',
    displayName: 'GitHub',
    href: 'https://github.com/hazypetals520',
    accessibleLabel: 'Visit Hanin on GitHub (opens in a new tab)',
    external: true,
  },
  {
    id: 'contact-whatsapp',
    platform: 'whatsapp',
    displayName: 'WhatsApp',
    href: 'https://wa.me/6285802795766',
    accessibleLabel: 'Message Hanin on WhatsApp (opens in a new tab)',
    external: true,
  },
  {
    id: 'contact-email',
    platform: 'email',
    displayName: 'Email',
    href: 'mailto:haaninkhairunnisa@gmail.com',
    accessibleLabel: 'Send an email to Hanin',
    external: false,
  },
  {
    id: 'contact-instagram',
    platform: 'instagram',
    displayName: 'Instagram',
    href: 'https://www.instagram.com/h4951_/?srtk=MWY3dW45ZTRsMDllMQ==',
    accessibleLabel: 'Visit Hanin on Instagram (opens in a new tab)',
    external: true,
  },
  {
    id: 'contact-linkedin',
    platform: 'linkedin',
    displayName: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hanin-maryam-khairunnisa-775048439?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    accessibleLabel: 'Visit Hanin on LinkedIn (opens in a new tab)',
    external: true,
  },
  {
    id: 'contact-spotify',
    platform: 'spotify',
    displayName: 'Spotify',
    href: 'https://open.spotify.com/user/31f6pvmql5g6yoepg4klcdwfiu2u?si=6a830b307c204796',
    accessibleLabel: 'Visit Hanin on Spotify (opens in a new tab)',
    external: true,
  },
];
