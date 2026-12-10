// The organisations a project was done with or for, shown as a logo row under the page title.
// A project lists their ids in `partners`. An organisation without a logo file gets a line icon and its name.
import type { ImageMetadata } from 'astro';
import plastalMark from '../assets/logos/plastal-mark.png';
import eoRobotics from '../assets/logos/eo-robotics.png';
import americanSpaces from '../assets/logos/american-spaces.png';
import cbu from '../assets/logos/copperbelt-university.png';
import unipod from '../assets/logos/unipod.png';
import robocoreSvg from '../assets/logos/robocore.svg?raw';
import cbuClubSvg from '../assets/logos/cbu-robotics-club.svg?raw'; // the club's gear logo, from Fred's Figma (Logo_SVG)

export interface Partner {
  name: string;
  logo?: ImageMetadata; // a picture logo
  svg?: string; // or an inline SVG logo
  icon?: string; // or no logo: an icon from src/assets/icons plus the name
  named?: boolean; // a small mark that needs the name written beside it
  big?: boolean; // a logo-only SVG drawn at the full picture-logo height
}

const inlineSvg = (raw: string) =>
  raw.replace(/<svg[^>]*>/, (tag) =>
    tag.replace(/\s(?:width|height)="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true" focusable="false"'),
  );

export const partners: Record<string, Partner> = {
  robocore: {
    name: 'RoboCore',
    svg: robocoreSvg.replace(/<svg[^>]*>/, (tag) =>
      tag.replace(/\s(?:width|height)="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true" focusable="false"'),
    ),
  },
  plastal: { name: 'Plastal-Bot Builders', logo: plastalMark, named: true },
  'eo-robotics': { name: 'EO Robotics', logo: eoRobotics },
  cbu: { name: 'The Copperbelt University', logo: cbu },
  'cbu-robotics-club': { name: 'CBU Robotics Club', svg: inlineSvg(cbuClubSvg), big: true }, // logo only (Fred 2026-12-10)
  unipod: { name: 'Mukuba UniPod', logo: unipod },
  'american-spaces': { name: 'American Spaces Zambia', logo: americanSpaces },
  trident: { name: 'Trident College', icon: 'ui/school' },
  konkola: { name: 'Konkola Trust School', icon: 'ui/school' },
};
