import React from 'react';
import { theme } from "@/components/Styles";
import Link from "next/link";
import { 
  HiOutlineUserGroup, 
  HiOutlineAcademicCap, 
  HiOutlineShieldCheck, 
  HiOutlineLightningBold 
} from "react-icons/hi";

export default function AboutPage() {
  const coreValues = [
    {
      icon: <HiOutlineUserGroup className="text-2xl" />,
      title: "Community Driven",
      desc: "Built exclusively for students to foster collaboration, group studying, and instant peer support."
    },
    {
      icon: <HiOutlineAcademicCap className="text-2xl" />,
      title: "Academic Excellence",
      desc: "Simplifying resource distribution, past questions sharing, and real-time exam updates."
    },
    {
      icon: <HiOutlineShieldCheck className="text-2xl" />,
      title: "Verified Updates",
      desc: "Ensuring high-quality announcements and notices vetted by trusted members of your campus grid."
    },
    {
      icon: <HiOutlineLightningBold className="text-2xl" />,
      title: "Seamless Network",
      desc: "Fast, accessible layouts meant to bridge communication gaps between different departments and levels."
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-[#121358] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* ================= HERO INTRO SECTION ================= */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight" style={{ color: theme.primaryColor }}>
            About Campus Link
          </h1>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Your centralized companion network designed to keep students connected, informed, and ahead of the academic curve.
          </p>
        </section>

        {/* ================= METRIC HIGHLIGHTS BANNER ================= */}
        <section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xl sm:text-3xl font-black" style={{ color: theme.secondaryColor }}>10k+</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 mt-1">Active Students</p>
          </div>
          <div className="border-x border-slate-100">
            <p className="text-xl sm:text-3xl font-black" style={{ color: theme.secondaryColor }}>5k+</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 mt-1">Resources Shared</p>
          </div>
          <div>
            <p className="text-xl sm:text-3xl font-black" style={{ color: theme.secondaryColor }}>24/7</p>
            <p className="text-xs sm:text-sm font-semibold text-slate-400 mt-1">Live Feed Updates</p>
          </div>
        </section>

        {/* ================= MISSION NARRATIVE ================= */}
        <section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold tracking-tight" style={{ color: theme.primaryColor }}>
            Our Mission
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Campus Link was created out of a need for clean, decentralized student infrastructure. We understand how crucial timely updates can be—whether it’s a sudden adjustment to an examination timetable or a peer-sourced solution to a complex engineering proof. Our goal is to consolidate the noise of scattered chat groups into a cohesive, beautifully structured database.
          </p>
        </section>

        {/* ================= CORE VALUES GRID ================= */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 text-center">
            Why Campus Link?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreValues.map((value, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-3 hover:shadow-md transition-shadow"
              >
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-inner"
                  style={{ color: theme.secondaryColor, backgroundColor: `${theme.secondaryColor}15` }}
                >
                  {value.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900">{value.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CALL TO ACTION FOOTER ================= */}
        <section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-8 text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold" style={{ color: theme.primaryColor }}>Ready to explore the feed?</h3>
            <p className="text-xs sm:text-sm text-slate-400">Jump right back into updates, notices, and resource channels.</p>
          </div>
          <Link 
            href="/feed" 
            className="inline-block px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-md transition-all hover:brightness-110 active:scale-[0.99]"
            style={{ backgroundColor: theme.primaryColor }}
          >
            Go to Student Feed
          </Link>
        </section>

      </div>
    </main>
  );
}