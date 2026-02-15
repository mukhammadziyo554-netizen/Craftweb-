"use client";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const langs = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "uz", label: "UZ" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const stored = localStorage.getItem("lang");
    if (stored && langs.some(l => l.code === stored)) {
      setLang(stored);
      i18n.changeLanguage(stored);
    }
  }, [i18n]);

  const handleSwitch = (code: string) => {
    setLang(code);
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
  };

  return (
    <div className="relative flex items-center">
      <div className="w-28 h-10 bg-neutral-900 rounded-full flex items-center justify-between px-2 border border-blue-700 shadow-inner transition-all cursor-pointer group"
        style={{ perspective: 600 }}>
        {langs.map((l, i) => (
          <button
            key={l.code}
            onClick={() => handleSwitch(l.code)}
            className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-white text-xs transition-all duration-300 ${lang === l.code ? 'bg-blue-600 scale-110 shadow-lg' : 'opacity-60 bg-transparent'}`}
            style={{ transform: lang === l.code ? 'rotateY(0deg)' : `rotateY(${(i - langs.findIndex(x => x.code === lang)) * 60}deg)` }}
          >
            {l.label}
          </button>
        ))}
        <span className="absolute inset-0 rounded-full group-hover:shadow-[0_0_16px_4px_rgba(59,130,246,0.3)] transition-all pointer-events-none" />
      </div>
    </div>
  );
}
