import { theme } from "@/components/Styles";
import Link from "next/link";

export default function Home() {
  return (
    // Your background image stays right here on the main wrapper
    <main className="min-h-screen bg-[url('/bg.jpg')] bg-no-repeat bg-center bg-cover text-[#121358]">
      
      {/* Hero Section - Light overlay that lets your bg.jpg show through */}
      <section className="min-h-screen bg-white/80 backdrop-blur-sm flex flex-col justify-center items-center px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Connect with{" "}
            <span style={{ color: theme.secondaryColor }}>peers</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed font-medium">
            A hub for students and aspiring students of various tertiary institutions to connect, 
            share resources, and discover diverse teaching methods to improve academic performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              href="/resources" 
              className="px-8 py-3 rounded-full text-white font-semibold shadow-lg transition-transform hover:scale-105"
              style={{ backgroundColor: theme.primaryColor }}
            >
              Share Resources
            </Link>
            <Link 
              href="#features" 
              className="px-8 py-3 rounded-full font-semibold border-2 transition-all hover:bg-white/50"
              style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
            >
              Learn more
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Solid White Background to transition away from the hero image */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Join Our Community?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Everything you need to excel academically, powered by collaborative learning.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-2xl" style={{ backgroundColor: `${theme.secondaryColor}20`, color: theme.secondaryColor }}>
                📚
              </div>
              <h3 className="text-xl font-bold mb-3">Resource Vault</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Access past questions, lecture notes, and study guides shared by top-performing students across various institutions.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-2xl" style={{ backgroundColor: `${theme.secondaryColor}20`, color: theme.secondaryColor }}>
                🤝
              </div>
              <h3 className="text-xl font-bold mb-3">Peer Mentorship</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Connect with seniors or peers who grasp complex topics easily. Learn through diverse, simplified teaching methods.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-2xl" style={{ backgroundColor: `${theme.secondaryColor}20`, color: theme.secondaryColor }}>
                🎓
              </div>
              <h3 className="text-xl font-bold mb-3">Aspiring Student Hub</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Get firsthand insights into university admissions, department requirements, and campus life updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 text-white" style={{ backgroundColor: theme.primaryColor }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-extrabold" style={{ color: theme.secondaryColor }}>15k+</p>
            <p className="text-sm opacity-80 mt-1">Active Students</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold" style={{ color: theme.secondaryColor }}>50+</p>
            <p className="text-sm opacity-80 mt-1">Institutions</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold" style={{ color: theme.secondaryColor }}>4.8k+</p>
            <p className="text-sm opacity-80 mt-1">Shared Resources</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold" style={{ color: theme.secondaryColor }}>94%</p>
            <p className="text-sm opacity-80 mt-1">Grade Improvement</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 bg-slate-50 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Ready to level up your grades?</h2>
          <p className="text-slate-600">Join thousands of students sharing knowledge and building a smarter community together.</p>
          <div className="pt-4">
            <Link 
              href="/signup" 
              className="px-8 py-3 rounded-full text-white font-semibold shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: theme.secondaryColor }}
            >
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}