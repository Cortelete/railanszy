import { LucideIcon } from 'lucide-react';

export enum LinkType {
  EXTERNAL = 'EXTERNAL',
  MODAL_WHO = 'MODAL_WHO',
  MODAL_WHATSAPP = 'MODAL_WHATSAPP',
  MODAL_EMAIL = 'MODAL_EMAIL'
}

export interface SocialLink {
  id: string;
  label: string;
  subLabel?: string;
  icon: LucideIcon;
  type: LinkType;
  url?: string; // For EXTERNAL
  color?: string; // Specific brand color override
}

export interface WhatsappFormData {
  name: string;
  observation: string;
}

export interface DeveloperFormData {
  name: string;
}

export interface Verse {
  text: string;
  reference: string;
}