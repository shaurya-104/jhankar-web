"use client";
import Link from "next/link";

export default function AcademicEventsPage() {
    const events = [
        {
            title: "Ignite Hackathon",
            time: "Day 1 • 10:00 AM",
            desc: "A 24-hour coding marathon to build innovative tech solutions.",
            link: "https://astryx-studio.vercel.app/hackathons"
        },
        {
            title: "Event 2",
            time: "Day 2 • 12:00 PM",
            desc: "....",
            link: "#"
        },
        {
            title: "Event 3",
            time: "Day 2 • 03:00 PM",
            desc: "....",
            link: "#"
        },
        {
            title: "Event 4",
            time: "Day 3 • 10:00 AM",
            desc: "....",
            link: "#"
        }
    ];

    return (
        <main className="relative w-full min-h-screen overflow-hidden font-[var(--font-inter)] pb-20">
            {/* Background Mandalas */}
            <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] opacity-5 rotate-12 pointer-events-none z-0">
                <img src="https://img.freepik.com/free-vector/luxury-mandala-background-with-golden-arabesque-pattern-arabic-islamic-east-style_1159-12239.jpg" alt="mandala" className="w-full h-full object-contain invert" />
            </div>

            {/* NAVBAR */}
            <header className="fixed top-0 w-full z-50 bg-[#2D090E]/80 backdrop-blur-md border-b border-[#E6C36A]/20">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link href="/" className="hover:opacity-80 transition-opacity">
                        <span className="font-[var(--font-playfair)] text-xl md:text-2xl font-bold tracking-tighter text-[#E6C36A]">
                            JHANKAAR <span className="text-white/50 font-light">'26</span>
                        </span>
                    </Link>
                    <Link href="/" className="text-[13px] uppercase tracking-[2px] font-semibold text-[#FDF8ED]/80 hover:text-[#E6C36A] transition-colors">
                        Back to Home
                    </Link>
                </div>
            </header>

            {/* HERO & CONTENT */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40">
                <div className="text-center mb-16 animate-fade-in">
                    <h3 className="text-[#E6C36A] text-sm uppercase tracking-[4px] mb-4">Intellectual & Educational</h3>
                    <h1 className="font-[var(--font-playfair)] text-5xl md:text-7xl text-white mb-6">Academic Events</h1>
                    <div className="h-1 w-24 bg-[#E6C36A] mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {events.map((item, i) => (
                        <div key={i} className="group bg-[#3d0d14]/60 border border-[#E6C36A]/10 p-8 hover:border-[#E6C36A]/40 transition-all duration-300">
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="text-[#E6C36A] font-[var(--font-playfair)] text-2xl md:text-3xl">{item.title}</h4>
                                <span className="text-[#FDF8ED]/40 text-xs tracking-widest uppercase text-right w-32">{item.time}</span>
                            </div>
                            <p className="text-[#FDF8ED]/70 leading-relaxed mb-8">{item.desc}</p>
                            <a
                                href={item.link}
                                target={item.link !== "#" ? "_blank" : "_self"}
                                rel={item.link !== "#" ? "noopener noreferrer" : ""}
                                className="inline-block text-[10px] uppercase tracking-[3px] text-[#E6C36A] border border-[#E6C36A]/30 px-6 py-2 hover:bg-[#E6C36A] hover:text-[#2D090E] transition-all"
                            >
                                Register
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}