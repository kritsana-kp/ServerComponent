import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-slate-950 to-slate-900 text-slate-300 border-t border-emerald-500/20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">
              <span className="gradient-text">⚡ Comsci</span> Platform
            </h3>
            <p className="text-slate-400 mb-6 leading-relaxed text-lg">
              Empowering the next generation of developers and tech innovators 
              with cutting-edge content, modern tutorials, and vibrant community support.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 p-3 rounded-xl hover:bg-emerald-500/10 group">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 p-3 rounded-xl hover:bg-emerald-500/10 group">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.291 3.4 9.792 8.129 11.383.594-.108 1.089-.502 1.089-1.115l-.013-3.918c-3.283.712-3.975-1.58-3.975-1.58-.541-1.376-1.32-1.744-1.32-1.744-1.08-.738.082-.723.082-.723 1.192.085 1.82 1.225 1.82 1.225 1.061 1.817 2.785 1.292 3.465.988.108-.767.417-1.292.759-1.589-2.645-.3-5.423-1.322-5.423-5.883 0-1.299.465-2.361 1.225-3.194-.123-.3-.532-1.507.116-3.14 0 0 1-.321 3.3 1.23.957-.266 1.983-.399 3.005-.404 1.02.005 2.047.138 3.006.404 2.291-1.551 3.297-1.23 3.297-1.23.653 1.633.244 2.84.12 3.14.765.833 1.224 1.895 1.224 3.194 0 4.578-2.788 5.578-5.447 5.87.428.369.823 1.096.823 2.21l-.013 3.278c0 .618.492 1.014 1.099 1.115C20.568 21.779 24 17.278 24 11.987 24 5.367 18.634.001 12.017.001z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 p-3 rounded-xl hover:bg-emerald-500/10 group">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 p-3 rounded-xl hover:bg-emerald-500/10 group">
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6 gradient-text">🚀 Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Home
                </Link>
              </li>
              <li>
                <Link href="/posts" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Articles
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → About Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-xl font-semibold mb-6 gradient-text">💡 Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Community
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-2 inline-block">
                  → Support
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2025 Comsci Platform. Crafted with 💚 for developers.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}