"use client";

import { useCopy } from "@/components/use-copy";
import { useLanguage, type Language } from "@/components/lang-context";

type LanguageOption = {
  code: Language;
  label: string;
  title: string;
};

const OPTIONS: LanguageOption[] = [
  { code: "es", label: "ES", title: "Español" },
  { code: "en", label: "EN", title: "English" },
];

const TOGGLE_LABELS: Record<Language, string> = {
  es: "Idioma: español. Cambiar a inglés",
  en: "Language: English. Switch to Spanish",
};

/**
 * One-tap language control for tight rows (the phone Dock, the menu bar, the phone navbar).
 * It shows the current language, like the macOS input menu, and a tap switches to the other one.
 */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const label = TOGGLE_LABELS[language];
  return (
    <button
      type="button"
      className={className}
      lang={language}
      aria-label={label}
      title={label}
      onClick={() => setLanguage(language === "es" ? "en" : "es")}
    >
      {language.toUpperCase()}
    </button>
  );
}

type LanguageSwitcherProps = {
  className?: string;
  size?: "sm" | "md";
  /** The background it sits on: white text on the site's dark surfaces, dark text on a light page such as /cv. */
  surface?: "dark" | "light";
};

const SURFACES = {
  dark: { label: "rgba(255,255,255,0.4)", active: "text-white", idle: "text-white/50 hover:text-white" },
  light: { label: "#55505e", active: "text-[#17151c]", idle: "text-[#55505e] hover:text-[#17151c]" },
};

export default function LanguageSwitcher({ className = "", size = "md", surface = "dark" }: LanguageSwitcherProps) {
  const copyText = useCopy();
  const { language, setLanguage } = useLanguage();
  const colors = SURFACES[surface];

  const sizeClasses =
    size === "sm"
      ? "text-[0.65rem] tracking-[0.1em] gap-3"
      : "text-[0.85rem] tracking-[0.12em] gap-4";

  return (
    <div
      className={`inline-flex items-center ${sizeClasses} ${className}`}
      role="group"
      aria-label={copyText("Language switcher")}
    >
      <span style={{
        color: colors.label,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        fontFamily: "var(--font-space-mono, ui-monospace, monospace)"
      }}>
        {copyText("Language ")}</span>
      {OPTIONS.map((option) => {
        const isActive = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            title={copyText(option.title)}
            aria-pressed={isActive}
            className={`transition-colors duration-200 uppercase font-mono ${
              isActive ? `${colors.active} font-bold` : colors.idle
            }`}
          >
            {copyText(option.label)}
          </button>
        );
      })}
    </div>
  );
}
