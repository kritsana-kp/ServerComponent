import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="glass-dark sticky top-0 z-50 border-b border-emerald-500/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <div className="text-3xl font-bold">
              <span className="gradient-text animate-glow">⚡ Comsci</span>
            </div>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-slate-300 hover:text-emerald-400 transition-all duration-300 font-medium relative group px-3 py-2 rounded-xl hover:bg-emerald-500/10"
            >
              Home
              <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-[calc(100%-24px)] rounded-full"></span>
            </Link>
            <Link 
              href="/posts" 
              className="text-slate-300 hover:text-emerald-400 transition-all duration-300 font-medium relative group px-3 py-2 rounded-xl hover:bg-emerald-500/10"
            >
              Articles
              <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-[calc(100%-24px)] rounded-full"></span>
            </Link>
            <Link 
              href="/about" 
              className="text-slate-300 hover:text-emerald-400 transition-all duration-300 font-medium relative group px-3 py-2 rounded-xl hover:bg-emerald-500/10"
            >
              About
              <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-[calc(100%-24px)] rounded-full"></span>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-slate-300 hover:text-emerald-400 transition-colors duration-300 p-2 rounded-xl hover:bg-emerald-500/10">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}