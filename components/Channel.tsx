import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Reveal } from '@/components/primitives';
import { CHANNEL } from '@/lib/content';
import { EASE, VIEWPORT } from '@/lib/motion';

/*
 * "Data, Unfiltered": the creative side, in the channel's own notebook style.
 * It is the only section that uses ruled paper and handwriting, so it reads as
 * a deliberate change of voice rather than the site's default look.
 */

const PLATFORM_ICON = {
  youtube: { Icon: Youtube, color: '#E62117' },
  instagram: { Icon: Instagram, color: '#D6246E' },
  linkedin: { Icon: Linkedin, color: '#0A66C2' },
} as const;

// A few degrees of tilt so the covers sit like prints pinned to the page.
const TILT = [-1.2, 0.8, -0.6, 1, -0.9, 0.6];

// Episodes go out on Instagram first.
const INSTAGRAM = CHANNEL.platforms.find((p) => p.key === 'instagram')!;
const isOut = (iso: string) => Date.now() >= Date.parse(iso);

const Channel: React.FC = () => {
  return (
    <section id="channel" className="ruled relative overflow-hidden py-16 text-fg md:py-32" aria-labelledby="channel-title">
      <div className="shell">
        <Reveal className="label flex items-center gap-4 opacity-70">
          <span>(05)</span>
          <span>Off the spreadsheet</span>
          <span aria-hidden className="h-px flex-1 bg-current opacity-25" />
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <div className="flex items-center gap-4 md:gap-6">
              <motion.img
                src={CHANNEL.avatar}
                alt="Mahesh holding an open book, the channel's profile picture"
                width={360}
                height={360}
                loading="lazy"
                decoding="async"
                className="size-20 shrink-0 rounded-full border-2 border-fg md:size-28"
                initial={{ rotate: -12, scale: 0.8, opacity: 0 }}
                whileInView={{ rotate: -4, scale: 1, opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.8, ease: EASE }}
              />
              <div>
                <p className="hand text-2xl text-accent-ink md:text-3xl">pause &amp; guess?</p>
                <h2 id="channel-title" className="hand text-[clamp(3rem,8vw,6.5rem)] leading-[0.9]">
                  <span className="accent-word px-1">{CHANNEL.name}</span>
                </h2>
              </div>
            </div>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[52ch] text-lead text-muted">
                <span className="font-medium text-fg">{CHANNEL.tagline}</span> {CHANNEL.intro}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="md:col-span-4">
            <ul className="grid gap-2">
              {CHANNEL.platforms.map((p) => {
                const { Icon, color } = PLATFORM_ICON[p.key as keyof typeof PLATFORM_ICON];
                return (
                  <li key={p.key}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-fg/15 bg-ink-2 px-4 py-3 shadow-[3px_3px_0_0_var(--color-fg)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-fg)]"
                    >
                      <Icon aria-hidden size={22} strokeWidth={1.75} style={{ color }} />
                      <span className="flex-1">
                        <span className="block font-medium">{p.cta}</span>
                        <span className="block text-sm text-muted">
                          {p.label} · {p.handle}
                        </span>
                      </span>
                      <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Episodes: a sideways shelf on phones, a grid of pinned prints on wider screens */}
        <div className="mt-14 flex items-baseline justify-between gap-6 md:mt-20">
          <p className="label text-faint">Latest episodes</p>
          <p aria-hidden className="hand text-lg text-accent-ink sm:hidden">swipe →</p>
          <p className="hand hidden text-xl text-accent-ink sm:block">every fact checked against its original source ✓</p>
        </div>
        <ul className="bleed mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pt-2 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 xl:grid-cols-6 xl:gap-5">
          {CHANNEL.episodes.map((e, i) => (
            <motion.li
              key={e.slug}
              className="w-[68vw] max-w-[17rem] shrink-0 snap-start md:w-auto md:max-w-none"
              initial={{ opacity: 0, y: 24, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: TILT[i % TILT.length] }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: 0.06 * i }}
            >
              <a
                href={INSTAGRAM.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-lg border border-fg/15 bg-ink-2 p-2 shadow-[0_12px_30px_-18px_rgba(30,33,40,0.45)] transition-transform duration-300 ease-out-expo hover:-translate-y-1 hover:rotate-0"
              >
                <span className="relative block overflow-hidden rounded-md">
                  <img
                    src={`/channel/poster-${e.slug}.webp`}
                    alt={`Episode cover: ${e.title}`}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/5] w-full object-cover"
                  />
                  <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-fg/0 transition-colors duration-300 group-hover:bg-fg/15">
                    <span className="flex size-12 scale-75 items-center justify-center rounded-full bg-[#E62117] text-white opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                  </span>
                </span>
                <span className="block px-1.5 pt-3 pb-1.5">
                  <span className="flex items-center justify-between gap-2">
                    <span className="label text-faint">{e.topic}</span>
                    <span className="hand whitespace-nowrap rounded-full bg-accent px-2 text-base leading-6 text-fg">{isOut(e.out) ? 'watch' : 'coming soon'}</span>
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-muted">
                    <span className="font-medium text-fg">The lesson:</span> {e.lesson}
                  </span>
                </span>
                <span className="sr-only">{isOut(e.out) ? 'Out now' : 'Coming soon'}. Opens the Instagram profile in a new tab</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Channel;
