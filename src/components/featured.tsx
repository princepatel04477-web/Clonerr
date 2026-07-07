import type { ReactNode } from "react";
import {
  BriefcaseIcon,
  DocIcon,
  HeartIcon,
  MailIcon,
  PodcastIcon,
  SearchIcon,
  StarIcon,
  TrendingIcon,
} from "./icons";

type Tab = { label: string; icon: ReactNode; active?: boolean };

const tabs: Tab[] = [
  { label: "Featured", icon: <StarIcon className="h-3.5 w-3.5" />, active: true },
  { label: "Productivity", icon: <TrendingIcon className="h-3.5 w-3.5" /> },
  { label: "Creative", icon: <BriefcaseIcon className="h-3.5 w-3.5" /> },
  { label: "Lifestyle", icon: <HeartIcon className="h-3.5 w-3.5 text-rose-500" /> },
];

function ResearchArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(251,113,133,0.25),transparent_55%)]" />
      <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-neutral-700 shadow-sm backdrop-blur">
        <SearchIcon className="h-5 w-5" />
      </div>
      <div className="absolute bottom-6 left-6 right-6 space-y-2">
        <div className="h-2 w-2/3 rounded-full bg-white/70" />
        <div className="h-2 w-1/2 rounded-full bg-white/50" />
        <div className="h-2 w-3/5 rounded-full bg-white/40" />
      </div>
    </div>
  );
}

function PodcastArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(52,211,153,0.25),transparent_55%)]" />
      <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-neutral-700 shadow-sm backdrop-blur">
        <PodcastIcon className="h-5 w-5" />
      </div>
      <div className="absolute bottom-8 left-6 right-6 flex items-end gap-1">
        {[10, 22, 34, 18, 40, 28, 46, 30, 22, 38, 26, 44, 20, 32].map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full bg-emerald-400/70"
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
      <div className="absolute bottom-3 left-6 flex items-center gap-1.5 text-[11px] text-neutral-500">
        <span className="inline-block h-3 w-3 rounded-full bg-emerald-500" />
        0:13
      </div>
    </div>
  );
}

function InboxArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-violet-50 via-fuchsia-50 to-rose-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.22),transparent_55%)]" />
      <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-neutral-700 shadow-sm backdrop-blur">
        <MailIcon className="h-5 w-5" />
      </div>
      <div className="absolute inset-x-6 bottom-6 space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-md bg-white/80 px-2 py-1.5 shadow-sm backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
            <span className="h-1.5 w-1/2 rounded-full bg-neutral-300" />
            <span className="ml-auto h-1.5 w-6 rounded-full bg-neutral-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MeetingArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-sky-50 via-indigo-50 to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.22),transparent_55%)]" />
      <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-neutral-700 shadow-sm backdrop-blur">
        <DocIcon className="h-5 w-5" />
      </div>
      <div className="absolute inset-x-6 bottom-6 space-y-2 rounded-md bg-white/80 p-3 shadow-sm backdrop-blur">
        <div className="h-1.5 w-2/3 rounded-full bg-neutral-300" />
        <div className="h-1.5 w-1/2 rounded-full bg-neutral-200" />
        <div className="h-1.5 w-3/5 rounded-full bg-neutral-200" />
        <div className="h-1.5 w-2/5 rounded-full bg-neutral-200" />
      </div>
    </div>
  );
}

type Card = { title: string; description: string; art: ReactNode };

const cards: Card[] = [
  {
    title: "Research & Summarize",
    description: "Condenses a research topic into an engaging document",
    art: <ResearchArt />,
  },
  {
    title: "Generate Podcast",
    description: "Creates a podcast episode on your chosen topic",
    art: <PodcastArt />,
  },
  {
    title: "Inbox cleaner",
    description: "Finds marketing spam in your inbox and unsubscribes",
    art: <InboxArt />,
  },
  {
    title: "Meeting prep",
    description: "Researches attendees before your next meeting",
    art: <MeetingArt />,
  },
];

export function Featured() {
  return (
    <section id="features" className="relative mx-auto w-full max-w-[820px] px-6 pb-24">
      <div className="mx-auto flex flex-wrap items-center justify-center gap-2 pb-10">
        {tabs.map((t) => (
          <button
            key={t.label}
            className={
              t.active
                ? "inline-flex items-center gap-1.5 rounded-full border border-neutral-900 bg-neutral-900 px-3 py-1.5 text-[13px] text-white"
                : "inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[13px] text-neutral-700 hover:border-neutral-300"
            }
          >
            <span className={t.active ? "text-white" : "text-neutral-500"}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="text-[15px] font-medium text-neutral-900">Featured</h2>
        <p className="text-[13px] text-neutral-500">Explore what Instruct can do</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <a
            key={c.title}
            href="#"
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)] transition hover:border-neutral-300 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.12)]"
          >
            <div className="mb-4">
              <h3 className="text-[15px] font-medium text-neutral-900">{c.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">
                {c.description}
              </p>
            </div>
            <div className="aspect-[16/10] w-full">{c.art}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
