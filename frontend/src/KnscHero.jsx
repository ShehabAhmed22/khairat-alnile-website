import React, { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Diamond,
  GraduationCap,
  Users,
  Menu,
  X,
} from "lucide-react";
import "./KnscHero.scss";

const LOGO = "/images/knsc.jpeg";

const links = [
  ["عن الشركة", "#about"],
  ["خدماتنا", "#services"],
  ["أهدافنا", "#objectives"],
  ["الهيكل التنظيمي", "#structure"],
  ["تواصل معنا", "#contact"],
];

export default function KnscHero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="knh" id="home">
      <div className="knh-bg" />
      <div className="knh-shade" />

      <svg
        className="knh-waves"
        viewBox="0 0 1672 941"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* أعلى الشمال */}
        <path d="M0 0H150C80 20 45 80 0 115Z" fill="#0b4150" />
        <path
          d="M0 140C45 105 50 35 160 0"
          fill="none"
          stroke="#dcae55"
          strokeWidth="16"
        />
        {/* تحت */}
        <path d="M0 848C130 925 330 941 640 941H0Z" fill="#083845" />
        <path
          d="M0 848C130 925 330 941 640 941"
          fill="none"
          stroke="#dcae55"
          strokeWidth="6"
        />
        <path d="M1050 941C1370 930 1520 850 1672 745V941Z" fill="#083845" />
        <path
          d="M1050 941C1370 930 1520 850 1672 745"
          fill="none"
          stroke="#dcae55"
          strokeWidth="22"
        />
      </svg>

      <header className="knh-nav">
        <a className="knh-brand" href="#home">
          <span className="knh-brand-text">
            <b>شركة خيرات النيل للاستشارات العلمية</b>
            <small>Khayrat Al Nile Scientific Consulting Company</small>
          </span>
          <span className="knh-mark">
            <img src="/images/knsc-clear.png" alt="KNSC" />
          </span>
        </a>

        <button
          className="knh-toggle"
          type="button"
          aria-label="القائمة"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "knh-links open" : "knh-links"}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <a className="knh-cta" href="#contact">
          ابدأ التعاون <ArrowLeft />
        </a>
      </header>

      <div className="knh-stage">
        <div className="knh-tag">
          <i />
          <span>خيرات النيل</span>
          <em>•</em>
          <span>للاستشارات العلمية </span>
          <i />
        </div>

        <h1 className="knh-title">
          <span>نحو استثمار</span>
          <span>المعرفة والابتكار</span>
        </h1>

        <p className="knh-text">
          نستثمر الإمكانيات الأكاديمية والبشرية والمادية لجامعة بني سويف،
          <br />
          لنقدم استشارات علمية وخدمات تدريبية وتطبيقية تدعم المجتمع
          <br />
          وتفتح آفاقًا جديدة للتنمية.
        </p>

        <div className="knh-actions">
          <a className="ghost" href="#about">
            تعرف على الشركة <Diamond />
          </a>
          <a className="gold" href="#services">
            اكتشف خدماتنا <ArrowLeft />
          </a>
        </div>

        <div className="knh-proof">
          <span>
            <Users />
            حلول تطبيقية
            <br />
            للمجتمع
          </span>
          <span>
            <GraduationCap />
            خبرات أكاديمية
            <br />
            متخصصة
          </span>
        </div>

        <div className="knh-ring" />
        <img className="knh-logo" src={LOGO} alt="شعار شركة خيرات النيل" />

        <a className="knh-more" href="#about">
          اكتشف المزيد
          <span>
            <ChevronDown />
          </span>
        </a>
      </div>
    </section>
  );
}
