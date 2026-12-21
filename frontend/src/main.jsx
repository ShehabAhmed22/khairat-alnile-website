import React, { useState, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Menu,
  X,
  Target,
  FlaskConical,
  Building2,
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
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
  Facebook,
  Mail,
} from "lucide-react";
import "./styles.scss";
import KnscHero from "./KnscHero";
import KnscAbout from "./KnscAbout";
import ContactForm from "./components/contact/ContactForm";

const AdminApp = lazy(() => import("./admin/pages/AdminApp"));

const EMAIL = "Kh.Nile.Sci.Co2026@gmail.com";
const MAIL_SUBJECT = "تعليق أو اقتراح لشركة خيرات النيل";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61590635494489";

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

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    icon: Building2,
    image: "/images/services/01-asset-management.png",
    title: "إدارة وتشغيل أصول الجامعة",
    text: "تشغيل وإدارة المنشآت والأصول المادية والبشرية، ورفع كفاءة الاستفادة منها.",
  },
  {
    icon: GraduationCap,
    image: "/images/services/02-training.png",
    title: "التدريب وبناء القدرات",
    text: "ورش عمل ودورات علمية ومهنية لتنمية مهارات الطلاب والخريجين والمؤسسات.",
  },
  {
    icon: FlaskConical,
    image: "/images/services/03-laboratory-consulting.png",
    title: "الاستشارات والخدمات المعملية",
    text: "استشارات فنية وتقنية، ودراسات جدوى، وخدمات معملية ومشروعات بحثية تطبيقية.",
  },
  {
    icon: Lightbulb,
    image: "/images/services/04-research-innovation.png",
    title: "تسويق البحث العلمي والابتكار",
    text: "تحويل نتائج البحوث والأفكار المبتكرة إلى منتجات وخدمات قابلة للتطبيق والتسويق.",
  },
  {
    icon: Sprout,
    image: "/images/services/05-agriculture-food.png",
    title: "الإنتاج الزراعي والغذائي",
    text: "دعم الإنتاج الزراعي والحيواني والغذائي بالتعاون مع كليات ومعاهد الجامعة.",
  },
  {
    icon: CalendarDays,
    image: "/images/services/06-events-conferences.png",
    title: "تنظيم الفعاليات والمؤتمرات",
    text: "تنظيم وإدارة المؤتمرات والاحتفالات والملتقيات العلمية والمجتمعية.",
  },
  {
    icon: Utensils,
    image: "/images/services/07-cafeterias-restaurants.png",
    title: "إدارة الكافيتريات والمطاعم",
    text: "إدارة وتشغيل خدمات التغذية والمنافذ بما يحقق جودة الخدمة وكفاءة التشغيل.",
  },
  {
    icon: Waves,
    image: "/images/services/08-sports-facilities.png",
    title: "إدارة المنشآت الرياضية",
    text: "تشغيل وإدارة المنشآت الرياضية ومجمع حمامات السباحة الأولمبية.",
  },
  {
    icon: BriefcaseBusiness,
    image: "/images/services/09-supplies-services.png",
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
    ["تواصل معنا", "#contact-form"],
  ];

  return (
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/images/knsc.jpeg" alt="شعار خيرات النيل" />
          <span>
            <b>خيرات النيل</b>
            <small>للاستشارات العلمية</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label="القائمة"
          aria-expanded={open}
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
  return (
    <>
      <main>
        <KnscHero />

        <KnscAbout />

        {/* SERVICES */}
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
              {services.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    className="service-card"
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="service-image">
                      <img src={item.image} alt={item.title} loading="lazy" />

                      <div className="service-image-overlay" />

                      <div className="service-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="service-icon">
                        <Icon size={23} strokeWidth={1.9} />
                      </div>
                    </div>

                    <div className="service-content">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>

                      <span className="service-arrow" aria-hidden="true">
                        <ArrowLeft size={18} />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ORGANIZATIONAL STRUCTURE */}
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
                {departments.map((department, index) => {
                  const Icon = department.icon;

                  return (
                    <motion.div
                      className={`department ${department.color}`}
                      key={department.title}
                      variants={fadeUp}
                    >
                      <div className="department-icon">
                        <Icon size={26} />
                      </div>
                      <span className="department-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{department.title}</h3>
                    </motion.div>
                  );
                })}
              </div>

              <div className="org-note">
                <CheckCircle2 size={18} />
                مكتب المدير التنفيذي: السكرتارية والمتابعة
              </div>
            </motion.div>
          </div>
        </section>

        {/* VALUES */}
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

        {/* CONTACT */}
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
                  نرحب باستفساراتكم واقتراحاتكم وطلبات الشراكة. اترك لنا بياناتك
                  ورسالتك في النموذج أدناه وسيتواصل معك فريق الشركة في أقرب وقت،
                  أو تابع جديد أخبارنا عبر صفحة الشركة على فيسبوك.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  className="btn btn-gold"
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook size={18} />
                  صفحة الشركة على فيسبوك
                </a>

              </div>
            </motion.div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/images/knsc.jpeg" alt="شعار خيرات النيل" />
            <div>
              <b>خيرات النيل</b>
              <span>للاستشارات العلمية · جامعة بني سويف</span>
            </div>
          </div>

          <div className="footer-socials">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك"
            >
              <Facebook size={17} />
              فيسبوك
            </a>

            <a
              href={GMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="البريد الإلكتروني"
            >
              <Mail size={17} />
              البريد الإلكتروني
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

const isAdminRoute = window.location.pathname.startsWith("/admin");

createRoot(document.getElementById("root")).render(
  isAdminRoute ? (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  ) : (
    <App />
  ),
);
