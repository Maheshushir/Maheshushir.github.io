import React from 'react';
import { Github, Instagram, Linkedin, Youtube } from 'lucide-react';
import { CONTACT } from '@/lib/content';
import { cn } from '@/lib/utils';

// One place for the profile links, so the hero, channel section and footer stay in step.
export const SOCIALS = [
  { label: 'LinkedIn', href: CONTACT.linkedin, Icon: Linkedin, color: '#0A66C2' },
  { label: 'YouTube', href: CONTACT.youtube, Icon: Youtube, color: '#E62117' },
  { label: 'Instagram', href: CONTACT.instagram, Icon: Instagram, color: '#D6246E' },
  { label: 'GitHub', href: CONTACT.github, Icon: Github, color: '#1E2128' },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex items-center gap-2', className)} aria-label="Profiles">
      {SOCIALS.map(({ label, href, Icon, color }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex size-11 items-center justify-center rounded-full border border-line bg-ink-2 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-fg"
          >
            <Icon aria-hidden size={18} strokeWidth={1.75} style={{ color }} />
            <span className="sr-only">{label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
