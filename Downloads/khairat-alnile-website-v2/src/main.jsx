import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpLeft,
  Menu,
  X,
  Target,
  Eye,
  Compass,
  FlaskConical,
  Building2,
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
  Factory,
  Sprout,
  Users,
  Handshake,
  Award,
  ChartNoAxesCombined,
  CalendarDays,
  Utensils,
  Waves,
  Monitor,
  Megaphone,
  CheckCircle2,
  ChevronDown,
  Facebook,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import "./styles.css";

const EMAIL = "Kh.Nile.Sci.Co2026@gmail.com";
const MAIL_SUBJECT = "تعليق أو اقتراح لشركة خيرات النيل";
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
  MAIL_SUBJECT,
)}`;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const services = [
  {
    icon: Building2,
    title: "إدارة وتشغيل أصول الجامعة",
    text: "تشغيل وإدارة المنشآت والأصول المادية والبشرية، ورفع كفاءة الاستفادة منها.",
  },
  {
    icon: GraduationCap,
    title: "التدريب وبناء القدرات",
    text: "ورش عمل ودورات علمية ومهنية لتنمية مهارات الطلاب والخريجين والمؤسسات.",
  },
  {
    icon: FlaskConical,
    title: "الاستشارات والخدمات المعملية",
    text: "استشارات فنية وتقنية، ودراسات جدوى، وخدمات معملية ومشروعات بحثية تطبيقية.",
  },
  {
    icon: Lightbulb,
    title: "تسويق البحث العلمي والابتكار",
    text: "تحويل نتائج البحوث والأفكار المبتكرة إلى منتجات وخدمات قابلة للتطبيق والتسويق.",
  },
  {
    icon: Sprout,
    title: "الإنتاج الزراعي والغذائي",
    text: "دعم الإنتاج الزراعي والحيواني والغذائي بالتعاون مع كليات ومعاهد الجامعة.",
  },
  {
    icon: CalendarDays,
    title: "تنظيم الفعاليات والمؤتمرات",
    text: "تنظيم وإدارة المؤتمرات والاحتفالات والملتقيات العلمية والمجتمعية.",
  },
  {
    icon: Utensils,
    title: "إدارة الكافيتريات والمطاعم",
    text: "إدارة وتشغيل خدمات التغذية والمنافذ بما يحقق جودة الخدمة وكفاءة التشغيل.",
  },
  {
    icon: Waves,
    title: "إدارة المنشآت الرياضية",
    text: "تشغيل وإدارة المنشآت الرياضية ومجمع حمامات السباحة الأولمبية.",
  },
  {
    icon: BriefcaseBusiness,
    title: "التوريدات والخدمات",
    text: "توفير احتياجات الجامعة والإمكانات اللازمة للإنتاج والتسويق وخدمات الوحدات المختلفة.",
  },
];

const objectives = [
  {
    n: "01",
    icon: ChartNoAxesCombined,
    title: "تنمية الموارد الذاتية",
    text: "تعظيم العوائد المالية لجامعة بني سويف وكلياتها ومراكزها ذات الطابع الخاص.",
  },
  {
    n: "02",
    icon: Lightbulb,
    title: "تسويق البحث العلمي والابتكار",
    text: "تحويل البحوث والابتكارات التطبيقية إلى منتجات وخدمات زراعية وصناعية وغذائية وكيماوية وأثاث، وربط البحث العلمي بالصناعة واقتصاد المعرفة.",
  },
  {
    n: "03",
    icon: Building2,
    title: "الاستغلال الأمثل لأصول الجامعة",
    text: "تشغيل وإدارة المنشآت والأصول المادية والبشرية، مثل المعامل البحثية والتكنولوجية والمنشآت الرياضية والمزارع التعليمية والاستوديوهات والورش.",
  },
  {
    n: "04",
    icon: FlaskConical,
    title: "الخدمات الاستشارية والمعملية",
    text: "تقديم الاستشارات الفنية والتقنية ودراسات الجدوى والخدمات المعملية المتميزة، وإدارة المشروعات البحثية التطبيقية.",
  },
  {
    n: "05",
    icon: GraduationCap,
    title: "التدريب وبناء القدرات",
    text: "تنظيم الدورات التدريبية والورش المهنية والعلمية المستمرة للمؤسسات والشركات والأفراد، بما يلبي احتياجات سوق العمل والمجتمع.",
  },
];

const departments = [
  {
    icon: ChartNoAxesCombined,
    title: "إدارة تسويق مخرجات البحث العلمي",
    color: "navy",
  },
  { icon: Utensils, title: "إدارة الكافيتريات والمطاعم", color: "green" },
  { icon: Waves, title: "إدارة مجمع حمامات السباحة الأولمبي", color: "cyan" },
  {
    icon: GraduationCap,
    title: "إدارة التدريب والاستشارات العلمية",
    color: "purple",
  },
  { icon: Megaphone, title: "إدارة التسويق والإعلام", color: "orange" },
  { icon: Monitor, title: "إدارة البرمجيات والصيانة", color: "teal" },
  {
    icon: CalendarDays,
    title: "إدارة تنظيم الاحتفالات والمؤتمرات",
    color: "pink",
  },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["عن الشركة", "#about"],
    ["خدماتنا", "#services"],
    ["أهدافنا", "#objectives"],
    ["الهيكل التنظيمي", "#structure"],
    ["تواصل معنا", "#contact"],
  ];
  return (
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home">
          <img src="/images/company-logo.png" alt="شعار خيرات النيل" />
          <span>
            <b>خيرات النيل</b>
            <small>للاستشارات العلمية</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="القائمة"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            ابدأ التعاون <ArrowLeft size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div className="section-title" variants={fadeUp}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function App() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (e) {
      // fallback for browsers without clipboard API
      const input = document.createElement("textarea");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div className="university-tag" variants={fadeUp}>
                <img
                  src="/images/university-seal.jpg"
                  alt="شعار جامعة بني سويف"
                />
                <span>شركة تابعة لجامعة بني سويف</span>
              </motion.div>
              <motion.h1 variants={fadeUp}>
                نحو استثمار
                <br />
                <em>المعرفة والابتكار</em>
              </motion.h1>
              <motion.p variants={fadeUp}>
                نستثمر الإمكانيات الأكاديمية والبشرية والمادية لجامعة بني سويف،
                لنقدم استشارات علمية وخدمات تدريبية وتطبيقية تدعم المجتمع وتفتح
                آفاقًا جديدة للتنمية.
              </motion.p>
              <motion.div className="hero-actions" variants={fadeUp}>
                <a className="btn btn-primary" href="#services">
                  اكتشف خدماتنا <ArrowLeft size={18} />
                </a>
                <a className="btn btn-ghost" href="#about">
                  تعرف على الشركة <ArrowUpLeft size={18} />
                </a>
              </motion.div>
              <motion.div className="hero-proof" variants={fadeUp}>
                <span>
                  <CheckCircle2 size={17} /> خبرات أكاديمية متخصصة
                </span>
                <span>
                  <CheckCircle2 size={17} /> حلول تطبيقية للمجتمع
                </span>
              </motion.div>
            </motion.div>
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="visual-card">
                <div className="visual-top">
                  <span>KN</span>
                  <span className="visual-dot" />
                </div>
                <div className="visual-symbol">
                  <Target size={94} strokeWidth={1.25} />
                </div>
                <div className="visual-bottom">
                  <b>خيرات النيل</b>
                  <span>للاستشارات العلمية</span>
                </div>
                <div className="visual-stamp">جامعة بني سويف · 2026</div>
              </div>
              <div className="floating-note note-a">
                <FlaskConical />
                <span>
                  بحث علمي
                  <br />
                  <b>تطبيق وابتكار</b>
                </span>
              </div>
              <div className="floating-note note-b">
                <Sprout />
                <span>
                  تنمية مستدامة
                  <br />
                  <b>أثر مجتمعي</b>
                </span>
              </div>
              <div className="visual-ring" />
            </motion.div>
          </div>
          <a href="#about" className="scroll-cue">
            <span>اكتشف المزيد</span>
            <ChevronDown size={17} />
          </a>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container">
            <motion.div
              className="intro-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <SectionTitle
                eyebrow="من نحن"
                title={
                  <>
                    المعرفة الجامعية
                    <br />
                    <em>في خدمة المجتمع</em>
                  </>
                }
              />
              <motion.div className="intro-copy" variants={fadeUp}>
                <p>
                  شركة خيرات النيل للاستشارات العلمية بجامعة بني سويف تسعى إلى
                  استثمار الإمكانيات والموارد الأكاديمية والمادية للجامعة،
                  وتوظيف خبراتها لخدمة الطلاب والخريجين والباحثين وكافة أفراد
                  المجتمع ومحافظة بني سويف.
                </p>
                <p>
                  نعمل على تقديم خدمات استشارية وعلمية وتدريبية وتطبيقية عالية
                  الجودة، وربط مخرجات البحث العلمي باحتياجات سوق العمل والصناعة.
                </p>
                <a className="text-link" href="#objectives">
                  تعرف على أهدافنا <ArrowLeft size={17} />
                </a>
              </motion.div>
            </motion.div>
            <motion.div
              className="mission-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              <motion.article
                className="mission-card mission"
                variants={fadeUp}
              >
                <div className="card-icon">
                  <Target />
                </div>
                <span className="card-label">رسالتنا · MISSION</span>
                <h3>تسخير الإمكانات لخدمة التنمية</h3>
                <p>
                  تسخير الإمكانات البشرية والمعملية والمادية لجامعة بني سويف
                  لتقديم استشارات علمية وفنية متخصصة، وبرامج تدريبية وتطبيقية
                  عالية الجودة، وتسويق مخرجات البحث العلمي وربطها بسوق العمل
                  والصناعة، من خلال منظومة مالية وإدارية مرنة ومحكومة تسهم في
                  تنمية الموارد الذاتية للجامعة.
                </p>
              </motion.article>
              <motion.article className="mission-card vision" variants={fadeUp}>
                <div className="card-icon">
                  <Eye />
                </div>
                <span className="card-label">رؤيتنا · VISION</span>
                <h3>نموذج رائد جامعيًا وإقليميًا</h3>
                <p>
                  أن تكون شركة خيرات النيل للاستشارات العلمية النموذج الرائد
                  جامعيًا وإقليميًا في التحول نحو اقتصاد المعرفة، عبر استثمار
                  الخبرات الأكاديمية والبحثية وتوظيف أصول الجامعة لخدمة المجتمع
                  والصناعة والتنمية المستدامة.
                </p>
              </motion.article>
            </motion.div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <SectionTitle
                eyebrow="ماذا نقدم؟"
                title={
                  <>
                    خدماتنا <em>ومجالات عملنا</em>
                  </>
                }
                text="مجموعة متكاملة من الخدمات التي توظف خبرات الجامعة وإمكاناتها لتحقيق قيمة حقيقية للمجتمع."
              />
            </motion.div>
            <motion.div
              className="service-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
            >
              {services.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    className="service-card"
                    key={item.title}
                    variants={fadeUp}
                  >
                    <div className="service-number">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="service-icon">
                      <Icon size={25} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="service-arrow">
                      <ArrowLeft size={18} />
                    </span>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="objectives section-pad" id="objectives">
          <div className="container objectives-layout">
            <motion.div
              className="objectives-aside"
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="eyebrow">غايتنا وأولوياتنا</span>
              <h2>
                أهداف واضحة
                <br />
                <em>لأثر مستدام</em>
              </h2>
              <p>
                نعمل وفق أهداف استراتيجية تضمن الاستخدام الأمثل لموارد الجامعة،
                وتحويل المعرفة إلى قيمة اقتصادية ومجتمعية.
              </p>
              <div className="objective-decoration">
                <Compass size={118} strokeWidth={1} />
              </div>
            </motion.div>
            <motion.div
              className="objective-list"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
            >
              {objectives.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    className="objective-item"
                    key={item.n}
                    variants={fadeUp}
                  >
                    <span className="objective-num">{item.n}</span>
                    <div className="objective-icon">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="structure section-pad" id="structure">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <SectionTitle
                eyebrow="منظومة العمل"
                title={
                  <>
                    هيكل تنظيمي <em>متكامل</em>
                  </>
                }
                text="تعمل إدارات الشركة في منظومة مترابطة تحت إشراف مجلس الإدارة والمدير التنفيذي."
              />
            </motion.div>
            <motion.div
              className="org-chart"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
            >
              <motion.div className="org-top" variants={fadeUp}>
                <Users />
                <div>
                  <b>مجلس الإدارة</b>
                  <span>برئاسة أ.د. / رئيس الجامعة</span>
                </div>
              </motion.div>
              <div className="org-line vertical" />
              <motion.div className="org-director" variants={fadeUp}>
                <BriefcaseBusiness />
                <div>
                  <b>المدير التنفيذي</b>
                  <span>لشركة خيرات النيل للاستشارات العلمية</span>
                </div>
              </motion.div>
              <div className="org-branch" />
              <div className="department-grid">
                {departments.map((d, i) => {
                  const Icon = d.icon;
                  return (
                    <motion.div
                      className={`department ${d.color}`}
                      key={d.title}
                      variants={fadeUp}
                    >
                      <div className="department-icon">
                        <Icon size={26} />
                      </div>
                      <span className="department-index">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3>{d.title}</h3>
                    </motion.div>
                  );
                })}
              </div>
              <div className="org-note">
                <CheckCircle2 size={18} /> مكتب المدير التنفيذي: السكرتارية
                والمتابعة
              </div>
            </motion.div>
          </div>
        </section>

        <section className="values-strip">
          <div className="container values-grid">
            {[
              ["الشفافية", ChartNoAxesCombined],
              ["الابتكار", Lightbulb],
              ["الشراكة", Handshake],
              ["الجودة", Award],
              ["الالتزام", Users],
            ].map(([label, Icon]) => (
              <div className="value" key={label}>
                <Icon size={25} />
                <b>{label}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container">
            <motion.div
              className="contact-panel"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="contact-mark">
                <Target size={44} />
              </div>
              <div className="contact-copy">
                <span className="eyebrow">كن شريكًا في التنمية</span>
                <h2>
                  لنبني معًا فرصًا جديدة
                  <br />
                  <em>للمعرفة والابتكار</em>
                </h2>
                <p>
                  لديك اقتراح أو إضافة؟ يسعدنا استقبال آرائكم وملاحظاتكم عبر
                  البريد الإلكتروني، كما يمكنكم متابعة منشورات الشركة والتواصل
                  معنا عبر فيسبوك.
                </p>
              </div>
              <div className="contact-actions">
                <a
                  className="btn btn-gold"
                  href="https://www.facebook.com/share/p/1E2PiVsAsi/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook size={18} /> صفحة الشركة على فيسبوك
                </a>
                <a
                  className="btn btn-mail"
                  href={GMAIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail size={18} /> إرسال تعليق أو اقتراح
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="footer" id="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/images/company-logo.png" alt="" />
            <div>
              <b>خيرات النيل</b>
              <span>للاستشارات العلمية · جامعة بني سويف</span>
            </div>
          </div>
          <div className="footer-socials">
            <a
              href="https://www.facebook.com/share/p/1E2PiVsAsi/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك"
            >
              <Facebook size={17} /> فيسبوك
            </a>
            <a
              href={GMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="البريد الإلكتروني"
            >
              <Mail size={17} /> البريد الإلكتروني
            </a>
          </div>
          <p>من العلم نصنع المستقبل</p>
          <span className="copyright">
            © {new Date().getFullYear()} شركة خيرات النيل. جميع الحقوق محفوظة.
          </span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
