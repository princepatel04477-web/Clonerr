import Link from "next/link";
import { LogoMark } from "./icons";

export function Header() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 py-5">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-medium">
          <LogoMark className="h-5 w-5 text-neutral-900" />
          <span>Instruct</span>
        </Link>
        <nav className="hidden items-center gap-6 text-[14px] text-neutral-700 md:flex">
          <a href="#features" className="hover:text-neutral-900">Features</a>
          <a href="#blog" className="hover:text-neutral-900">Blog</a>
        </nav>
      </div>
      <div className="flex items-center gap-2 text-[14px]">
        <a href="#talk" className="hidden rounded-full px-3 py-1.5 text-neutral-700 hover:text-neutral-900 md:inline-flex">
          Talk to us
        </a>
        <a href="#login" className="hidden rounded-full px-3 py-1.5 text-neutral-700 hover:text-neutral-900 md:inline-flex">
          Log in
        </a>
        <a
          href="#start"
          className="inline-flex items-center rounded-full bg-neutral-900 px-4 py-2 text-white shadow-sm transition hover:bg-neutral-800"
        >
          Get started
        </a>
      </div>
    </header>
  );
}
