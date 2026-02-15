"use client";
import { useState } from "react";
import SignInModal from "./SignInModal";
import LanguageSwitcher from "./LanguageSwitcher";

const navLinks = [
  { label: "Catalog", href: "#catalog" },
  { label: "About", href: "#about" },
  { label: "Values", href: "#values" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

  const [modalOpen, setModalOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur flex items-center justify-between px-8 py-4 border-b border-neutral-800">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-2xl font-extrabold tracking-tight text-blue-500">CraftWeb</span>
      </div>
      {/* Center: Nav */}
      <nav className="hidden md:flex gap-8">
        {navLinks.map(link => (
          <a key={link.label} href={link.href} className="text-lg font-medium text-white hover:text-blue-400 transition-colors">
            {link.label}
          </a>
        ))}
      </nav>
      {/* Right: Language Switcher & Account */}
      <div className="flex items-center gap-6">
        {/* Language Switcher */}
        <div className="relative flex items-center">
          <LanguageSwitcher />
        </div>
        {/* Account Icon */}
        <button
          className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center border border-neutral-700 hover:border-blue-400 transition-colors"
          onClick={() => setModalOpen(true)}
        >
          <svg width="20" height="20" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-2.5 3.5-4 8-4s8 1.5 8 4"/></svg>
        </button>
        <SignInModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </header>
  );
}
