export type AwardAccent = 'lime' | 'sky' | 'coral';

export interface AwardItem {
  id: string;
  number: string;
  rank: string;
  title: string;
  description?: string;
  certificateStatus?: string;
  certificateUrl?: string;
  certificateLabel?: string;
  instagramUrl?: string;
  accent: AwardAccent;
  image?: string;
  imageAlt?: string;
}
