"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative w-full overflow-hidden font-[var(--font-inter)]">

      {/* Background Mandalas - Decorative */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] opacity-10 rotate-12 pointer-events-none">
        <img src="https://img.freepik.com/free-vector/luxury-mandala-background-with-golden-arabesque-pattern-arabic-islamic-east-style_1159-12239.jpg" alt="mandala" className="w-full h-full object-contain invert" />
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 w-full z-50 bg-[#2D090E]/60 backdrop-blur-md border-b border-[#E6C36A]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Text Branding (Replaced Logo) */}
          <a href="#" className="hover:opacity-80 transition-opacity">
            <span className="font-[var(--font-playfair)] text-xl md:text-2xl font-bold tracking-tighter text-[#E6C36A]">
              JHANKAAR <span className="text-white/50 font-light">'26</span>
            </span>
          </a>

          {/* Simplified Navigation */}
          <nav className="flex gap-10 text-[13px] uppercase tracking-[2px] font-semibold text-[#FDF8ED]/80">
            <a href="#events" className="hover:text-[#E6C36A] transition-colors">Events</a>
            <a href="#" className="hover:text-[#E6C36A] transition-colors">Sponsors</a>
          </nav>

          {/* Empty div to keep the flex spacing balanced */}
          <div className="hidden md:block w-[100px]"></div>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">

        {/* The Text Title */}
        <div className="mb-4 animate-fade-in relative mt-10">
          <div className="absolute inset-0 bg-[#E6C36A] blur-[120px] opacity-10 rounded-full"></div>
          <h1 className="relative z-10 font-[var(--font-playfair)] text-6xl md:text-9xl text-[#E6C36A] font-bold tracking-tight drop-shadow-xl">
            JHANKAAR <br className="md:hidden" />
            <span className="text-white/80 font-light text-5xl md:text-8xl">'26</span>
          </h1>
        </div>

        <div className="max-w-4xl mt-6">
          <h2 className="text-[#E6C36A] font-[var(--font-playfair)] italic text-2xl md:text-3xl mb-4">
            "From Screens to Scene"
          </h2>
          <p className="mt-6 text-lg md:text-xl text-[#FDF8ED]/70 leading-relaxed max-w-2xl mx-auto font-light">
            Panjab University’s cultural expression — where digital creativity
            transforms into live performance, and imagination finds its voice.
          </p>

          <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center">
            {/* Updated Link to go to the new schedule page */}
            <Link href="/schedule" className="bg-[#E6C36A] text-[#2D090E] px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform">
              Explore Schedule
            </Link>
            <a
              href="https://www.instagram.com/reel/DU8dVJzjwv6/?igsh=emdjMXpydGE0OWJ6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/20 bg-white/5 backdrop-blur-sm text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all"
            >
              Watch Teaser
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#E6C36A] to-transparent"></div>
        </div>
      </section>

      {/* ================= ABOUT (The Heritage Section) ================= */}
      <section className="relative bg-[#24070A] py-32 px-6 border-y border-[#E6C36A]/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-[#E6C36A] text-sm uppercase tracking-[4px] mb-4 block">The Legacy</h3>
            <h2 className="font-[var(--font-playfair)] text-5xl text-white mb-8 leading-tight">
              A Symphony of <br /> <span className="italic text-[#E6C36A]">Tradition & Talent</span>
            </h2>
            <p className="text-lg text-[#FDF8ED]/60 leading-relaxed mb-6">
              Rooted in the rich heritage of Punjab and shaped by modern artistic expression,
              Jhankaar is more than just a fest—it's a movement.
            </p>
            <p className="text-lg text-[#FDF8ED]/60 leading-relaxed">
              We bring together over 50+ colleges to compete in a grand spectacle of
              music, dance, and literary arts.
            </p>
          </div>

          {/* Empty Square Placeholder */}
          <div className="relative aspect-square border border-[#E6C36A]/30 p-4">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#E6C36A]"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#E6C36A]"></div>
            <div className="w-full h-full bg-[#1a0406] flex items-center justify-center p-8 overflow-hidden relative text-[#E6C36A]/20 text-center uppercase tracking-widest text-sm">

            </div>
          </div>
        </div>
      </section>

      {/* ================= PERFORMANCE CATEGORIES ================= */}
      <section id="events" className="py-32 px-6 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-[var(--font-playfair)] text-5xl text-[#E6C36A] mb-4">The Grand Events</h2>
            <div className="h-1 w-24 bg-[#E6C36A] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Academic Events", desc: "Intellectual & Educational", link: "/events/academic" },
              { title: "Sports Events", desc: "Athletics & Competitions", link: "/events/sports" },
              { title: "Cultural Events", desc: "Arts, Music & Performance", link: "/events/cultural" },
            ].map((item, i) => (
              <Link
                href={item.link}
                key={i}
                className="block group relative bg-[#3d0d14]/40 border border-[#E6C36A]/10 p-10 hover:border-[#E6C36A]/50 transition-all duration-500 overflow-hidden cursor-pointer"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#E6C36A]/5 rounded-bl-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform"></div>
                <h4 className="text-[#E6C36A] font-[var(--font-playfair)] text-3xl mb-2">{item.title}</h4>
                <p className="text-[#FDF8ED]/50 uppercase text-xs tracking-widest">{item.desc}</p>
                <div className="mt-8 h-[1px] w-0 bg-[#E6C36A] group-hover:w-full transition-all duration-700"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-16 text-center bg-[#1a0406] border-t border-[#E6C36A]/10">

        {/* Text Branding (Replaced Logo) */}
        <div className="mb-8 font-[var(--font-playfair)] text-3xl text-[#E6C36A]">
          Jhankaar 2026
        </div>

        {/* Updated Social Links */}
        <div className="flex justify-center mb-8 text-[#FDF8ED]/40 uppercase text-[10px] tracking-[3px]">
          <a
            href="https://www.instagram.com/jhankaar_26?igsh=cng0aWY0eWQ1bHIy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
        </div>

        <p className="text-xs text-[#FDF8ED]/30 tracking-widest mb-4">
          © PANJAB UNIVERSITY CHANDIGARH • JHANKAAR 2026
        </p>

        {/* Your Signature */}
        <div className="pt-4 border-t border-white/5 max-w-[200px] mx-auto">
          <p className="text-[10px] text-[#FDF8ED]/20 tracking-[2px] uppercase">
            <span className="text-[#E6C36A]/60 font-semibold"></span>
          </p>
        </div>
      </footer>
    </main>
  );
}