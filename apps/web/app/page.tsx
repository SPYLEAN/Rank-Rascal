import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { TeaserPlayer } from "@/components/TeaserPlayer";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { CONTACT_EMAIL, DISCORD_URL, contactHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Rascal Labs — Roblox game studio" },
  description:
    "Rascal Labs is an independent Roblox game studio. Our first game, Rascal Realms: Crownfall, is a co-op action RPG mystery in pre-production.",
  alternates: { canonical: "/" },
  openGraph: { title: "Rascal Labs — Roblox game studio", siteName: "Rascal Labs" },
};

const NAV = [
  { href: "#games", label: "Games" },
  { href: "#vision", label: "Vision" },
  { href: "#join", label: "Join us" },
  { href: "#contact", label: "Contact" },
] as const;

// Where we want to take the studio. Ambitions, stated as ambitions: no dates, no features promised.
const AMBITIONS = [
  { title: "Worlds that remember", copy: "Places that change because of what your squad did, and stay changed." },
  { title: "Stories you play together", copy: "Mysteries built for friends: argue over the clues, win as a crew." },
  { title: "A universe of Rascal games", copy: "Crownfall is the first. More worlds, more genres, one family of games." },
] as const;

const label = "text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold";
const heading = "font-display font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-cloud-white";

/**
 * rankrascal.lol: the Rascal Labs studio home. Image first, few words, one idea per section.
 * Each game lives on its own page (Rascal Realms at /rascal-realms). The Crownfall navbar and
 * intro are turned off here (see Navbar and the .studio-home CSS rule).
 */
export default function StudioHome() {
  return (
    <div className="studio-home overflow-x-hidden">
      {/* Hero: full-bleed Stickerwood, header floating on top. */}
      <section aria-labelledby="studio-title" className="relative isolate flex min-h-[100svh] flex-col">
        <Image src={BRAND_ASSETS.game.stickerwoodKeyArt} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[70%_50%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,9,16,.92)_0%,rgba(10,9,16,.6)_45%,rgba(10,9,16,.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(0deg,#121526,rgba(18,21,38,0))]" />

        <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(180deg,rgba(10,9,16,.85),rgba(10,9,16,0))]" />
        <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 sm:px-8 sm:py-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Rascal Labs home">
            <Image src={BRAND_ASSETS.insignias.razzMedallion} alt="" width={40} height={40} priority className="h-10 w-10" />
            <span className="font-display text-lg font-extrabold uppercase tracking-wide text-cloud-white">Rascal Labs</span>
          </Link>
          {/* Always visible: a row under the logo on phones, beside it on wider screens. */}
          <nav aria-label="Studio" className="order-last flex w-full items-center justify-between gap-2 sm:order-none sm:w-auto sm:justify-end sm:gap-8">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center text-sm font-bold uppercase tracking-wider text-cloud-white transition [text-shadow:0_1px_8px_rgba(0,0,0,.8)] hover:text-antique-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-16 sm:px-8 md:justify-center md:pb-24">
          <p className={label}>Independent Roblox game studio</p>
          <h1 id="studio-title" className={`${heading} mt-4 max-w-3xl text-[clamp(2.8rem,8vw,6rem)]`}>
            Games with a little mischief.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-cloud-white/85">
            We build story-driven co-op worlds on Roblox, in the open, with our players.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#games" className="action-primary">
              Our games <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#join" className="action-secondary bg-[#0b0912]/40 backdrop-blur-sm">
              Join us
            </a>
          </div>
        </div>
      </section>

      {/* Games */}
      <section id="games" aria-labelledby="games-title" className="scroll-mt-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={label}>Our games</p>
          <h2 id="games-title" className={`${heading} mt-3 text-4xl sm:text-5xl`}>Now in development</h2>

          <Link href="/rascal-realms" className="group relative mt-10 block aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[16/8]">
            <Image
              src={BRAND_ASSETS.media.poster}
              alt="Rascal Realms: Crownfall key art: a storybook kingdom of floating islands and waterfalls"
              fill
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
            />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,9,16,.92)_0%,rgba(10,9,16,.2)_55%,rgba(10,9,16,0)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <Image src={BRAND_ASSETS.titleLogo.small} alt="Rascal Realms: Crownfall" width={600} height={337} sizes="320px" className="h-auto w-[min(70%,20rem)]" />
              <p className="mt-3 max-w-lg text-cloud-white/85">
                A co-op action RPG mystery for 1–4 players. Read the evidence, expose the rules that lie. In pre-production.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-antique-gold">
                Explore the game <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
              </span>
            </div>
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-cloud-white/10 pb-6">
            <TeaserPlayer className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cloud-white/85 hover:text-cloud-white">
              <Play className="h-4 w-4" aria-hidden="true" /> Watch the Crownfall teaser
            </TeaserPlayer>
            <p className="text-sm text-cloud-white/60">More games are in the lab. We&apos;ll show them when they&apos;re ready.</p>
          </div>
        </div>
      </section>

      {/* Vision: the hype, kept honest. */}
      <section id="vision" aria-labelledby="vision-title" className="relative isolate scroll-mt-4 overflow-hidden py-20 md:py-28">
        <Image src={BRAND_ASSETS.game.fractureBeneathStickerwood} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#121526,rgba(18,21,38,.75)_30%,rgba(18,21,38,.75)_70%,#121526)]" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={label}>Where we&apos;re headed</p>
          <h2 id="vision-title" className={`${heading} mt-3 max-w-4xl text-[clamp(2.2rem,6vw,4.5rem)]`}>
            We&apos;re not here to make one game. We&apos;re here to build worlds.
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {AMBITIONS.map((item, index) => (
              <li key={item.title}>
                <span className="font-display text-5xl font-extrabold text-antique-gold/80">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-cloud-white">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-cloud-white/75">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Join the team / partner with us */}
      <section id="join" aria-label="Work with Rascal Labs" className="scroll-mt-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-10">
          <div>
            <p className={label}>Join our team</p>
            <h2 className={`${heading} mt-3 text-4xl sm:text-5xl`}>Make games with us.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-cloud-white/75">
              Builders, scripters, artists, writers and testers: apply to the Founders Guild and help shape what we make. It&apos;s a volunteer community
              role, not a job offer.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/community#guild" className="action-primary">
                Apply to the Founders Guild <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div>
            <p className={label}>Partner with us</p>
            <h2 className={`${heading} mt-3 text-4xl sm:text-5xl`}>Build something bigger.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-cloud-white/75">
              Creators, brands and studios: if you want to collaborate on a game, an event or content, we&apos;d like to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={contactHref("Partnership with Rascal Labs")} className="action-secondary" {...(CONTACT_EMAIL ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                Get in touch <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-4 border-t border-cloud-white/10 py-20 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-5">
            <Image src={BRAND_ASSETS.poses.heroPoint} alt="" width={768} height={780} sizes="96px" className="hidden h-24 w-24 flex-none object-contain sm:block" />
            <div>
              <p className={label}>Connect with us</p>
              <h2 id="contact-title" className={`${heading} mt-3 text-4xl sm:text-5xl`}>Say hello.</h2>
              {CONTACT_EMAIL ? (
                <a href={contactHref("Hello Rascal Labs")} className="mt-4 inline-block break-all font-display text-xl font-bold text-antique-gold hover:underline sm:text-2xl">
                  {CONTACT_EMAIL}
                </a>
              ) : (
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-display text-xl font-bold text-antique-gold hover:underline sm:text-2xl">
                  Message us on Discord <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <SocialLinks label="Rascal Labs on social media" />
        </div>
      </section>
    </div>
  );
}
