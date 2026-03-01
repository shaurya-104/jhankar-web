"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function SchedulePage() {
    // State to track which day is currently active (Defaults to Day 1)
    const [activeDay, setActiveDay] = useState(1);

    // The full schedule data organized by day
    const scheduleData: Record<number, { title: string; time: string; location: string; category: string }[]> = {
        1: [
            { title: "Ignite Hackathon (Starts)", time: "10:00 AM", location: "UIET Block 2", category: "Academic" },
            { title: "Event 2", time: "11:00 AM", location: "Student Centre", category: "Cultural" },
            { title: "Event 3", time: "02:00 PM", location: "University Ground", category: "Sports" },
            { title: "Event 4", time: "04:00 PM", location: "Sports Complex", category: "Sports" },
        ],
        2: [
            { title: "Event 1", time: "09:00 AM", location: "University Ground", category: "Sports" },
            { title: "Event 2", time: "12:00 PM", location: "Law Auditorium", category: "Academic" },
            { title: "Event 3", time: "03:00 PM", location: "Computer Labs", category: "Academic" },
            { title: "Event 4", time: "07:00 PM", location: "Main Stage", category: "Cultural" },
        ],
        3: [
            { title: "Event 1", time: "10:00 AM", location: "Seminar Hall", category: "Academic" },
            { title: "Event 2", time: "04:00 PM", location: "University Ground", category: "Sports" },
            { title: "Event 3", time: "06:00 PM", location: "Main Stage", category: "Cultural" },
            { title: "Event 4", time: "08:00 PM", location: "Main Stage", category: "Cultural" },
        ],
        4: [
            { title: "Event 1", time: "11:00 AM", location: "Law Auditorium", category: "General" },
            { title: "Event 2", time: "02:00 PM", location: "Main Stage", category: "General" },
            { title: "Event 3", time: "07:00 PM", location: "Main Stage", category: "Cultural" },
        ]
    };

    const days = [1, 2, 3, 4];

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

            {/* HERO SECTION */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 pt-40">
                <div className="text-center mb-16 animate-fade-in">
                    <h3 className="text-[#E6C36A] text-sm uppercase tracking-[4px] mb-4">The Complete Itinerary</h3>
                    <h1 className="font-[var(--font-playfair)] text-5xl md:text-7xl text-white mb-6">Event Schedule</h1>
                    <div className="h-1 w-24 bg-[#E6C36A] mx-auto"></div>
                </div>

                {/* HORIZONTAL DAY TABS (Scrollable on Mobile) */}
                <div className="flex overflow-x-auto md:justify-center gap-4 mb-12 pb-4 w-full snap-x scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                    {days.map((day) => (
                        <button
                            key={day}
                            onClick={() => setActiveDay(day)}
                            className={`flex-shrink-0 snap-center px-8 py-3 text-sm tracking-[2px] uppercase font-semibold transition-all duration-300 border ${activeDay === day
                                    ? "bg-[#E6C36A] text-[#2D090E] border-[#E6C36A]"
                                    : "bg-transparent text-[#E6C36A] border-[#E6C36A]/30 hover:border-[#E6C36A]"
                                }`}
                        >
                            Day {day}
                        </button>
                    ))}
                </div>

                {/* DYNAMIC EVENT LISTING */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                    {scheduleData[activeDay]?.map((event, index) => (
                        <div
                            key={index}
                            className="group relative bg-[#3d0d14]/40 border border-[#E6C36A]/10 p-6 hover:border-[#E6C36A]/50 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[#E6C36A] text-[10px] uppercase tracking-[2px] border border-[#E6C36A]/20 px-2 py-1 rounded-sm">
                                    {event.category}
                                </span>
                                <span className="text-[#FDF8ED]/50 text-xs tracking-widest uppercase">{event.time}</span>
                            </div>

                            <h4 className="text-[#FDF8ED] font-[var(--font-playfair)] text-2xl mt-4 mb-2">{event.title}</h4>

                            <div className="flex items-center gap-2 mt-4 text-[#FDF8ED]/40 text-xs uppercase tracking-wider">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-[#E6C36A]">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                                {event.location}
                            </div>

                            {/* Decorative line effect on hover */}
                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E6C36A] group-hover:w-full transition-all duration-700"></div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Global CSS to hide scrollbar for the horizontal tabs but keep functionality */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}} />
        </main>
    );
}