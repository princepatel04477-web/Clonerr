import { Featured } from "@/components/featured";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(167, 220, 197, 0.55) 0%, rgba(210, 234, 220, 0.35) 30%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] mix-blend-multiply opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(120, 170, 140, 0.18), transparent 50%), radial-gradient(circle at 80% 20%, rgba(180, 210, 190, 0.22), transparent 55%), radial-gradient(circle at 60% 50%, rgba(200, 225, 205, 0.2), transparent 50%)",
        }}
      />
      <div className="relative z-10">
        <Header />
        <Hero />
        <Featured />
      </div>
    </main>
  );
}
