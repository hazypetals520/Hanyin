export type ContactPlatform =
  | 'github'
  | 'whatsapp'
  | 'email'
  | 'instagram'
  | 'linkedin'
  | 'spotify';

export interface ContactLinkItem {
  id: string;
  platform: ContactPlatform;
  displayName: string;
  href: string;
  accessibleLabel: string;
  external: boolean;
}
