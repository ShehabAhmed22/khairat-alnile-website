import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { Eye, Target, Sparkles, ArrowLeft } from "lucide-react";
import "./vision.scss";

const items = [
  {
    id: "vision",
    Icon: Eye,
    title: "رؤيتنا",
    image: "/images/vision-art.jpg",
    alt: "تلسكوب موجه نحو المستقبل أمام مبنى الجامعة",
    text: "أن تكون شركة خيرات النيل للاستشارات العلمية نموذجاً رائداً جامعياً وإقليمياً في التحول نحو اقتصاد المعرفة، عبر استثمار الخبرات الأكاديمية والبحثية وتوظيف أصول الجامعة لخدمة المجتمع والصناعة والتنمية المستدامة.",
  },
  {
    id: "mission",
    Icon: Target,
    title: "رسالتنا",
    image: "/images/mission-art.jpg",
    alt: "يد تحمل رمز التعليم والبحث العلمي",
    text: "تسخير الإمكانات البشرية والمعملية والمادية لجامعة بني سويف لتقديم استشارات علمية وفنية متخصصة، وبرامج تدريبية وتطبيقية عالية الجودة، وتسويق مخرجات البحث العلمي وربطها بسوق العمل والصناعة، من خلال منظومة مالية وإدارية مرنة ومحوكمة تسهم في تنمية الموارد الذاتية للجامعة.",
  },
];

const ease = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const rise = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const reveal = {
  hidden: { opacity: 0, clipPath: "inset(0 0 0 100%)", scale: 0.94 },
  show: {
    opacity: 1,
    clipPath: "inset(0 0 0 0%)",
    scale: 1,
    transition: { duration: 1.1, ease },
  },
};

const pop = {
  hidden: { scale: 0, rotate: -90 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 180 } },
};

const grow = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
  variants: stagger,
};

export default function VisionMission() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="knab-goals-section vm" id="vision">
        <motion.div className="knab-goals-heading" {...inView}>
          <motion.div className="knab-eyebrow" variants={rise}>
            <span className="knab-eyebrow-line" />
            <Sparkles size={16} />
            <span>من نحن وإلى أين</span>
          </motion.div>
          <motion.h3 variants={rise}>
            رؤيتنا <em>ورسالتنا</em>
          </motion.h3>
        </motion.div>

        <div className="knab-goals">
          {items.map(({ id, Icon, title, image, alt, text }, index) => (
            <motion.article
              key={id}
              className={`knab-goal-row ${index % 2 ? "knab-goal-reverse" : ""}`}
              {...inView}
            >
              <motion.div
                className="knab-goal-image"
                variants={reveal}
                whileHover={{ y: -8 }}
              >
                <div className="knab-goal-image-frame">
                  <img src={image} alt={alt} loading="lazy" />
                  <div className="knab-goal-image-overlay" />
                  <span className="vm-shine" aria-hidden="true" />
                  <span className="knab-goal-image-label">{title}</span>
                </div>
              </motion.div>

              <motion.div className="knab-goal-content" variants={stagger}>
                <motion.div className="knab-goal-icon" variants={pop}>
                  <Icon size={27} strokeWidth={1.7} />
                </motion.div>
                <motion.h4 variants={rise}>{title}</motion.h4>
                <motion.p variants={rise}>{text}</motion.p>
                <motion.div
                  className="knab-goal-bottom"
                  variants={grow}
                  style={{ originX: 1 }}
                >
                  <span />
                  <ArrowLeft size={18} />
                </motion.div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
