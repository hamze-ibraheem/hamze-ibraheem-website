import { Menu, X, Github, Linkedin, Mail, Code2, Presentation, Briefcase, Globe, GraduationCap, Languages, UserCircle2, Sun, Moon, Palette } from "lucide-react";
import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolio";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
  }, []);

  const setTheme = (theme: string) => {
    setCurrentTheme(theme);
    localStorage.setItem('theme', theme);
    document.body.className = '';
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else if (theme === 'purple') {
      document.body.classList.add('purple-mode');
    }
  };

  const cycleTheme = () => {
    if (currentTheme === 'dark') setTheme('light');
    else if (currentTheme === 'light') setTheme('purple');
    else setTheme('dark');
  };

  const getCookie = (name: string) => {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
    return null;
  };

  const [currentLang, setCurrentLang] = useState(getCookie('googtrans')?.split('/').pop() || 'ar'); // Default set in HTML

  useEffect(() => {
    if (currentLang === 'ar' || currentLang === 'he' || currentLang === 'fa' || currentLang === 'ur') {
      document.documentElement.dir = 'rtl';
      document.body.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
      document.body.dir = 'ltr';
    }
  }, [currentLang]);

  useEffect(() => {
    // Make sure Google Translate applies the default language if it hasn't already
    const enforceLanguage = () => {
      const gtCombo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (gtCombo && gtCombo.value !== currentLang) {
        gtCombo.value = currentLang;
        gtCombo.dispatchEvent(new Event('change'));
      }
    };
    
    // Check multiple times as the widget takes time to load
    const interval = setInterval(enforceLanguage, 500);
    setTimeout(() => clearInterval(interval), 4000);
    return () => clearInterval(interval);
  }, [currentLang]);

  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setCurrentLang(lang);
    document.cookie = `googtrans=/en/${lang}; path=/`;
    document.cookie = `googtrans=/en/${lang}; path=/; domain=${window.location.hostname}`;
    
    const gtCombo = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (gtCombo) {
      gtCombo.value = lang;
      gtCombo.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  };

  const availableLanguages = [
    { code: 'ar', name: 'العربية' },
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'zh-CN', name: '中文' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'ru', name: 'Русский' },
    { code: 'de', name: 'Deutsch' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md border-b border-border-hover py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-2">
            <span className="text-xl font-bold text-text-strong tracking-tight">
              H.A
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-text-main transition-colors">
                {link.name}
              </a>
            ))}
            <div className="w-px h-6 bg-white/10"></div>
            <div className="flex gap-4">
              <button onClick={cycleTheme} className="text-slate-500 hover:text-blue-400 transition-colors mr-2">
                {currentTheme === 'dark' && <Moon size={20} />}
                {currentTheme === 'light' && <Sun size={20} />}
                {currentTheme === 'purple' && <Palette size={20} />}
              </button>
              <a href={personalInfo.socialLinks.linkedin} title="LinkedIn" className="text-slate-500 hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={personalInfo.socialLinks.github} title="GitHub" className="text-slate-500 hover:text-text-strong transition-colors">
                <Github size={20} />
              </a>
              <a href={personalInfo.socialLinks.hackerrank} title="HackerRank" className="text-slate-500 hover:text-[#00EA64] transition-colors">
                <Code2 size={20} />
              </a>
              <a href={personalInfo.socialLinks.upwork} title="Upwork" className="text-slate-500 hover:text-[#14A800] transition-colors">
                <Briefcase size={20} />
              </a>
              <a href={personalInfo.socialLinks.mostaql} title="Mostaql" className="text-slate-500 hover:text-blue-400 transition-colors">
                <Globe size={20} />
              </a>
              <a href={personalInfo.socialLinks.udemy} title="Udemy" className="text-slate-500 hover:text-purple-400 transition-colors">
                <GraduationCap size={20} />
              </a>
              <a href={personalInfo.socialLinks.portfolioSlides} title="Portfolio Slides" className="text-slate-500 hover:text-yellow-400 transition-colors">
                <Presentation size={20} />
              </a>
              <a href={personalInfo.socialLinks.w3profile} title="W3Profile" className="text-slate-500 hover:text-green-400 transition-colors">
                <UserCircle2 size={20} />
              </a>
            </div>
            
            <div className="flex items-center gap-2 bg-bg-card border border-border-hover rounded-full px-3 py-1.5 focus-within:border-blue-500/50 transition-colors">
              <Languages size={16} className="text-blue-400" />
              <select 
                value={currentLang} 
                onChange={changeLanguage}
                className="bg-transparent text-xs text-text-secondary font-bold uppercase tracking-widest outline-none cursor-pointer appearance-none"
                style={{ WebkitAppearance: 'none' }}
              >
                {availableLanguages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="text-[#111] bg-white">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <a href="#contact" className="px-5 py-2 bg-bg-card border border-blue-500/30 text-blue-400 rounded-full hover:bg-blue-600 hover:text-text-strong hover:border-blue-500 transition-all text-[10px] font-bold uppercase tracking-widest">
              Hire Me
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-text-muted hover:text-text-strong transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full start-0 w-full bg-bg-app shadow-2xl py-4 px-4 border-b border-border-hover flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-text-secondary font-bold uppercase tracking-widest text-xs py-3 px-4 rounded-md hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="h-px w-full bg-white/5 my-2"></div>
          <div className="flex flex-wrap justify-center gap-4 py-2">
              <button onClick={cycleTheme} className="text-text-muted hover:text-blue-400 transition-colors mr-2">
                {currentTheme === 'dark' && <Moon size={20} />}
                {currentTheme === 'light' && <Sun size={20} />}
                {currentTheme === 'purple' && <Palette size={20} />}
              </button>
              <a href={personalInfo.socialLinks.linkedin} className="text-text-muted hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={personalInfo.socialLinks.github} className="text-text-muted hover:text-text-strong transition-colors">
                <Github size={20} />
              </a>
              <a href={personalInfo.socialLinks.hackerrank} className="text-text-muted hover:text-[#00EA64] transition-colors">
                <Code2 size={20} />
              </a>
              <a href={personalInfo.socialLinks.upwork} className="text-text-muted hover:text-[#14A800] transition-colors">
                <Briefcase size={20} />
              </a>
              <a href={personalInfo.socialLinks.mostaql} className="text-text-muted hover:text-blue-400 transition-colors">
                <Globe size={20} />
              </a>
              <a href={personalInfo.socialLinks.udemy} className="text-text-muted hover:text-purple-400 transition-colors">
                <GraduationCap size={20} />
              </a>
              <a href={personalInfo.socialLinks.portfolioSlides} className="text-text-muted hover:text-yellow-400 transition-colors">
                <Presentation size={20} />
              </a>
              <a href={personalInfo.socialLinks.w3profile} className="text-text-muted hover:text-green-400 transition-colors">
                <UserCircle2 size={20} />
              </a>
          </div>
          <div className="flex items-center justify-center gap-2 bg-bg-card border border-border-hover rounded-full mx-4 py-2 mt-2">
              <Languages size={18} className="text-blue-400" />
              <select 
                value={currentLang} 
                onChange={changeLanguage}
                className="bg-transparent text-xs text-text-secondary font-bold uppercase tracking-widest outline-none cursor-pointer"
              >
                {availableLanguages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="text-[#111] bg-white">
                    {lang.name}
                  </option>
                ))}
              </select>
          </div>
          <a href="#contact" className="text-center py-3 bg-blue-600 text-text-strong rounded-lg font-bold text-xs uppercase tracking-widest mx-4">
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
