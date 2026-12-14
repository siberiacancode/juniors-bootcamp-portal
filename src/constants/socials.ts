import { GithubIcon, TelegramIcon, TwitchIcon, YoutubeIcon } from '@/components/icons';

import { LINKS } from './links';

export const SOCIALS = [
  {
    href: LINKS.SOCIAL.GITHUB,
    Icon: GithubIcon,
    alt: 'footer.social.github.alt'
  },
  {
    href: LINKS.SOCIAL.TELEGRAM,
    Icon: TelegramIcon,
    alt: 'footer.social.telegram.alt'
  },
  {
    href: LINKS.SOCIAL.TWITCH,
    Icon: TwitchIcon,
    alt: 'footer.social.twitch.alt'
  },
  {
    href: LINKS.SOCIAL.YOUTUBE,
    Icon: YoutubeIcon,
    alt: 'footer.social.youtube.alt'
  }
] as const;
