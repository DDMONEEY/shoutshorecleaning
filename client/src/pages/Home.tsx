import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Instagram,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { localeOptions, translations, type Language } from "../i18n";
import "./home.css";

const instagramUrl = "https://www.instagram.com/sshscleaning/";

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem("ssc-language");
    if (saved && localeOptions.some((option) => option.code === saved)) return saved as Language;
  } catch {
    // Continue with English if storage is unavailable.
  }
  return "en";
}

function imagePath(fileName: string, managedPath: string) {
  return import.meta.env.DEV ? managedPath : `/images/${fileName}`;
}

function Brand({ mark }: { mark: string }) {
  return (
    <a className="brand" href="#top" aria-label="South Shore Cleaning home">
      <img src={mark} alt="" className="brand-mark" />
      <span className="brand-wordmark">
        <span className="brand-name">South Shore</span>
        <span className="brand-subtitle">CLEANING</span>
      </span>
    </a>
  );
}

function LanguagePicker({
  language,
  onChange,
  label,
}: {
  language: Language;
  onChange: (language: Language) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = localeOptions.find((option) => option.code === language) ?? localeOptions[0];

  return (
    <div className="language-picker">
      <button
        className="language-trigger"
        type="button"
        aria-label={`${label}: ${selected.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe2 size={15} aria-hidden="true" />
        <span>{selected.label}</span>
        <ChevronDown size={13} aria-hidden="true" className={open ? "chevron-up" : ""} />
      </button>
      {open && (
        <div className="language-menu" role="menu" aria-label={label}>
          {localeOptions.map((option) => (
            <button
              key={option.code}
              type="button"
              role="menuitemradio"
              aria-checked={option.code === language}
              className={option.code === language ? "language-option is-selected" : "language-option"}
              onClick={() => {
                onChange(option.code);
                setOpen(false);
              }}
            >
              <span>{option.label}</span>
              {option.code === language && <span className="language-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const content = translations[language];
  const brandMark = imagePath(
    "brand-mark.webp",
    "/manus-storage/async-images/rYXiu5w92YYwNzDi5xS7BQ/image-2.webp",
  );
  const heroImage = imagePath(
    "hero-home.webp",
    "/manus-storage/async-images/rYXiu5w92YYwNzDi5xS7BQ/image-1.webp",
  );
  const comparisons = [
    {
      image: imagePath("before-after-bathroom.webp", "/manus-storage/async-images/zCpiuELc5gPMvJb8UcoJRX/image-1.webp"),
      item: content.work.items[0],
    },
    {
      image: imagePath("before-after-kitchen.webp", "/manus-storage/async-images/zCpiuELc5gPMvJb8UcoJRX/image-2.webp"),
      item: content.work.items[1],
    },
    {
      image: imagePath("before-after-living-room.webp", "/manus-storage/async-images/zCpiuELc5gPMvJb8UcoJRX/image-3.webp"),
      item: content.work.items[2],
    },
  ];

  useEffect(() => {
    try {
      window.localStorage.setItem("ssc-language", language);
    } catch {
      // Language selection still works for this visit without local storage.
    }
    document.documentElement.lang = language;
    document.title = content.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", content.meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", content.meta.description);
  }, [content.meta.description, content.meta.title, language]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="cleaning-site" id="top">
      <div className="topline">
        <span>{content.top.service}</span>
        <span className="topline-location"><MapPin size={13} aria-hidden="true" /> {content.top.location}</span>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Brand mark={brandMark} />
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>{content.nav.about}</a>
            <a href="#work" onClick={closeMenu}>{content.nav.work}</a>
            <a href="#contact" onClick={closeMenu}>{content.nav.contact}</a>
            <LanguagePicker language={language} onChange={setLanguage} label={content.nav.language} />
            <a className="nav-cta" href={instagramUrl} target="_blank" rel="noreferrer">
              {content.nav.reach} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> {content.hero.eyebrow}</p>
            <h1 id="hero-title">{content.hero.headline1}<br /><em>{content.hero.headline2}</em></h1>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-dark" href={instagramUrl} target="_blank" rel="noreferrer">
                {content.hero.request} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#work">{content.hero.work} <ArrowDownRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="hero-local-note">
              <span className="local-note-icon"><MapPin size={16} aria-hidden="true" /></span>
              <span><strong>{content.hero.area}</strong><small>{content.hero.areaNote}</small></span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img src={heroImage} alt={content.hero.imageAlt} className="hero-image" />
              <div className="photo-stamp"><Sparkles size={17} aria-hidden="true" /><span>{content.hero.photoTag}</span></div>
            </div>
            <div className="hero-caption">
              <span className="caption-mark"><Sparkles size={15} aria-hidden="true" /></span>
              <span><strong>{content.hero.cardTitle}</strong><small>{content.hero.cardNote}</small></span>
              <span className="caption-arrow"><ArrowRight size={17} aria-hidden="true" /></span>
            </div>
          </div>
        </section>

        <section className="facts-band" aria-label="About the business">
          <div className="facts-inner">
            <div className="fact"><span className="fact-number">2022</span><span className="fact-label">{content.hero.facts[0]}</span></div>
            <span className="fact-divider" aria-hidden="true" />
            <div className="fact"><span className="fact-number">Webster</span><span className="fact-label">{content.hero.facts[1]}</span></div>
            <span className="fact-divider" aria-hidden="true" />
            <div className="fact"><span className="fact-number">{language === "pt" ? "Casa" : language === "es" ? "Hogar" : language === "fr" ? "Maison" : "Home"}</span><span className="fact-label">{content.hero.facts[2]}</span></div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <div className="section-kicker"><span>{content.about.number}</span><span className="kicker-line" /> {content.about.kicker}</div>
          <div className="about-grid">
            <h2 id="about-title">{content.about.heading1} <em>{content.about.heading2}</em></h2>
            <div className="about-copy">
              <p>{content.about.paragraph1}</p>
              <p>{content.about.paragraph2}</p>
              <a className="text-link about-link" href="#work">{content.about.explore} <ArrowDownRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="values-row">
            <div className="value-card"><span className="value-icon"><Sparkles size={19} aria-hidden="true" /></span><span><strong>{content.about.values[0].title}</strong><small>{content.about.values[0].note}</small></span></div>
            <div className="value-card"><span className="value-icon value-icon-soft"><MapPin size={19} aria-hidden="true" /></span><span><strong>{content.about.values[1].title}</strong><small>{content.about.values[1].note}</small></span></div>
            <div className="value-card"><span className="value-icon value-icon-gold"><ArrowDownRight size={19} aria-hidden="true" /></span><span><strong>{content.about.values[2].title}</strong><small>{content.about.values[2].note}</small></span></div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-inner section-wrap">
            <div className="section-kicker"><span>{content.work.number}</span><span className="kicker-line" /> {content.work.kicker}</div>
            <div className="work-heading-row">
              <div>
                <h2 id="work-title">{content.work.heading1} <em>{content.work.heading2}</em></h2>
                <p className="section-intro">{content.work.description}</p>
              </div>
              <a className="gallery-instagram" href={instagramUrl} target="_blank" rel="noreferrer">
                <Instagram size={16} aria-hidden="true" /> {content.work.more} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="comparison-grid">
              {comparisons.map(({ image, item }, index) => (
                <figure className="comparison-card" key={item.title}>
                  <div className="comparison-frame">
                    <img src={image} alt={item.alt} loading="lazy" className="comparison-image" />
                    <span className="comparison-divider" aria-hidden="true" />
                    <span className="compare-label compare-before">{content.work.before}</span>
                    <span className="compare-label compare-after">{content.work.after}</span>
                    <span className="comparison-index">0{index + 1}</span>
                  </div>
                  <figcaption>{item.title}<ArrowUpRight size={15} aria-hidden="true" /></figcaption>
                </figure>
              ))}
            </div>
            <p className="comparison-note"><Sparkles size={14} aria-hidden="true" /> {content.work.note}</p>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-card">
            <div className="contact-orbit" aria-hidden="true"><Sparkles size={31} /></div>
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> {content.contact.eyebrow}</p>
              <h2 id="contact-title">{content.contact.heading1}<br /><em>{content.contact.heading2}</em></h2>
              <p>{content.contact.description}</p>
            </div>
            <a className="button button-light" href={instagramUrl} target="_blank" rel="noreferrer">
              <Instagram size={17} aria-hidden="true" /> {content.contact.button} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <Brand mark={brandMark} />
          <p>{content.footer.tagline}</p>
          <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="South Shore Cleaning on Instagram" className="footer-social"><Instagram size={18} /><span>{content.footer.instagram}</span><ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© {new Date().getFullYear()} South Shore Cleaning</span>
          <span>{content.top.location}</span>
          <a href="#top">{content.footer.back} <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </div>
  );
}
