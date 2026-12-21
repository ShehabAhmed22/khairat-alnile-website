import React from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  ChartNoAxesCombined,
  Lightbulb,
  Building2,
  FlaskConical,
  GraduationCap,
  ArrowDownLeft,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import "./KnscAbout.scss";
import VisionMission from "./components/vision/VisionMission";

const goals = [
  {
    Icon: ChartNoAxesCombined,
    title: "تنمية الموارد الذاتية",
    text: "تعظيم العوائد المالية لجامعة بني سويف وكلياتها ومراكزها ذات الطابع الخاص.",
    image: "/images/resources.jpg",
    number: "01",
    label: "تنمية واستثمار",
  },
  {
    Icon: Lightbulb,
    title: "تسويق البحث العلمي والابتكار",
    text: "تحويل البحوث والابتكارات التطبيقية إلى منتجات وخدمات، وربط البحث العلمي بالصناعة واقتصاد المعرفة.",
    image: "/images/innovation.jpg",
    number: "02",
    label: "بحث علمي وابتكار",
  },
  {
    Icon: Building2,
    title: "الاستغلال الأمثل لأصول الجامعة",
    text: "تشغيل وإدارة المعامل والمنشآت الرياضية والمزارع التعليمية والاستوديوهات والورش.",
    image: "/images/university-assets.jpg",
    number: "03",
    label: "إدارة الأصول",
  },
  {
    Icon: FlaskConical,
    title: "الخدمات الاستشارية والمعملية",
    text: "استشارات فنية وتقنية ودراسات جدوى وخدمات معملية وإدارة المشروعات البحثية التطبيقية.",
    image: "/images/laboratory.jpg",
    number: "04",
    label: "خدمات متخصصة",
  },
  {
    Icon: GraduationCap,
    title: "التدريب وبناء القدرات",
    text: "دورات وورش مهنية وعلمية للمؤسسات والشركات والأفراد تلبي احتياجات سوق العمل.",
    image: "/images/training.jpg",
    number: "05",
    label: "تدريب وتطوير",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const imageReveal = {
  hidden: {
    opacity: 0,
    x: 65,
    scale: 0.94,
  },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const contentReveal = {
  hidden: {
    opacity: 0,
    x: -45,
    y: 15,
  },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const viewport = {
  once: true,
  amount: 0.15,
};

export default function KnscAbout() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="knab" id="about">
        {/* Background */}
        <div className="knab-background" aria-hidden="true" />
        <div className="knab-overlay" aria-hidden="true" />

        {/* Decorative elements */}
        <div className="knab-decoration knab-decoration-one" />
        <div className="knab-decoration knab-decoration-two" />
        <div className="knab-decoration knab-decoration-three" />

        <div className="knab-container">
          {/* About intro */}
          <motion.div
            className="knab-intro"
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            variants={stagger}
          >
            <motion.div className="knab-intro-content" variants={fadeUp}>
              <div className="knab-eyebrow">
                <span className="knab-eyebrow-line" />
                <Sparkles size={16} />
                <span>من نحن</span>
              </div>

              <h2>
                المعرفة الجامعية
                <br />
                <em>في خدمة المجتمع</em>
              </h2>

              <p>
                شركة خيرات النيل للاستشارات العلمية بجامعة بني سويف تستثمر
                الإمكانيات الأكاديمية والمادية للجامعة، وتوظف خبراتها لخدمة
                الطلاب والخريجين والباحثين وأهل محافظة بني سويف، من خلال خدمات
                استشارية وتدريبية وتطبيقية عالية الجودة تربط البحث العلمي بسوق
                العمل والصناعة.
              </p>

              <a className="knab-scroll-link" href="#objectives">
                <span>اكتشف أهدافنا</span>
                <ArrowDownLeft size={18} />
              </a>
            </motion.div>

            {/* Visual identity panel */}
            <motion.div
              className="knab-visual"
              variants={fadeUp}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.35 }}
            >
              <div className="knab-visual-glow" />

              <div className="knab-visual-ring ring-one" />
              <div className="knab-visual-ring ring-two" />

              <div className="knab-visual-content">
                <div className="knab-visual-icon">
                  <Lightbulb size={43} strokeWidth={1.4} />
                </div>

                <span className="knab-visual-label">
                  KNOWLEDGE & INNOVATION
                </span>

                <h3>
                  من العلم
                  <br />
                  <em>نصنع المستقبل</em>
                </h3>

                <span className="knab-visual-line" />

                <p>خيرات النيل للاستشارات العلمية</p>
                <small>جامعة بني سويف</small>
              </div>

              <div className="knab-visual-corner corner-top" />
              <div className="knab-visual-corner corner-bottom" />
            </motion.div>
          </motion.div>

          <VisionMission />

          {/* Goals section */}
          <div className="knab-goals-section" id="objectives">
            <motion.div
              className="knab-goals-heading"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger}
            >
              <motion.div className="knab-eyebrow" variants={fadeUp}>
                <span className="knab-eyebrow-line" />
                <Sparkles size={16} />
                <span>رؤيتنا نحو المستقبل</span>
              </motion.div>

              <motion.h3 variants={fadeUp}>
                أهدافنا <em>الاستراتيجية</em>
              </motion.h3>

              <motion.p variants={fadeUp}>
                نعمل على توظيف المعرفة والإمكانات الجامعية لتحقيق أثر حقيقي
                ومستدام في المجتمع.
              </motion.p>
            </motion.div>

            {/* Image and text rows */}
            <div className="knab-goals">
              {goals.map((goal, index) => {
                const Icon = goal.Icon;

                return (
                  <motion.article
                    className={`knab-goal-row ${
                      index % 2 === 1 ? "knab-goal-reverse" : ""
                    }`}
                    key={goal.title}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                    variants={stagger}
                  >
                    {/* Goal image */}
                    <motion.div
                      className="knab-goal-image"
                      variants={imageReveal}
                      whileHover={{ y: -5 }}
                    >
                      <div className="knab-goal-image-frame">
                        <img src={goal.image} alt={goal.title} loading="lazy" />

                        <div className="knab-goal-image-overlay" />

                        <span className="knab-goal-image-number">
                          {goal.number}
                        </span>

                        <span className="knab-goal-image-label">
                          {goal.label}
                        </span>
                      </div>
                    </motion.div>

                    {/* Goal content */}
                    <motion.div
                      className="knab-goal-content"
                      variants={contentReveal}
                    >
                      <div className="knab-goal-number">
                        <span>{goal.number}</span>
                        <span className="knab-goal-number-line" />
                        <span>هدف استراتيجي</span>
                      </div>

                      <div className="knab-goal-icon">
                        <Icon size={27} strokeWidth={1.7} />
                      </div>

                      <h4>{goal.title}</h4>

                      <p>{goal.text}</p>

                      <div className="knab-goal-bottom">
                        <span />
                        <ArrowLeft size={18} />
                      </div>
                    </motion.div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Bottom note */}
          <div className="knab-bottom-note">
            <span />
            <p>المعرفة · الابتكار · التنمية</p>
            <span />
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
