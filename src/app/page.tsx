import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-cyan-500/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-bounce-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-bounce-slow" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="relative container mx-auto px-6 py-32 text-center">
          <div className="animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="text-purple-400">Welcome to</span> <span className="gradient-text animate-glow">⚡ Comsci</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover the future of technology with cutting-edge insights, innovative tutorials, and a thriving developer community.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
            <Link 
              href="/posts" 
              className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-3 group"
            >
              <span>🚀 Explore Articles</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link 
              href="/about" 
              className="glass border-2 border-emerald-500/30 hover:border-emerald-400/50 text-slate-300 hover:text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-3 group"
            >
              <span>💡 Learn More</span>
              <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-5xl font-bold gradient-text mb-6">
              ✨ What We Offer
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Empowering developers with next-generation tools and knowledge
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center group card-hover animate-slide-up">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-200 mb-4">⚡ Innovation</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Explore bleeding-edge technologies and groundbreaking solutions that shape the future of development.
              </p>
            </div>
            
            <div className="card p-8 text-center group card-hover animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-r from-teal-500 to-cyan-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-200 mb-4">📚 Education</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Master new skills through immersive tutorials, expert insights, and hands-on learning experiences.
              </p>
            </div>
            
            <div className="card p-8 text-center group card-hover animate-slide-up" style={{animationDelay: '0.4s'}}>
              <div className="bg-gradient-to-r from-cyan-500 to-emerald-500 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-200 mb-4">🌐 Community</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Connect with passionate developers, innovators, and tech leaders from around the globe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-teal-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="glass-dark p-8 rounded-3xl card-hover animate-fade-in">
              <div className="text-5xl font-bold gradient-text mb-3">1K+</div>
              <div className="text-slate-400 text-lg">📚 Articles Published</div>
            </div>
            <div className="glass-dark p-8 rounded-3xl card-hover animate-fade-in" style={{animationDelay: '0.1s'}}>
              <div className="text-5xl font-bold gradient-text mb-3">50K+</div>
              <div className="text-slate-400 text-lg">👥 Active Developers</div>
            </div>
            <div className="glass-dark p-8 rounded-3xl card-hover animate-fade-in" style={{animationDelay: '0.2s'}}>
              <div className="text-5xl font-bold gradient-text mb-3">100+</div>
              <div className="text-slate-400 text-lg">🏷️ Tech Topics</div>
            </div>
            <div className="glass-dark p-8 rounded-3xl card-hover animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div className="text-5xl font-bold gradient-text mb-3">24/7</div>
              <div className="text-slate-400 text-lg">💬 Community Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h2 className="text-5xl font-bold gradient-text mb-8">
              🚀 Ready to Level Up?
            </h2>
            <p className="text-2xl text-slate-400 mb-12 leading-relaxed">
              Join thousands of developers who are already accelerating their careers with our cutting-edge content and vibrant community.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/posts" 
                className="btn-primary text-xl px-10 py-5 inline-flex items-center gap-3 group"
              >
                <span>🎯 Get Started Now</span>
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a 
                href="#" 
                className="glass border-2 border-teal-500/30 hover:border-teal-400/50 text-slate-300 hover:text-white font-semibold py-5 px-10 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-3 group"
              >
                <span>📹 Watch Demo</span>
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 12a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
