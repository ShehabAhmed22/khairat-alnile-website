import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { Eye, Target } from "lucide-react";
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

export default function VisionMission() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="vm" id="vision" dir="rtl">
        {items.map(({ id, Icon, title, image, alt, text }) => (
          <motion.article
            key={id}
            className="vm-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="vm-body">
              <h3>
                <Icon size={30} aria-hidden="true" />
                {title}
              </h3>
              <p>{text}</p>
            </div>
            <img src={image} alt={alt} loading="lazy" />
          </motion.article>
        ))}
      </div>
    </MotionConfig>
  );
}
