import { ArrowRight, EnterIcon, MicIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-[820px] px-6 pt-14 pb-8 text-center">
      <a
        href="#start"
        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-[13px] text-neutral-700 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur hover:bg-white"
      >
        Get started for free
        <ArrowRight className="h-3.5 w-3.5" />
      </a>

      <h1 className="mt-6 font-serif text-[68px] leading-[1.05] tracking-[-0.02em] text-neutral-900 md:text-[84px]">
        AI that works for you
      </h1>

      <p className="mt-4 text-[17px] text-neutral-500">
        Automate your work across apps, just by asking.
      </p>

      <div className="mx-auto mt-9 w-full max-w-[720px]">
        <label className="group relative block rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] transition focus-within:border-neutral-300 focus-within:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-8px_rgba(0,0,0,0.12)]">
          <textarea
            rows={3}
            placeholder="Delegate a task or ask a question..."
            className="block w-full resize-none rounded-2xl bg-transparent px-5 pt-4 pb-14 text-[15px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 px-3 pb-3">
            <button
              type="button"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
              aria-label="Voice"
            >
              <MicIcon className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white transition hover:bg-neutral-800"
              aria-label="Submit"
            >
              <EnterIcon className="h-4 w-4" />
            </button>
          </div>
        </label>
      </div>
    </section>
  );
}
