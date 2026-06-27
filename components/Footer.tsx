"use client";
import { theme } from "@/components/Styles";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 text-[#121358]">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        
        {/* Top Grid Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 pb-12 border-b border-slate-100">
          
          {/* Brand/About Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="text-2xl font-black tracking-tight flex items-center gap-2">
              Campus<span style={{ color: theme.secondaryColor }}>Link</span>
            </Link>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              Empowering students across tertiary institutions to connect, share resources, 
              and build better academic habits together.
            </p>
            {/* Social Icons placeholder */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-sm transition-colors hover:bg-slate-100">𝕏</a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-sm transition-colors hover:bg-slate-100">📸</a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-sm transition-colors hover:bg-slate-100">💼</a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400">Platform</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li><Link href="/resources" className="hover:text-slate-900 transition-colors">Find Resources</Link></li>
              <li><Link href="/institutions" className="hover:text-slate-900 transition-colors">Institutions</Link></li>
              <li><Link href="/mentorship" className="hover:text-slate-900 transition-colors">Peer Mentors</Link></li>
              <li><Link href="/discussions" className="hover:text-slate-900 transition-colors">Forums</Link></li>
            </ul>
          </div>

          {/* Community Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400">Community</h4>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li><Link href="/about" className="hover:text-slate-900 transition-colors">About Us</Link></li>
              <li><Link href="/guidelines" className="hover:text-slate-900 transition-colors">Community Guidelines</Link></li>
              <li><Link href="/blog" className="hover:text-slate-900 transition-colors">Student Blog</Link></li>
              <li><Link href="/support" className="hover:text-slate-900 transition-colors">Help Center</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4 lg:col-span-1">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400">Stay Updated</h4>
            <p className="text-slate-500 text-xs leading-relaxed">
              Get the latest study resources and updates sent straight to your inbox.
            </p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your school email" 
                className="w-full px-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-400 bg-slate-50 text-slate-800"
              />
              <button 
                type="submit" 
                className="w-full py-2 text-xs font-semibold text-white rounded-lg shadow transition-opacity hover:opacity-90"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <p>© {new Date().getFullYear()} Campus Link. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-600 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}