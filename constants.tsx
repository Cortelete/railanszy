import { 
  Instagram, 
  Linkedin, 
  MessageCircle, 
  Mail, 
  User, 
  Pin,
  Smartphone
} from 'lucide-react';
import { SocialLink, LinkType, Verse } from './types';

// Developer Info
export const DEV_INFO = {
  name: "InteligenciArte.IA ✨",
  instagram: "@inteligenciarte.ia",
  whatsapp: "5541988710303",
  whatsappMessage: "Olá, vi o link da Rainlanszy e quero um site incrível igual! Meu nome é"
};

// Client Info
export const CLIENT_INFO = {
  name: "Rainlanszy",
  details: "19 anos | Parcerias",
  whatsapp: "61981053049",
  email: "railanszy@gmail.com",
  pinterest: "https://pin.it/5FNdI0zZ7",
  instagram: "https://www.instagram.com/railanszy/",
  tiktok: "https://www.tiktok.com/@railanszy"
};

// Bible Verses for rotation
export const VERSES: Verse[] = [
  { text: "Tudo posso naquele que me fortalece.", reference: "Filipenses 4:13" },
  { text: "O Senhor é o meu pastor; nada me faltará.", reference: "Salmos 23:1" },
  { text: "Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.", reference: "Colossenses 3:14" },
  { text: "Sejam fortes e corajosos. Não tenham medo.", reference: "Josué 1:9" },
  { text: "Pois onde estiver o seu tesouro, aí também estará o seu coração.", reference: "Mateus 6:21" }
];

// Links Configuration
export const LINKS: SocialLink[] = [
  {
    id: 'who-am-i',
    label: 'Quem sou Eu?',
    subLabel: 'Conheça minha história',
    icon: User,
    type: LinkType.MODAL_WHO,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    subLabel: '@railanszy',
    icon: Instagram,
    type: LinkType.EXTERNAL,
    url: CLIENT_INFO.instagram
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    subLabel: 'Vídeos Exclusivos',
    icon: Smartphone, 
    type: LinkType.EXTERNAL,
    url: CLIENT_INFO.tiktok
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    subLabel: 'Parcerias e Contato',
    icon: MessageCircle,
    type: LinkType.MODAL_WHATSAPP,
  },
  {
    id: 'email',
    label: 'Email',
    subLabel: 'Envie uma mensagem',
    icon: Mail,
    type: LinkType.MODAL_EMAIL,
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    subLabel: 'Inspirações',
    icon: Pin,
    type: LinkType.EXTERNAL,
    url: CLIENT_INFO.pinterest
  }
];